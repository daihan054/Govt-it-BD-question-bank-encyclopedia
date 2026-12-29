import type { AiSummary, Grade, KVStorage } from '../state/types';
import type { AiErrorCode } from './aiTypes';
import { gradeFromInput } from './written';

/* The v3 written exam runner's own state: which phase the paper is in and, per question, how many photos it has and
   where its AI marking stands. Kept on this device only (localStorage), keyed by the running exam; never synced.
   The queue sends one question at a time; errorAction() says what the runner does when a call fails. Pure. */

export const WEXAM_KEY = 'livemcq-v3-wexam';
/* the pause between two AI calls of one paper */
export const GAP_MS = 4000;
/* after the client's own retries gave up: seconds before "Continue" works */
export const COOL_S = { busy: 20, quota: 60 } as const;

export type WPhase = 'paper' | 'upload' | 'mark';
export type WStatus = 'none' | 'queued' | 'done' | 'flagged' | 'failed' | 'self';

export interface WItem {
  pages: number;
  status: WStatus;
  /* the marks that count: the AI's, or the student's own when they marked it themselves */
  got?: number;
  grade?: Grade;
  /* the AI's short review, kept when the student overrides its marks */
  summary?: AiSummary;
}

export interface WRun {
  key: string;
  phase: WPhase;
  submittedAt?: number;
  items: Record<string, WItem>;
}

export const runKeyOf = (S: { id: string; startedAt: number }): string => `${S.id}@${S.startedAt}`;

export const newRun = (key: string): WRun => ({ key, phase: 'paper', items: {} });

export const itemOf = (run: WRun, id: string): WItem => run.items[id] || { pages: 0, status: 'none' };

const PHASES: readonly WPhase[] = ['paper', 'upload', 'mark'];
const STATUSES: readonly WStatus[] = ['none', 'queued', 'done', 'flagged', 'failed', 'self'];
const GRADE_SET: readonly Grade[] = ['ok', 'part', 'no'];
const BAD_KEYS = new Set(['__proto__', 'constructor', 'prototype']);
const MAX_PAGES_PER_Q = 10;

const isObj = (x: unknown): x is Record<string, unknown> => !!x && typeof x === 'object' && !Array.isArray(x);
const finite = (x: unknown): x is number => typeof x === 'number' && Number.isFinite(x);
const str = (x: unknown, n: number): string | undefined => (typeof x === 'string' ? x.slice(0, n) : undefined);

function cleanSummary(x: unknown): AiSummary | undefined {
  if (!isObj(x) || x.v !== 1 || !finite(x.got) || !finite(x.of) || x.of <= 0 || typeof x.at !== 'string') return undefined;
  const s: AiSummary = {
    v: 1, m: str(x.m, 40) || '', got: Math.max(0, Math.min(x.of, x.got)), of: x.of,
    conf: finite(x.conf) ? Math.max(0, Math.min(1, x.conf)) : 0, at: x.at.slice(0, 40),
  };
  const strings = (v: unknown, n: number, len: number) =>
    Array.isArray(v) ? v.filter((m): m is string => typeof m === 'string').slice(0, n).map(m => m.slice(0, len)) : [];
  const flags = strings(x.flags, 10, 40);
  if (flags.length) s.flags = flags;
  const miss = strings(x.miss, 5, 120);
  if (miss.length) s.miss = miss;
  const note = str(x.note, 400);
  if (note) s.note = note;
  return s;
}

/* a stored run, checked field by field; anything odd is dropped. Only the exam's own questions are kept. */
export function cleanRun(raw: unknown, key: string, ids: string[], marks: number): WRun {
  const run = newRun(key);
  if (!isObj(raw) || raw.key !== key) return run;
  if (PHASES.includes(raw.phase as WPhase)) run.phase = raw.phase as WPhase;
  if (finite(raw.submittedAt)) run.submittedAt = raw.submittedAt;
  const items = isObj(raw.items) ? raw.items : {};
  for (const id of ids) {
    const x = items[id];
    if (BAD_KEYS.has(id) || !isObj(x)) continue;
    const it: WItem = {
      pages: finite(x.pages) ? Math.max(0, Math.min(MAX_PAGES_PER_Q, Math.floor(x.pages))) : 0,
      status: STATUSES.includes(x.status as WStatus) ? (x.status as WStatus) : 'none',
    };
    if (finite(x.got)) it.got = Math.max(0, Math.min(marks, x.got));
    if (GRADE_SET.includes(x.grade as Grade)) it.grade = x.grade as Grade;
    const summary = cleanSummary(x.summary);
    if (summary) it.summary = summary;
    run.items[id] = it;
  }
  return run;
}

const browserStorage = (): KVStorage | null => {
  try {
    return typeof localStorage === 'undefined' ? null : localStorage;
  } catch {
    return null;
  }
};

export function loadRun(key: string, ids: string[], marks: number, storage: KVStorage | null = browserStorage()): WRun {
  let raw: unknown = null;
  try {
    raw = storage ? JSON.parse(storage.getItem(WEXAM_KEY) as string) : null;
  } catch {
    raw = null;
  }
  return cleanRun(raw, key, ids, marks);
}

export function saveRun(run: WRun, storage: KVStorage | null = browserStorage()): void {
  try {
    if (storage) storage.setItem(WEXAM_KEY, JSON.stringify(run));
  } catch { /* storage full or blocked: the run lives on in memory */ }
}

export function dropRun(storage: KVStorage | null = browserStorage()): void {
  try {
    if (storage) storage.removeItem(WEXAM_KEY);
  } catch { /* nothing to do */ }
}

const patch = (run: WRun, id: string, change: Partial<WItem>): WRun => ({
  ...run, items: { ...run.items, [id]: { ...itemOf(run, id), ...change } },
});

export const withPages = (run: WRun, id: string, pages: number): WRun => patch(run, id, { pages });

/* put questions in the queue: by default every one with a photo that is not marked yet (or failed); with `only`,
   just those (a re-photographed or flagged one sent again) */
export function enqueue(run: WRun, ids: string[], only?: string[]): WRun {
  let out = run;
  for (const id of only || ids) {
    const it = itemOf(out, id);
    if (!it.pages) continue;
    if (only || it.status === 'none' || it.status === 'failed') out = patch(out, id, { status: 'queued' });
  }
  return out;
}

/* nothing in the queue any more (the student marks the rest themselves) */
export function unqueue(run: WRun, ids: string[]): WRun {
  let out = run;
  for (const id of ids) if (itemOf(out, id).status === 'queued') out = patch(out, id, { status: 'none' });
  return out;
}

/* the next question to send, in paper order */
export function nextQueued(ids: string[], items: Record<string, WItem>): string | null {
  return ids.find(id => items[id]?.status === 'queued' && items[id].pages > 0) ?? null;
}

/* flags that mean the AI could not really mark the sheet (it gives 0 for them) */
export const ZERO_FLAGS: readonly string[] = ['blank', 'illegible', 'off_topic', 'not_answer_sheet'];
export const isFlagged = (flags: readonly string[] | undefined): boolean => !!flags && flags.some(f => ZERO_FLAGS.includes(f));

export function withAi(run: WRun, id: string, summary: AiSummary, grade: Grade): WRun {
  return patch(run, id, { status: isFlagged(summary.flags) ? 'flagged' : 'done', got: summary.got, grade, summary });
}

/* the student's own marks: they count in place of the AI's, whose summary stays */
export function withSelf(run: WRun, id: string, got: number, grade: Grade): WRun {
  return patch(run, id, { status: 'self', got, grade });
}

export const withStatus = (run: WRun, id: string, status: WStatus): WRun => patch(run, id, { status });

/* the AI marks the student accepted again after overriding them */
export function backToAi(run: WRun, id: string): WRun {
  const it = itemOf(run, id);
  if (!it.summary) return run;
  return patch(run, id, { status: isFlagged(it.summary.flags) ? 'flagged' : 'done', got: it.summary.got, grade: gradeFromInput(it.summary.got, it.summary.of).grade });
}

/** What the runner does when an AI call fails (after the client's own automatic retries) */
export type WAction =
  | 'flag' /* the sheet cannot be read: mark this one flagged, go on with the next */
  | 'later' /* Google's daily quota: stop, keep everything, mark later or by hand */
  | 'cool' /* busy or per-minute quota: stop, count down, then "Continue" */
  | 'retry' /* network or a bad reply: stop, "Try again" */
  | 'self' /* AI is off, not available or the user is signed out: self-marking only */
  | 'stop'; /* cancelled by the user */

export function errorAction(code: AiErrorCode): WAction {
  switch (code) {
    case 'unreadable': return 'flag';
    case 'daily_quota': return 'later';
    case 'busy':
    case 'quota': return 'cool';
    case 'off':
    case 'local':
    case 'signed_out': return 'self';
    case 'cancelled': return 'stop';
    default: return 'retry';
  }
}

/* "3/5 marked": questions with photos, and how many of them have marks (from AI or the student) */
export function markedCount(ids: string[], items: Record<string, WItem>): { marked: number; total: number } {
  let marked = 0, total = 0;
  for (const id of ids) {
    const it = items[id];
    if (!it || !it.pages) continue;
    total++;
    if (it.status === 'self' || it.summary) marked++;
  }
  return { marked, total };
}

/* answered = it has a photo or the student's own marks; only these get a grade event when the result is saved */
export const answered = (it: WItem | undefined): boolean => !!it && (it.pages > 0 || it.status === 'self');

/* the arrays finishWritten() takes, plus which questions get a grade event */
export function finalRows(ids: string[], items: Record<string, WItem>): {
  got: (number | null)[]; grades: (Grade | null)[]; summaries: (AiSummary | null)[]; graded: boolean[];
} {
  const rows = ids.map(id => items[id]);
  return {
    got: rows.map(it => (it && answered(it) && it.got !== undefined ? it.got : null)),
    grades: rows.map(it => (it && answered(it) ? it.grade || 'no' : null)),
    summaries: rows.map(it => (it && answered(it) && it.summary ? it.summary : null)),
    graded: rows.map(answered),
  };
}

/* questions with a photo but no marks yet (from AI or the student) */
export const unmarked = (ids: string[], items: Record<string, WItem>): number =>
  ids.filter(id => { const it = items[id]; return !!it && it.pages > 0 && it.status !== 'self' && !it.summary; }).length;
