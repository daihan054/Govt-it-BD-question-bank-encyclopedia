import { useCallback, useEffect, useRef, useState, type MutableRefObject } from 'react';
import type { WrittenQuestion } from '@/data/types';
import { tn } from '@/lib/bn';
import type { AiConfig, AiErrorCode, AiRequest, AiRetry, AiReview } from '@/lib/aiTypes';
import { COOL_S, enqueue, errorAction, GAP_MS, nextQueued, unqueue, withAi, withStatus, type WRun } from '@/lib/wqueue';
import type { RunningWritten } from '@/state/types';
import { modelAnswer, NO_ANSWER } from '@/features/written/data';
import type { AiMod } from './aiModule';
import type { PageShot } from './photoStore';

/* The marking queue: questions with photos go to the AI one at a time (never two in flight), with a short gap between
   calls. A failed call stops the queue in a way that fits the error (see errorAction in src/lib/wqueue.ts). */

export type HaltKind = 'later' | 'cool' | 'retry' | 'self' | 'mine' | 'stopped';
export interface Halt {
  kind: HaltKind;
  msg: string;
  until?: number;
}

export interface QueueDeps {
  S: RunningWritten;
  qs: WrittenQuestion[] | undefined;
  order: string[];
  ai: AiMod | null;
  config: AiConfig | null;
  enabled: boolean;
}

const codeOf = (e: unknown): AiErrorCode =>
  (e && typeof e === 'object' && typeof (e as { code?: unknown }).code === 'string' ? (e as { code: AiErrorCode }).code : 'network');

const sleep = (ms: number) => new Promise<void>(r => setTimeout(r, ms));

export function useQueue(deps: QueueDeps, runRef: MutableRefObject<WRun>, setRun: (f: (r: WRun) => WRun) => void,
  shotsRef: MutableRefObject<Record<string, PageShot[]>>) {
  const [sending, setSending] = useState<string | null>(null);
  const [retry, setRetry] = useState<(AiRetry & { until: number }) | null>(null);
  const [halt, setHaltState] = useState<Halt | null>(null);
  const [reviews, setReviews] = useState<Record<string, AiReview>>({});
  const [lastErr, setLastErr] = useState<Record<string, string>>({});
  const haltRef = useRef<Halt | null>(null);
  const live = useRef(deps);
  live.current = deps;
  const loop = useRef({ running: false, alive: true, lastEnd: 0, ctrl: null as AbortController | null });
  const transcripts = useRef<Record<string, string>>({});

  const setHalt = useCallback((h: Halt | null) => {
    haltRef.current = h;
    setHaltState(h);
  }, []);

  useEffect(() => {
    const L = loop.current;
    L.alive = true;
    return () => {
      L.alive = false;
      L.ctrl?.abort();
    };
  }, []);

  /* the full reviews of answers marked before a reload, from this device's review store */
  const { ai, order } = deps;
  useEffect(() => {
    if (!ai) return;
    const out: Record<string, AiReview> = {};
    for (const id of order) {
      const s = runRef.current.items[id]?.summary;
      if (!s) continue;
      const r = ai.loadReviews(id).find(x => x.at === s.at);
      if (r) out[id] = r;
    }
    setReviews(r => ({ ...out, ...r }));
  }, [ai, order, runRef]);

  const sendOne = useCallback(async (id: string) => {
    const { S, qs, ai: mod, config } = live.current;
    const L = loop.current;
    const q = qs?.find(x => x.id === id);
    const pages = shotsRef.current[id] || [];
    if (!mod || !q || !pages.length) {
      setRun(r => withStatus(r, id, 'none'));
      return;
    }
    const ctrl = typeof AbortController === 'function' ? new AbortController() : null;
    L.ctrl = ctrl;
    setSending(id);
    setRetry(null);
    setLastErr(x => { const n = { ...x }; delete n[id]; return n; });
    try {
      const answer = await modelAnswer(q);
      const n = Math.max(1, qs?.length || S.ids.length);
      const req: AiRequest = {
        subject: tn(q.topic), question: mod.plain(q.q), modelAnswer: answer === NO_ANSWER ? '' : mod.plain(answer),
        fullMarks: S.marks, minutes: Math.max(1, Math.round(S.minutes / n)),
      };
      const typed = transcripts.current[id];
      if (typed !== undefined) req.transcript = typed;
      else req.pages = pages.map(p => ({ mimeType: 'image/jpeg' as const, data: p.data }));
      const review = await mod.runAiGrade(req, ctrl?.signal, r => {
        if (L.alive) setRetry({ ...r, until: Date.now() + r.waitMs });
      });
      if (!L.alive) return;
      try {
        mod.saveReview(id, review);
      } catch { /* the device copy is optional */ }
      const summary = mod.toSummary(review);
      setReviews(x => ({ ...x, [id]: review }));
      setRun(r => withAi(r, id, summary, review.grade));
    } catch (e) {
      if (!L.alive) return;
      const code = codeOf(e);
      const action = errorAction(code);
      const msg = mod.errorText(e, config);
      if (action === 'stop') return;
      if (action === 'flag') {
        setRun(r => withStatus(r, id, 'flagged'));
        setLastErr(x => ({ ...x, [id]: msg }));
      } else if (action === 'later') {
        setHalt({ kind: 'later', msg });
      } else if (action === 'cool') {
        setHalt({ kind: 'cool', msg, until: Date.now() + COOL_S[code === 'busy' ? 'busy' : 'quota'] * 1000 });
      } else if (action === 'self') {
        setHalt({ kind: 'self', msg });
      } else {
        setRun(r => withStatus(r, id, 'failed'));
        setLastErr(x => ({ ...x, [id]: msg }));
        setHalt({ kind: 'retry', msg });
      }
    } finally {
      delete transcripts.current[id];
      if (L.ctrl === ctrl) L.ctrl = null;
      L.lastEnd = Date.now();
      if (L.alive) {
        setSending(null);
        setRetry(null);
      }
    }
  }, [setHalt, setRun, shotsRef]);

  const pump = useCallback(async () => {
    const L = loop.current;
    if (L.running) return;
    L.running = true;
    try {
      for (;;) {
        const d = live.current;
        if (!L.alive || !d.enabled || !d.ai || !d.qs || haltRef.current) break;
        const id = nextQueued(d.order, runRef.current.items);
        if (!id) break;
        const gap = L.lastEnd + GAP_MS - Date.now();
        if (L.lastEnd && gap > 0) {
          await sleep(Math.min(gap, GAP_MS));
          continue;
        }
        await sendOne(id);
      }
    } finally {
      L.running = false;
    }
  }, [runRef, sendOne]);

  const { enabled, qs } = deps;
  useEffect(() => {
    if (enabled && ai && qs) pump();
  }, [enabled, ai, qs, pump]);

  const clearSoftHalt = () => {
    const h = haltRef.current;
    if (h && (h.kind === 'retry' || h.kind === 'mine' || h.kind === 'stopped' || (h.kind === 'cool' && (h.until || 0) <= Date.now()))) setHalt(null);
  };

  return {
    sending, retry, halt, reviews, lastErr,
    /* "Continue" after a cool-down, "Try again" after a network error: failed ones go back in the queue */
    resume() {
      setHalt(null);
      setRun(r => enqueue(r, live.current.order));
      setTimeout(pump, 0);
    },
    /* one question again (re-photographed, flagged, failed or not sent yet) */
    send(id: string) {
      delete transcripts.current[id];
      clearSoftHalt();
      setRun(r => enqueue(r, live.current.order, [id]));
      setTimeout(pump, 0);
    },
    /* "Fix and re-mark": the corrected transcription instead of the photos */
    regrade(id: string, text: string) {
      clearSoftHalt();
      transcripts.current[id] = text;
      setRun(r => enqueue(r, live.current.order, [id]));
      setTimeout(pump, 0);
    },
    /* the student marks the rest: nothing more goes to the AI until they ask */
    markMyself() {
      loop.current.ctrl?.abort();
      setHalt({ kind: 'mine', msg: '' });
      setRun(r => unqueue(r, live.current.order));
    },
    /* before leaving the page: stop the queue and any call in flight */
    stop() {
      setHalt({ kind: 'stopped', msg: '' });
      loop.current.ctrl?.abort();
    },
  };
}

export type Queue = ReturnType<typeof useQueue>;
