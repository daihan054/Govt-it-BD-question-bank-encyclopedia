import { useCallback, useEffect, useRef, useState, type DragEvent, type ReactNode } from 'react';
import { View } from 'react-native';
import { Button } from '@/components/Button';
import { Pill } from '@/components/Pill';
import { Row } from '@/components/Row';
import { SkeletonText } from '@/components/Skeleton';
import { Muted, Txt } from '@/components/Txt';
import { tn } from '@/lib/bn';
import { MAX_PAGES, minutesFor, toSummary } from '@/lib/aiGrade';
import { AiError, type AiConfig, type AiRequest, type AiRetry, type AiReview, type AiUsage } from '@/lib/aiTypes';
import { saveReview } from '@/state/aiReviews';
import { progressStore, useProgress } from '@/state/store';
import type { AiSummary } from '@/state/types';
import { signIn, useAccount } from '@/state/useSync';
import { modelAnswer, NO_ANSWER } from '../data';
import { aiSignedIn, getAiConfig, getUsage, runAiGrade } from './client';
import { ImageError, prepare, rotate, type Shot } from './images';
import { ResultCard } from './ResultCard';

export interface AiCheckProps {
  q: { id: string; topic: string; q: string };
  /** photo: pages of the paper khata; text: the typed draft */
  kind: 'photo' | 'text';
  draft?: string;
  /** exam: the question's marks, no picker */
  fixedMarks?: number;
  /** exam: the minutes this question had; practice uses minutesFor(fullMarks) */
  minutes?: number;
  useLabel: string;
  onResult?: (review: AiReview, summary: AiSummary) => void;
  onUse: (review: AiReview, summary: AiSummary) => void;
  onClose: () => void;
  testID?: string;
}

const MARKS = [5, 10, 15, 20];
const HINT = 'পুরো পাতা ফ্রেমে রাখুন, ওপর থেকে সোজা ছবি তুলুন, আলো ভালো রাখুন, ছায়া/ভাঁজ এড়িয়ে চলুন, এক ছবিতে এক পাতা। নাম, রোল বা ফোন নম্বর ছবিতে রাখবেন না।';
const CONSENT = 'ছবি Google Gemini-তে পাঠানো হবে; ফ্রি সার্ভিসে Google এটা মান উন্নয়নে ব্যবহার করতে পারে; আমরা ছবি সংরক্ষণ করি না।';
const WARN = { small: 'ছবি ছোট — লেখা পড়তে সমস্যা হতে পারে', dark: 'ছবি অন্ধকার — আলোতে আবার তুলুন' };
const OFF = 'AI চেক এখন বন্ধ আছে';
const SIGN_IN = 'AI দিয়ে খাতা দেখাতে Google দিয়ে Sign in করুন';
const NOTHING_SPENT = 'আপনার উত্তর রাখা আছে, আজকের হিসাব থেকে কিছু কাটেনি।';
/** After the automatic retries gave up: seconds before the run button works again */
const COOL_S = { busy: 20, quota: 60 } as const;

const bnNum = (n: number): string => String(n).replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[Number(d)]);

export function retryText(r: AiRetry, secs: number): string {
  const when = secs > 0 ? `${bnNum(secs)} সেকেন্ড পরে নিজে থেকে আবার চেষ্টা করছি` : 'আবার চেষ্টা করছি';
  const why = r.code === 'busy' ? 'Google-এর AI-এ এখন ভিড়' : 'এই মিনিটে অনেকে একসাথে AI চালাচ্ছেন';
  return `${why} — ${when} (${bnNum(r.attempt)}/${bnNum(r.max)})…`;
}

/* markdown images and HTML tags in a bank question are noise for the examiner */
const plain = (md: string) => md.replace(/!\[[^\]]*\]\([^)]*\)/g, '').replace(/<[^>]+>/g, '').replace(/\n{3,}/g, '\n\n').trim();

export function errorText(e: unknown, config: AiConfig | null, usage: AiUsage | null): string {
  if (e instanceof ImageError) return e.message;
  if (!(e instanceof AiError)) return 'কিছু একটা ভুল হয়েছে — আবার চেষ্টা করুন।';
  const limit = usage?.limit ?? config?.limit ?? 10;
  switch (e.code) {
    case 'off': return config?.msg || OFF;
    case 'local': return 'Local mode-এ AI চেক নেই।';
    case 'signed_out': return SIGN_IN;
    case 'limit': return `আজকের AI সীমা শেষ (${limit}/${limit})। কাল আবার চেষ্টা করুন।`;
    case 'busy': return `Google-এর AI-এ এখন খুব ভিড় — কয়েকবার চেষ্টা করেও উত্তর আসেনি। একটু পরে আবার চাপুন। ${NOTHING_SPENT}`;
    case 'quota': return `এই মিনিটে সাইটে অনেকে একসাথে AI চালাচ্ছেন (Google-এর ফ্রি সীমা মিনিটে ১৫টা) — এক মিনিট পরে আবার চাপুন। ${NOTHING_SPENT}`;
    case 'daily_quota': return 'আজ সবার জন্য AI-এর ফ্রি সীমা শেষ — কাল দুপুর ২টার পর আবার চেষ্টা করুন। আপনার উত্তর সংরক্ষিত আছে।';
    case 'appcheck': return 'নিরাপত্তা যাচাই হয়নি, পাতাটা রিলোড করুন।';
    case 'network': return 'ইন্টারনেট সংযোগে সমস্যা — আবার চেষ্টা করুন।';
    case 'bad_reply': return 'AI-র উত্তর বোঝা যায়নি, আবার চেষ্টা করুন।';
    case 'unreadable': return 'লেখা পড়া যাচ্ছে না — আরও পরিষ্কার ছবি দিন।';
    default: return 'কিছু একটা ভুল হয়েছে — আবার চেষ্টা করুন।';
  }
}

type Phase = 'choose' | 'compressing' | 'waiting' | 'result';
type Gate = 'loading' | 'ready' | 'off' | 'failed';

const online = () => typeof navigator === 'undefined' || navigator.onLine !== false;

/* The AI marking panel. Loaded with React.lazy (see AiEntry) so none of it is in the entry bundle. */
export default function AiCheck({ q, kind, draft, fixedMarks, minutes, useLabel, onResult, onUse, onClose, testID = 'ai-panel' }: AiCheckProps) {
  const account = useAccount();
  const signedIn = aiSignedIn(account);
  const consent = useProgress(s => !!s.settings.aiConsent);
  const savedMarks = useProgress(s => s.settings.aiFullMarks);
  const [gate, setGate] = useState<Gate>('loading');
  const [config, setConfig] = useState<AiConfig | null>(null);
  const [usage, setUsage] = useState<AiUsage | null>(null);
  const [phase, setPhase] = useState<Phase>('choose');
  const [shots, setShots] = useState<Shot[]>([]);
  const [err, setErr] = useState<string | null>(null);
  const [result, setResult] = useState<{ review: AiReview; summary: AiSummary; photo: boolean; n: number } | null>(null);
  const [used, setUsed] = useState(false);
  const [isOnline, setOnline] = useState(online);
  const [retry, setRetry] = useState<(AiRetry & { until: number }) | null>(null);
  const [coolUntil, setCoolUntil] = useState(0);
  const [now, setNow] = useState(() => Date.now());
  const shotsRef = useRef<Shot[]>([]);
  const run = useRef<{ id: number; ctrl: AbortController | null }>({ id: 0, ctrl: null });
  const cam = useRef<HTMLInputElement>(null);
  const gallery = useRef<HTMLInputElement>(null);
  shotsRef.current = shots;
  const latest = useRef({ onResult, onUse });
  latest.current = { onResult, onUse };

  const pick = typeof savedMarks === 'number' && MARKS.includes(savedMarks) ? savedMarks : 10;
  const fullMarks = fixedMarks ?? pick;
  const mins = minutes ?? minutesFor(fullMarks);
  const maxPages = Math.max(1, Math.min(MAX_PAGES, config?.maxPages || MAX_PAGES));
  const left = usage ? Math.max(0, usage.limit - usage.used) : null;

  const ticking = retry !== null || coolUntil > now;
  useEffect(() => {
    if (!ticking) return;
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [ticking]);
  const secsTo = (t: number) => Math.max(0, Math.ceil((t - now) / 1000));
  const cool = secsTo(coolUntil);

  const refreshUsage = useCallback(() => getUsage().then(setUsage, () => {}), []);

  useEffect(() => {
    if (!signedIn) return;
    let live = true;
    setGate('loading');
    getAiConfig().then(c => {
      if (!live) return;
      setConfig(c);
      setGate(c.enabled ? 'ready' : 'off');
      if (c.enabled) refreshUsage();
    }, () => live && setGate('failed'));
    return () => { live = false; };
  }, [signedIn, refreshUsage]);

  useEffect(() => {
    const on = () => setOnline(online());
    window.addEventListener('online', on);
    window.addEventListener('offline', on);
    return () => {
      window.removeEventListener('online', on);
      window.removeEventListener('offline', on);
      run.current.id++;
      run.current.ctrl?.abort();
    };
  }, []);

  const add = async (files: FileList | File[] | null | undefined) => {
    const list = Array.from(files || []).filter(f => !f.type || f.type.startsWith('image/') || /\.(heic|heif)$/i.test(f.name));
    if (!list.length) return;
    const room = maxPages - shotsRef.current.length;
    if (room <= 0) return setErr(`সর্বোচ্চ ${maxPages} পাতা দেওয়া যায়।`);
    setErr(null);
    setPhase('compressing');
    const got: Shot[] = [];
    let bad: string | null = null;
    for (const f of list.slice(0, room)) {
      try {
        got.push(await prepare(f));
      } catch (e) {
        bad = errorText(e, config, usage);
      }
    }
    setShots(s => [...s, ...got]);
    setPhase('choose');
    if (bad) setErr(bad);
    else if (list.length > room) setErr(`সর্বোচ্চ ${maxPages} পাতা দেওয়া যায় — প্রথম ${room}টি নেওয়া হয়েছে।`);
  };

  const remove = (k: number) => setShots(s => s.filter((_, j) => j !== k));
  const move = (k: number, by: number) => setShots(s => {
    const j = k + by;
    if (j < 0 || j >= s.length) return s;
    const next = s.slice();
    [next[k], next[j]] = [next[j], next[k]];
    return next;
  });
  const turn = async (k: number) => {
    const old = shotsRef.current[k];
    if (!old) return;
    try {
      const fresh = await rotate(old);
      setShots(s => s.map(x => (x.key === old.key ? fresh : x)));
    } catch (e) {
      setErr(errorText(e, config, usage));
    }
  };

  const grade = async (transcript?: string) => {
    if (!consent) return;
    const back: Phase = result ? 'result' : 'choose';
    const ctrl = typeof AbortController === 'function' ? new AbortController() : null;
    const id = ++run.current.id;
    run.current.ctrl = ctrl;
    setErr(null);
    setRetry(null);
    setCoolUntil(0);
    setPhase('waiting');
    const onRetry = (r: AiRetry) => {
      if (id !== run.current.id) return;
      const at = Date.now();
      setNow(at);
      setRetry({ ...r, until: at + r.waitMs });
    };
    try {
      const answer = await modelAnswer(q);
      const req: AiRequest = {
        subject: tn(q.topic), question: plain(q.q), modelAnswer: answer === NO_ANSWER ? '' : plain(answer), fullMarks, minutes: mins,
      };
      const photo = transcript === undefined;
      if (photo) req.pages = shotsRef.current.map(s => ({ mimeType: 'image/jpeg' as const, data: s.data }));
      else req.transcript = transcript;
      const review = await runAiGrade(req, ctrl?.signal, onRetry);
      if (id !== run.current.id) return;
      setRetry(null);
      try {
        saveReview(q.id, review);
      } catch { /* the local copy is optional */ }
      const summary = toSummary(review);
      setResult(r => ({ review, summary, photo, n: (r?.n ?? 0) + 1 }));
      setUsed(false);
      setPhase('result');
      latest.current.onResult?.(review, summary);
      refreshUsage();
    } catch (e) {
      if (id !== run.current.id) return;
      setRetry(null);
      setPhase(back);
      if (e instanceof AiError && e.code === 'cancelled') return;
      if (e instanceof AiError && (e.code === 'busy' || e.code === 'quota')) {
        const at = Date.now();
        setNow(at);
        setCoolUntil(at + COOL_S[e.code] * 1000);
      }
      if (e instanceof AiError && (e.code === 'limit' || e.code === 'off')) refreshUsage();
      setErr(errorText(e, config, usage));
    }
  };
  const cancel = () => {
    run.current.id++;
    run.current.ctrl?.abort();
    setRetry(null);
    setPhase(result ? 'result' : 'choose');
  };
  const reset = () => {
    setShots([]);
    setResult(null);
    setUsed(false);
    setErr(null);
    setPhase('choose');
  };
  const use = () => {
    if (!result) return;
    setUsed(true);
    latest.current.onUse(result.review, result.summary);
  };

  const onDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (phase === 'choose' && kind === 'photo') add(e.dataTransfer?.files);
  };

  const head = (
    <Row between>
      <Txt b>{kind === 'photo' ? '📷 খাতা দেখাবে AI' : '✍️ লেখা উত্তর দেখাবে AI'}</Txt>
      <Button size="sm" onPress={onClose} testID="ai-close">✕ বন্ধ</Button>
    </Row>
  );
  const box = (children: ReactNode) => (
    <View className="mt-2 rounded-xl border border-blue bg-soft p-2.5" testID={testID}>{head}{children}</View>
  );

  if (!signedIn) {
    return box(
      <View className="mt-2 gap-2" testID="ai-signedout">
        <Txt>{SIGN_IN}</Txt>
        <Row><Button variant="primary" onPress={() => signIn()} testID="ai-signin">Google দিয়ে Sign in</Button></Row>
      </View>,
    );
  }
  if (gate === 'loading') return box(<SkeletonText lines={2} className="mt-2" />);
  if (gate === 'off') return box(<Txt className="mt-2" testID="ai-off">{config?.msg || OFF}</Txt>);
  if (gate === 'failed') {
    return box(<Txt className="mt-2" testID="ai-off">AI চেকের তথ্য আনা যায়নি — ইন্টারনেট দেখে আবার খুলুন।</Txt>);
  }

  const canRun = consent && isOnline && left !== 0 && cool === 0 && (kind === 'text' ? !!draft?.trim() : shots.length > 0);
  const choosing = phase === 'choose' || phase === 'compressing';

  return box(
    <>
      {!consent && (
        <View className="mt-2 gap-1.5 rounded-lg border border-warn bg-card p-2.5" testID="ai-consent-box">
          <Txt>{CONSENT}</Txt>
          <Row><Button variant="primary" size="sm" onPress={() => progressStore.getState().saveSettings({ aiConsent: true })} testID="ai-consent">বুঝেছি, রাজি</Button></Row>
        </View>
      )}
      <Row className="mt-2" gap="gap-1.5">
        {fixedMarks === undefined && choosing ? (
          <>
            <Muted>পূর্ণমান:</Muted>
            {MARKS.map(m => (
              <Button key={m} size="sm" variant={m === fullMarks ? 'primary' : 'default'} testID={`ai-fm-${m}`}
                onPress={() => progressStore.getState().saveSettings({ aiFullMarks: m })}>{String(m)}</Button>
            ))}
          </>
        ) : <Pill>{`পূর্ণমান ${fullMarks}`}</Pill>}
        <Pill testID="ai-minutes">{`সময় ধরা হবে ${mins} মিনিট`}</Pill>
        {left !== null && usage && <Pill tone={left ? 'default' : 'warn'} testID="ai-left">{`আজ বাকি ${left}/${usage.limit}`}</Pill>}
      </Row>

      {kind === 'photo' && choosing && (
        <div onDragOver={e => e.preventDefault()} onDrop={onDrop} data-testid="ai-drop">
          <Muted className="mt-2 block">{HINT}</Muted>
          <Row className="mt-2">
            {shots.length < maxPages && (
              <>
                <Button onPress={() => cam.current?.click()} disabled={phase !== 'choose'} testID="ai-cam-btn">📷 ছবি তুলুন</Button>
                <Button onPress={() => gallery.current?.click()} disabled={phase !== 'choose'} testID="ai-file-btn">{shots.length ? '+ আরও পাতা' : '🖼️ গ্যালারি থেকে'}</Button>
              </>
            )}
            <Muted>{`${shots.length}/${maxPages} পাতা`}</Muted>
          </Row>
          <input ref={cam} type="file" accept="image/*" capture="environment" hidden data-testid="ai-cam"
            onChange={e => { const f = e.target.files; add(f ? Array.from(f) : null); e.target.value = ''; }} />
          <input ref={gallery} type="file" accept="image/jpeg,image/png,image/webp,image/heic,image/heif" multiple hidden data-testid="ai-file"
            onChange={e => { const f = e.target.files; add(f ? Array.from(f) : null); e.target.value = ''; }} />
          {shots.length > 0 && (
            <Row className="mt-2 items-start">
              {shots.map((s, k) => (
                <View key={s.key} className="w-[156px] gap-1 rounded-lg border border-line bg-card p-1.5" testID={`ai-thumb-${k}`}>
                  <img src={s.url} alt={`পাতা ${k + 1}`} style={{ width: '100%', height: 150, objectFit: 'contain', display: 'block' }} />
                  <Txt size="text-[0.8rem]" className="text-center">{`পাতা ${k + 1}`}</Txt>
                  {s.warn.map(w => <Pill key={w} tone="warn" testID={`ai-warn-${w}`}>{WARN[w]}</Pill>)}
                  <Row gap="gap-1" className="justify-center">
                    <Button size="xs" onPress={() => turn(k)} testID={`ai-rot-${k}`} aria-label="ঘোরান">↺</Button>
                    <Button size="xs" onPress={() => move(k, -1)} disabled={!k} testID={`ai-left-${k}`} aria-label="আগে নিন">◀</Button>
                    <Button size="xs" onPress={() => move(k, 1)} disabled={k + 1 >= shots.length} testID={`ai-right-${k}`} aria-label="পরে নিন">▶</Button>
                    <Button size="xs" variant="danger" onPress={() => remove(k)} testID={`ai-del-${k}`} aria-label="বাদ দিন">✕</Button>
                  </Row>
                </View>
              ))}
            </Row>
          )}
        </div>
      )}
      {kind === 'text' && choosing && (
        <View className="mt-2 rounded-lg bg-card p-2.5">
          <Muted className="block">এই লেখাটা AI দেখবে (লাল কালি শুধু খাতার ছবিতে):</Muted>
          <Txt className="whitespace-pre-wrap [overflow-wrap:anywhere]" numberOfLines={8}>{draft || ''}</Txt>
        </View>
      )}

      {phase === 'compressing' && <Muted className="mt-2 block" testID="ai-compressing">ছবি ছোট করা হচ্ছে…</Muted>}
      {phase === 'waiting' && (
        <View className="mt-2 gap-2" testID="ai-waiting">
          {retry
            ? <Txt tone="text-warn" testID="ai-retry">{retryText(retry, secsTo(retry.until))}</Txt>
            : <Txt>AI খাতা দেখছে… সাধারণত ২০–৪০ সেকেন্ড</Txt>}
          <SkeletonText lines={3} />
          <Row><Button onPress={cancel} testID="ai-cancel">বাতিল</Button></Row>
        </View>
      )}
      {err && <Txt tone="text-no" className="mt-2 block" testID="ai-error">{err}</Txt>}
      {!isOnline && <Txt tone="text-warn" className="mt-2 block" testID="ai-offline">AI চেক করতে ইন্টারনেট লাগবে</Txt>}
      {left === 0 && phase !== 'result' && (
        <Txt tone="text-warn" className="mt-2 block" testID="ai-limit">{`আজকের AI সীমা শেষ (${usage?.limit}/${usage?.limit})। কাল আবার চেষ্টা করুন।`}</Txt>
      )}

      {choosing && (
        <Row className="mt-2.5">
          <Button variant="primary" onPress={() => grade(kind === 'text' ? draft || '' : undefined)} disabled={!canRun || phase !== 'choose'}
            className={!canRun ? 'opacity-60' : undefined} testID="ai-run">
            {kind === 'text' ? '✍️ AI দিয়ে নম্বর নিন' : '📷 AI দিয়ে নম্বর নিন'}
          </Button>
          {cool > 0 && <Muted testID="ai-cool">{`${bnNum(cool)} সেকেন্ড পরে আবার চাপা যাবে`}</Muted>}
          {!consent && <Muted>আগে ওপরের নোটিশে রাজি হন।</Muted>}
        </Row>
      )}

      {result && (phase === 'result' || phase === 'waiting') && (
        <ResultCard key={result.n} review={result.review} photo={result.photo} shots={shots} useLabel={useLabel} used={used}
          busy={phase === 'waiting'} onUse={use} onRegrade={t => grade(t)} onReset={reset} />
      )}
    </>,
  );
}
