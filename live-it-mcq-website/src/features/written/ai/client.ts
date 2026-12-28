import { dhakaDay, parseAiReply, untag } from '../../../lib/aiGrade';
import { AiError, type AiConfig, type AiErrorCode, type AiFake, type AiRequest, type AiRetry, type AiReview, type AiUsage } from '../../../lib/aiTypes';
import { firebaseAiHandles, firebaseHandles } from '../../../state/sync/firebase';
import { AI_TEMPLATE, AI_TEXT_TEMPLATE, RECAPTCHA_SITE_KEY } from '../../../state/sync/firebaseConfig';
import type { Account } from '../../../state/sync/types';
import { useSyncStatus } from '../../../state/useSync';

export const FAKE_HOSTS: readonly string[] = ['localhost', '127.0.0.1', 'livemcq.test'];

/** What the client needs from Firebase; injected so the logic can be tested without the SDK */
export interface AiBackend {
  uid(): Promise<string | null>;
  readConfig(): Promise<Record<string, unknown> | null>;
  readUsage(uid: string, day: string): Promise<number>;
  generate(templateId: string, inputs: Record<string, unknown>, signal?: AbortSignal): Promise<{ text: string; model: string }>;
  increment(uid: string, day: string): Promise<void>;
}

export interface AiDeps {
  host(): string;
  rawFake(): unknown;
  isLocal(): boolean;
  online(): boolean;
  siteKey: string;
  backend(): AiBackend;
  parse(raw: string, req: AiRequest, model: string): AiReview;
  day(): string;
  log(what: string, e: unknown): void;
  /** the pause before an automatic retry; tests pass a quick one */
  wait?(ms: number, signal?: AbortSignal): Promise<void>;
}

/** Off until public/aiConfig says enabled: true, so the feature fails closed when the document is missing or unreadable */
export const defaultConfig = (_siteKey: string): AiConfig => ({
  enabled: false,
  limit: 10,
  maxPages: 4,
  template: AI_TEMPLATE,
  textTemplate: AI_TEXT_TEMPLATE,
  msg: '',
});

const TEMPLATE_ID = /^[A-Za-z0-9_.-]{1,100}$/;

/** Fields of a public/aiConfig document over the defaults; a field of the wrong type is ignored */
export function mergeConfig(base: AiConfig, raw: unknown): AiConfig {
  const out = { ...base };
  if (!raw || typeof raw !== 'object') return out;
  const d = raw as Record<string, unknown>;
  if (typeof d.enabled === 'boolean') out.enabled = d.enabled;
  if (typeof d.limit === 'number' && Number.isInteger(d.limit) && d.limit >= 0 && d.limit <= 1000) out.limit = d.limit;
  if (typeof d.maxPages === 'number' && Number.isInteger(d.maxPages) && d.maxPages >= 1 && d.maxPages <= 10) out.maxPages = d.maxPages;
  if (typeof d.template === 'string' && TEMPLATE_ID.test(d.template)) out.template = d.template;
  if (typeof d.textTemplate === 'string' && TEMPLATE_ID.test(d.textTemplate)) out.textTemplate = d.textTemplate;
  if (typeof d.msg === 'string') out.msg = d.msg.slice(0, 500);
  return out;
}

/** The test fake, only on a test host */
export function activeFake(host: string, raw: unknown): AiFake | null {
  if (!FAKE_HOSTS.includes(host) || !raw || typeof raw !== 'object') return null;
  return raw as AiFake;
}

const text = (e: unknown): string => {
  if (!e || typeof e !== 'object') return String(e ?? '');
  const o = e as { code?: unknown; message?: unknown; name?: unknown };
  return [o.name, o.code, o.message].filter(v => typeof v === 'string').join(' ');
};

/** Map an SDK, Firestore or network error to the code the UI shows */
export function aiErrorCode(e: unknown, signal?: AbortSignal): AiErrorCode {
  if (e instanceof AiError) return e.code;
  if (signal?.aborted) return 'cancelled';
  const o = (e && typeof e === 'object' ? e : {}) as { code?: string; name?: string; customErrorData?: { status?: number } };
  const status = o.customErrorData?.status;
  const s = text(e);
  if (o.name === 'AbortError') return 'network';
  if (/per ?day|PerDay/i.test(s) && (status === 429 || /RESOURCE_EXHAUSTED|\b429\b|quota/i.test(s))) return 'daily_quota';
  if (status === 429 || /RESOURCE_EXHAUSTED|\b429\b|quota/i.test(s)) return 'quota';
  if ((status !== undefined && status >= 500 && status <= 504) || /\b50[0234]\b|overloaded|UNAVAILABLE|currently unavailable|try again later/i.test(s) || /\bINTERNAL\b|DEADLINE_EXCEEDED/.test(s)) return 'busy';
  if (/app.?check/i.test(s)) return 'appcheck';
  if (o.code === 'api-not-enabled') return 'off';
  if (status === 401 || status === 403 || /\[40[13] |UNAUTHENTICATED|PERMISSION_DENIED|permission-denied|unauthenticated/i.test(s)) return 'signed_out';
  if (o.code === 'response-error' || o.code === 'invalid-content' || o.code === 'parse-failed') return 'bad_reply';
  return 'network';
}

export const BUSY_WAITS = [3000, 8000];
const QUOTA_DEFAULT_S = 20;
const QUOTA_MAX_S = 40;

/**
 * The wait before automatic retry number `failed` (1 after the first failure), or null for no retry.
 * A busy model (503) is tried 3 times in all; a per-minute 429 once more, after the wait Google names when it is short.
 */
export function retryWait(code: AiErrorCode, failed: number, message: string): number | null {
  if (code === 'busy') return BUSY_WAITS[failed - 1] ?? null;
  if (code !== 'quota' || failed !== 1) return null;
  const m = /retry in ([\d.]+)\s*s|retryDelay\W+(\d+(?:\.\d+)?)s/i.exec(message);
  const secs = m ? Number(m[1] || m[2]) : QUOTA_DEFAULT_S;
  return Number.isFinite(secs) && secs <= QUOTA_MAX_S ? Math.ceil(secs) * 1000 + 500 : null;
}

export const retryMax = (code: 'busy' | 'quota'): number => (code === 'busy' ? BUSY_WAITS.length + 1 : 2);

const sleep = (ms: number, signal?: AbortSignal): Promise<void> =>
  new Promise((resolve, reject) => {
    if (signal?.aborted) return reject(new AiError('cancelled'));
    const t = setTimeout(() => {
      signal?.removeEventListener('abort', stop);
      resolve();
    }, ms);
    const stop = () => {
      clearTimeout(t);
      reject(new AiError('cancelled'));
    };
    signal?.addEventListener('abort', stop, { once: true });
  });

export function createAiClient(d: AiDeps) {
  let cached: Promise<AiConfig> | null = null;
  const fake = () => activeFake(d.host(), d.rawFake());

  function signedIn(account: Account): boolean {
    const f = fake();
    return f ? !!f.signedIn : account.signedIn;
  }

  function getConfig(): Promise<AiConfig> {
    const f = fake();
    if (f) return Promise.resolve(mergeConfig({ ...defaultConfig('fake'), enabled: true }, f.config));
    const base = defaultConfig(d.siteKey);
    return (
      cached ||
      (cached = d
        .backend()
        .readConfig()
        .then(
          raw => {
            const c = mergeConfig(base, raw);
            return d.siteKey ? c : { ...c, enabled: false };
          },
          e => {
            d.log('ai config', e);
            cached = null;
            return base;
          },
        ))
    );
  }

  async function getUsage(): Promise<AiUsage> {
    const { limit } = await getConfig();
    const f = fake();
    if (f) return { used: f.signedIn ? f.used || 0 : 0, limit };
    const b = d.backend();
    const uid = await b.uid();
    return { used: uid ? await b.readUsage(uid, d.day()) : 0, limit };
  }

  async function run(req: AiRequest, signal?: AbortSignal, onRetry?: (r: AiRetry) => void): Promise<AiReview> {
    try {
      if (d.isLocal()) throw new AiError('local');
      const f = fake();
      const b = f ? null : d.backend();
      const uid = f ? (f.signedIn ? 'fake' : null) : await (b as AiBackend).uid();
      if (!uid) throw new AiError('signed_out');
      const config = await getConfig();
      if (!config.enabled) throw new AiError('off');
      const used = f ? f.used || 0 : await (b as AiBackend).readUsage(uid, d.day());
      if (used >= config.limit) throw new AiError('limit');
      if (!d.online()) throw new AiError('network');
      if (signal?.aborted) throw new AiError('cancelled');
      const template = req.pages && req.pages.length ? config.template : config.textTemplate;
      const inputs: Record<string, unknown> = {
        subject: untag(req.subject),
        question: untag(req.question),
        modelAnswer: untag(req.modelAnswer),
        fullMarks: req.fullMarks,
        minutes: req.minutes,
      };
      if (req.pages && req.pages.length) inputs.pages = req.pages.map(p => ({ mimeType: p.mimeType, data: p.data }));
      else inputs.transcript = untag(req.transcript || '');

      const call = async (): Promise<{ text: string; model: string }> => {
        if (!f) return (b as AiBackend).generate(template, inputs, signal);
        if (Array.isArray(f.calls)) f.calls.push(req);
        if (f.delayMs) await sleep(f.delayMs, signal);
        if (f.error && (f.failTimes === undefined || f.failTimes-- > 0)) throw new AiError(f.error);
        return { text: typeof f.reply === 'string' ? f.reply : JSON.stringify(f.reply ?? null), model: 'fake:' + template };
      };

      let out: { text: string; model: string } | null = null;
      for (let failed = 1; !out; failed++) {
        try {
          out = await call();
        } catch (e) {
          const c = aiErrorCode(e, signal);
          if (c !== 'busy' && c !== 'quota') throw e;
          const wait = retryWait(c, failed, text(e));
          if (wait === null) throw e;
          d.log('ai retry', e);
          const ms = f && typeof f.retryMs === 'number' ? f.retryMs : wait;
          onRetry?.({ code: c, attempt: failed + 1, max: retryMax(c), waitMs: ms });
          await (d.wait || sleep)(ms, signal);
          if (!d.online()) throw new AiError('network');
        }
      }
      const review = d.parse(out.text, req, out.model || template);
      if (f) {
        f.used = (f.used || 0) + 1;
        return review;
      }
      try {
        await (b as AiBackend).increment(uid, d.day());
      } catch (e) {
        d.log('ai usage count', e);
      }
      return review;
    } catch (e) {
      const code = aiErrorCode(e, signal);
      if (!(e instanceof AiError)) d.log('ai grade', e);
      throw e instanceof AiError && e.code === code ? e : new AiError(code, text(e) || code);
    }
  }

  return { aiSignedIn: signedIn, getAiConfig: getConfig, getUsage, runAiGrade: run };
}

function firebaseBackend(): AiBackend {
  const uid = async () => {
    const h = await firebaseHandles();
    await h.auth.authStateReady();
    return h.auth.currentUser ? h.auth.currentUser.uid : null;
  };
  return {
    uid,
    async readConfig() {
      const h = await firebaseHandles();
      const snap = await h.F.getDoc(h.F.doc(h.db, 'public', 'aiConfig'));
      return snap.exists() ? (snap.data() as Record<string, unknown>) : null;
    },
    async readUsage(id, day) {
      const h = await firebaseHandles();
      const snap = await h.F.getDoc(h.F.doc(h.db, 'users', id, 'aiUsage', day));
      const n = snap.exists() ? (snap.data() as { n?: unknown }).n : 0;
      return typeof n === 'number' && n > 0 ? n : 0;
    },
    async generate(templateId, inputs, signal) {
      const h = await firebaseAiHandles();
      const ai = h.ai.getAI(h.app, { backend: new h.ai.GoogleAIBackend(), useLimitedUseAppCheckTokens: true });
      const model = h.ai.getTemplateGenerativeModel(ai);
      const result = await model.generateContent({ templateId, templateVariables: inputs }, { signal });
      return { text: result.response.text(), model: templateId };
    },
    async increment(id, day) {
      const h = await firebaseHandles();
      const ref = h.F.doc(h.db, 'users', id, 'aiUsage', day);
      await h.F.runTransaction(h.db, async tx => {
        const snap = await tx.get(ref);
        const n = snap.exists() ? (snap.data() as { n?: unknown }).n : 0;
        if (snap.exists() && typeof n === 'number') tx.update(ref, { n: n + 1, at: h.F.serverTimestamp() });
        else tx.set(ref, { n: 1, at: h.F.serverTimestamp() });
      });
    },
  };
}

let backend: AiBackend | null = null;

const client = createAiClient({
  host: () => (typeof location === 'undefined' ? '' : location.hostname),
  rawFake: () => (typeof window === 'undefined' ? undefined : (window as unknown as { __LIVEMCQ_AI_FAKE__?: unknown }).__LIVEMCQ_AI_FAKE__),
  isLocal: () => useSyncStatus.getState().mode === 'local',
  online: () => typeof navigator === 'undefined' || navigator.onLine !== false,
  siteKey: RECAPTCHA_SITE_KEY,
  backend: () => backend || (backend = firebaseBackend()),
  parse: (raw, req, model) => parseAiReply(raw, req, model),
  day: () => dhakaDay(),
  log: (what, e) => console.error(what, e),
});

/** Signed in for AI purposes: the test fake's signedIn when the fake is active, else the account */
export function aiSignedIn(account: Account): boolean {
  return client.aiSignedIn(account);
}

/** Firestore public/aiConfig, with defaults; enabled is false when the site has no App Check key yet */
export function getAiConfig(): Promise<AiConfig> {
  return client.getAiConfig();
}

/** Today's (Dhaka day) successful gradings for the signed-in user */
export function getUsage(): Promise<AiUsage> {
  return client.getUsage();
}

/**
 * Check the config and the daily limit, call the model through Firebase AI Logic (App Check, signed-in user,
 * server template), parse the reply with parseAiReply, and count the grading only when it succeeded.
 * A busy model or a per-minute limit is retried automatically (see retryWait); onRetry hears of each retry.
 * Throws AiError with a code the UI turns into a Bengali message.
 */
export function runAiGrade(req: AiRequest, signal?: AbortSignal, onRetry?: (r: AiRetry) => void): Promise<AiReview> {
  return client.runAiGrade(req, signal, onRetry);
}
