import { useEffect, useMemo, useState } from 'react';
import type { WrittenQuestion } from '@/data/types';
import { r2 } from '@/lib/dates';
import type { PaperRow } from '@/lib/wanalysis';
import { answered, markedCount, type WItem, type WRun } from '@/lib/wqueue';
import type { Grade, RunningWritten } from '@/state/types';
import { modelAnswer } from '@/features/written/data';
import type { AiMod } from './aiModule';
import type { Gate } from './Notes';
import type { Queue } from './useQueue';

export const SELF: [Grade, string, number][] = [['ok', 'Good', 2], ['part', 'Partial', 1], ['no', 'Missed', 0]];

export const STATUS_TEXT: Record<WItem['status'], string> = {
  none: 'Not sent', queued: 'Waiting for AI', done: 'Marked by AI', flagged: 'Check this one', failed: 'Not marked', self: 'Your marks',
};

export function useNow(on: boolean): number {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (!on) return;
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [on]);
  return now;
}

export interface MarkCards {
  order: string[];
  answers: string[] | null;
  cooling: boolean;
  secsTo: (t: number) => number;
  marked: number;
  total: number;
  score: number;
  aiUsable: boolean;
  queued: boolean;
  rows: PaperRow[];
}

export function useMarkCards({ S, qs, run, ai, gate, queue }: {
  S: RunningWritten; qs: WrittenQuestion[]; run: WRun; ai: AiMod | null; gate: Gate; queue: Queue;
}): MarkCards {
  const order = useMemo(() => qs.map(q => q.id), [qs]);
  const [answers, setAnswers] = useState<string[] | null>(null);
  useEffect(() => {
    let live = true;
    Promise.all(qs.map(modelAnswer)).then(a => live && setAnswers(a));
    return () => { live = false; };
  }, [qs]);

  const { halt, retry } = queue;
  const cooling = halt?.kind === 'cool' && (halt.until || 0) > Date.now();
  const now = useNow(!!retry || cooling);
  const secsTo = (t: number) => Math.max(0, Math.ceil((t - now) / 1000));
  const { marked, total } = markedCount(order, run.items);
  const score = r2(order.reduce((a, id) => { const it = run.items[id]; return a + (it && answered(it) ? it.got || 0 : 0); }, 0));
  const aiUsable = gate === 'ready' && !!ai && halt?.kind !== 'self' && halt?.kind !== 'later';
  const queued = order.some(id => run.items[id]?.status === 'queued');

  const rows: PaperRow[] = useMemo(() => qs.map(q => {
    const it = run.items[q.id];
    return {
      topic: q.topic, marks: S.marks, got: it && answered(it) ? it.got || 0 : 0, answered: answered(it),
      flagged: it?.status === 'flagged', miss: it?.summary?.miss,
    };
  }), [qs, run.items, S.marks]);

  return { order, answers, cooling, secsTo, marked, total, score, aiUsable, queued, rows };
}

export interface MarkCardView {
  status: string;
  canSend: boolean;
  showSlot: boolean;
  self: boolean;
  sendLabel: string;
}

export function markCardView({ it, shots, sending, aiUsable, cooling, retake }: {
  it: WItem; shots: number; sending: boolean; aiUsable: boolean; cooling: boolean; retake: boolean;
}): MarkCardView {
  const s = it.summary;
  return {
    status: sending ? 'Marking…' : STATUS_TEXT[it.status],
    canSend: aiUsable && shots > 0 && !sending && it.status !== 'queued' && !cooling,
    showSlot: retake || it.status === 'flagged' || it.status === 'failed' || (it.status === 'none' && !s),
    self: it.status === 'self',
    sendLabel: s || it.status === 'flagged' || it.status === 'failed' ? '📷 Send again to AI' : '📷 Send to AI',
  };
}
