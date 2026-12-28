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
const HINT = 'Fit the whole page in the frame, shoot straight from above in good light, avoid shadows and folds, one page per photo. Keep your name, roll or phone number out of the photo.';
const CONSENT = 'Your photo is sent to Google Gemini. On the free service Google may use it to improve its products. We do not store your photos.';
const WARN = { small: 'Photo is small — text may be hard to read', dark: 'Photo is dark — retake it in better light' };
const OFF = 'AI check is turned off right now';
const SIGN_IN = 'Sign in with Google to get AI marking';
const NOTHING_SPENT = 'Your answer is kept and nothing was counted for today.';
/** After the automatic retries gave up: seconds before the run button works again */
const COOL_S = { busy: 20, quota: 60 } as const;

export function retryText(r: AiRetry, secs: number): string {
  const when = secs > 0 ? `retrying by itself in ${secs} s` : 'retrying';
  const why = r.code === 'busy' ? 'Google\'s AI is busy right now' : 'Many people are using AI this minute';
  return `${why} — ${when} (${r.attempt}/${r.max})…`;
}

/* markdown images and HTML tags in a bank question are noise for the examiner */
const plain = (md: string) => md.replace(/!\[[^\]]*\]\([^)]*\)/g, '').replace(/<[^>]+>/g, '').replace(/\n{3,}/g, '\n\n').trim();

export function errorText(e: unknown, config: AiConfig | null, usage: AiUsage | null): string {
  if (e instanceof ImageError) return e.message;
  if (!(e instanceof AiError)) return 'Something went wrong — please try again.';
  const limit = usage?.limit ?? config?.limit ?? 10;
  switch (e.code) {
    case 'off': return config?.msg || OFF;
    case 'local': return 'AI check is not available in local mode.';
    case 'signed_out': return SIGN_IN;
    case 'limit': return `You have used today's AI limit (${limit}/${limit}). Try again tomorrow.`;
    case 'busy': return `Google's AI is very busy right now — no reply after several tries. Try again in a moment. ${NOTHING_SPENT}`;
    case 'quota': return `Too many people on the site are using AI this minute (Google's free limit is 15 per minute). Try again in a minute. ${NOTHING_SPENT}`;
    case 'daily_quota': return 'The free AI quota for everyone is used up for today — try again tomorrow after 2 PM. Your answer is saved.';
    case 'appcheck': return 'Security check failed. Please reload the page.';
    case 'network': return 'Network problem — please try again.';
    case 'bad_reply': return 'Could not understand the AI reply. Please try again.';
    case 'unreadable': return 'The writing cannot be read — please send a clearer photo.';
    default: return 'Something went wrong — please try again.';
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
    if (room <= 0) return setErr(`You can add at most ${maxPages} pages.`);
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
    else if (list.length > room) setErr(`You can add at most ${maxPages} pages — took the first ${room}.`);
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
      <Txt b>{kind === 'photo' ? '📷 AI marks your answer sheet' : '✍️ AI marks your typed answer'}</Txt>
      <Button size="sm" onPress={onClose} testID="ai-close">✕ Close</Button>
    </Row>
  );
  const box = (children: ReactNode) => (
    <View className="mt-2 rounded-xl border border-blue bg-soft p-2.5" testID={testID}>{head}{children}</View>
  );

  if (!signedIn) {
    return box(
      <View className="mt-2 gap-2" testID="ai-signedout">
        <Txt>{SIGN_IN}</Txt>
        <Row><Button variant="primary" onPress={() => signIn()} testID="ai-signin">Sign in with Google</Button></Row>
      </View>,
    );
  }
  if (gate === 'loading') return box(<SkeletonText lines={2} className="mt-2" />);
  if (gate === 'off') return box(<Txt className="mt-2" testID="ai-off">{config?.msg || OFF}</Txt>);
  if (gate === 'failed') {
    return box(<Txt className="mt-2" testID="ai-off">Could not load AI check settings — check your internet and open it again.</Txt>);
  }

  const canRun = consent && isOnline && left !== 0 && cool === 0 && (kind === 'text' ? !!draft?.trim() : shots.length > 0);
  const choosing = phase === 'choose' || phase === 'compressing';

  return box(
    <>
      {!consent && (
        <View className="mt-2 gap-1.5 rounded-lg border border-warn bg-card p-2.5" testID="ai-consent-box">
          <Txt>{CONSENT}</Txt>
          <Row><Button variant="primary" size="sm" onPress={() => progressStore.getState().saveSettings({ aiConsent: true })} testID="ai-consent">Got it, I agree</Button></Row>
        </View>
      )}
      <Row className="mt-2" gap="gap-1.5">
        {fixedMarks === undefined && choosing ? (
          <>
            <Muted>Full marks:</Muted>
            {MARKS.map(m => (
              <Button key={m} size="sm" variant={m === fullMarks ? 'primary' : 'default'} testID={`ai-fm-${m}`}
                onPress={() => progressStore.getState().saveSettings({ aiFullMarks: m })}>{String(m)}</Button>
            ))}
          </>
        ) : <Pill>{`Full marks ${fullMarks}`}</Pill>}
        <Pill testID="ai-minutes">{`Time allowed ${mins} min`}</Pill>
        {left !== null && usage && <Pill tone={left ? 'default' : 'warn'} testID="ai-left">{`Left today ${left}/${usage.limit}`}</Pill>}
      </Row>

      {kind === 'photo' && choosing && (
        <div onDragOver={e => e.preventDefault()} onDrop={onDrop} data-testid="ai-drop">
          <Muted className="mt-2 block">{HINT}</Muted>
          <Row className="mt-2">
            {shots.length < maxPages && (
              <>
                <Button onPress={() => cam.current?.click()} disabled={phase !== 'choose'} testID="ai-cam-btn">📷 Take photo</Button>
                <Button onPress={() => gallery.current?.click()} disabled={phase !== 'choose'} testID="ai-file-btn">{shots.length ? '+ More pages' : '🖼️ From gallery'}</Button>
              </>
            )}
            <Muted>{`${shots.length}/${maxPages} pages`}</Muted>
          </Row>
          <input ref={cam} type="file" accept="image/*" capture="environment" hidden data-testid="ai-cam"
            onChange={e => { const f = e.target.files; add(f ? Array.from(f) : null); e.target.value = ''; }} />
          <input ref={gallery} type="file" accept="image/jpeg,image/png,image/webp,image/heic,image/heif" multiple hidden data-testid="ai-file"
            onChange={e => { const f = e.target.files; add(f ? Array.from(f) : null); e.target.value = ''; }} />
          {shots.length > 0 && (
            <Row className="mt-2 items-start">
              {shots.map((s, k) => (
                <View key={s.key} className="w-[156px] gap-1 rounded-lg border border-line bg-card p-1.5" testID={`ai-thumb-${k}`}>
                  <img src={s.url} alt={`Page ${k + 1}`} style={{ width: '100%', height: 150, objectFit: 'contain', display: 'block' }} />
                  <Txt size="text-[0.8rem]" className="text-center">{`Page ${k + 1}`}</Txt>
                  {s.warn.map(w => <Pill key={w} tone="warn" testID={`ai-warn-${w}`}>{WARN[w]}</Pill>)}
                  <Row gap="gap-1" className="justify-center">
                    <Button size="xs" onPress={() => turn(k)} testID={`ai-rot-${k}`} aria-label="Rotate">↺</Button>
                    <Button size="xs" onPress={() => move(k, -1)} disabled={!k} testID={`ai-left-${k}`} aria-label="Move earlier">◀</Button>
                    <Button size="xs" onPress={() => move(k, 1)} disabled={k + 1 >= shots.length} testID={`ai-right-${k}`} aria-label="Move later">▶</Button>
                    <Button size="xs" variant="danger" onPress={() => remove(k)} testID={`ai-del-${k}`} aria-label="Remove">✕</Button>
                  </Row>
                </View>
              ))}
            </Row>
          )}
        </div>
      )}
      {kind === 'text' && choosing && (
        <View className="mt-2 rounded-lg bg-card p-2.5">
          <Muted className="block">AI will check this text (red ink only works on photos):</Muted>
          <Txt className="whitespace-pre-wrap [overflow-wrap:anywhere]" numberOfLines={8}>{draft || ''}</Txt>
        </View>
      )}

      {phase === 'compressing' && <Muted className="mt-2 block" testID="ai-compressing">Compressing photos…</Muted>}
      {phase === 'waiting' && (
        <View className="mt-2 gap-2" testID="ai-waiting">
          {retry
            ? <Txt tone="text-warn" testID="ai-retry">{retryText(retry, secsTo(retry.until))}</Txt>
            : <Txt>AI is marking… usually 20–40 seconds</Txt>}
          <SkeletonText lines={3} />
          <Row><Button onPress={cancel} testID="ai-cancel">Cancel</Button></Row>
        </View>
      )}
      {err && <Txt tone="text-no" className="mt-2 block" testID="ai-error">{err}</Txt>}
      {!isOnline && <Txt tone="text-warn" className="mt-2 block" testID="ai-offline">AI check needs an internet connection</Txt>}
      {left === 0 && phase !== 'result' && (
        <Txt tone="text-warn" className="mt-2 block" testID="ai-limit">{`You have used today's AI limit (${usage?.limit}/${usage?.limit}). Try again tomorrow.`}</Txt>
      )}

      {choosing && (
        <Row className="mt-2.5">
          <Button variant="primary" onPress={() => grade(kind === 'text' ? draft || '' : undefined)} disabled={!canRun || phase !== 'choose'}
            className={!canRun ? 'opacity-60' : undefined} testID="ai-run">
            {kind === 'text' ? '✍️ Get AI marks' : '📷 Get AI marks'}
          </Button>
          {cool > 0 && <Muted testID="ai-cool">{`You can try again in ${cool} s`}</Muted>}
          {!consent && <Muted>Agree to the notice above first.</Muted>}
        </Row>
      )}

      {result && (phase === 'result' || phase === 'waiting') && (
        <ResultCard key={result.n} review={result.review} photo={result.photo} shots={shots} useLabel={useLabel} used={used}
          busy={phase === 'waiting'} onUse={use} onRegrade={t => grade(t)} onReset={reset} />
      )}
    </>,
  );
}
