import { tn } from './bn';
import type { WHistory, WrittenQuestionLike } from './written';

/* Written coverage, the written twin of Subject Care's coverage(): a question is done when its latest grade is "Got it",
   weak when its latest grade is "Partly" or "Didn't know", unread when it was never graded. Nothing new is stored:
   everything is worked out from the written grade history, so old grades count from the first day. */

export const W_SCOPE = 'ws:';
export const W_OTHERS = '-';
export const W_MIN_PER_Q = 9;
export const W_MARKS = 10;
export const W_SIZES = [3, 5, 8, 10];

/* sub null = the whole subject; '' = the questions with no subtopic */
export interface WScope {
  topic: string;
  sub: string | null;
}

export interface WCoverage {
  total: number;
  done: number;
  weak: string[];
  unread: string[];
  left: string[];
}

export function writtenCoverage<W extends WrittenQuestionLike>(scope: WScope, list: W[], prog: Map<string, WHistory>): WCoverage {
  const all = list.filter(q => q.topic === scope.topic && (scope.sub === null || q.sub === scope.sub));
  const weak: string[] = [], unread: string[] = [];
  let done = 0;
  for (const q of all) {
    const h = prog.get(q.id);
    if (!h) unread.push(q.id);
    else if (h.grade === 'ok') done++;
    else weak.push(q.id);
  }
  return { total: all.length, done, weak, unread, left: [...unread, ...weak] };
}

export const wDone = (c: WCoverage | null | undefined): boolean => !!c && c.total > 0 && !c.left.length;

/* the share done, once anything in the scope has been graded and while something is left; null otherwise */
export const wProgress = (c: WCoverage | null | undefined): number | null =>
  c && c.total && c.left.length && c.unread.length < c.total ? c.done / c.total : null;

/* the next exam of a scope: the first n questions left, unread (most asked first, as the bank orders them) before weak */
export function wNextPick(c: WCoverage, n: number): { ids: string[]; weak: number; unread: number } {
  const ids = c.left.slice(0, Math.max(1, n));
  const unread = ids.filter(id => c.unread.includes(id)).length;
  return { ids, unread, weak: ids.length - unread };
}

export const wNextLabel = (p: { weak: number; unread: number }): string =>
  'Next exam: ' + [p.weak ? `${p.weak} weak` : '', p.unread ? `${p.unread} unread` : ''].filter(Boolean).join(' + ');

export const wLeftNote = (c: WCoverage): string => {
  const parts = [c.weak.length ? `${c.weak.length} weak` : '', c.unread.length ? `${c.unread.length} not read yet` : ''].filter(Boolean);
  return parts.join(' · ');
};

export const wSubName = (sub: string | null): string => (sub === null ? 'All questions' : sub || 'Others');

export const wScopeTitle = (s: WScope): string => `Written: ${tn(s.topic)} › ${wSubName(s.sub)}`;

/* the scope rides in the exam id, so a written result needs no new field: ws:<topic>:<sub>, sub '*' = whole subject */
export const wScopeId = (s: WScope): string =>
  W_SCOPE + encodeURIComponent(s.topic) + ':' + (s.sub === null ? '*' : encodeURIComponent(s.sub));

export function wScopeOf(examId: string | null | undefined): WScope | null {
  if (!examId || !examId.startsWith(W_SCOPE)) return null;
  const [t, s, ...rest] = examId.slice(W_SCOPE.length).split(':');
  if (!t || s === undefined || rest.length) return null;
  try {
    return { topic: decodeURIComponent(t), sub: s === '*' ? null : decodeURIComponent(s) };
  } catch {
    return null;
  }
}

export const wSubParam = (sub: string): string => (sub ? encodeURIComponent(sub) : W_OTHERS);
export const wSubFromParam = (p: string): string => (p === W_OTHERS ? '' : p);

/* subtopics of a subject, biggest first, each with its coverage */
export function wSubCovers<W extends WrittenQuestionLike>(topic: string, list: W[], prog: Map<string, WHistory>): { sub: string; cover: WCoverage }[] {
  const n = new Map<string, number>();
  list.filter(q => q.topic === topic).forEach(q => n.set(q.sub, (n.get(q.sub) || 0) + 1));
  return [...n].sort((a, b) => b[1] - a[1]).map(([sub]) => ({ sub, cover: writtenCoverage({ topic, sub }, list, prog) }));
}

/* subject-level counts from the id -> topic map alone (no question files): got right and weak per topic */
export function wTopicTally(topicOf: Map<string, string>, prog: Map<string, WHistory>): Map<string, { done: number; weak: number }> {
  const m = new Map<string, { done: number; weak: number }>();
  for (const [id, h] of prog) {
    const t = topicOf.get(id);
    if (!t) continue;
    const x = m.get(t) || { done: 0, weak: 0 };
    if (h.grade === 'ok') x.done++;
    else x.weak++;
    m.set(t, x);
  }
  return m;
}

/* the subtopic exam most recently taken that still has questions left, newest first */
export function wLastOpen(results: { exam_id: string; submitted_at: string }[]): WScope[] {
  const seen = new Set<string>();
  const out: WScope[] = [];
  [...results].sort((a, b) => (a.submitted_at < b.submitted_at ? 1 : -1)).forEach(r => {
    const s = wScopeOf(r.exam_id);
    if (!s) return;
    const k = wScopeId(s);
    if (seen.has(k)) return;
    seen.add(k);
    out.push(s);
  });
  return out;
}
