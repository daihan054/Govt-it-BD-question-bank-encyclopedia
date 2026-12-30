import { isShown, type QuestionSource } from '../../../data/select';
import type { IdIndex, Source } from '../../../data/types';
import { scopeOf, subKey } from '../../../lib/exam';
import { allDone, share, sumTally, tallyDone, type Tally } from '../../../lib/tree';

/* Reading-mode ticks for the MCQs: a question is done when it is marked memorized. Only the questions the
   question-source setting shows count. A subtopic is done when all its shown questions are memorized, a subject when
   all of its are (so when every subtopic is), the section when every subject that has questions is. Nothing here names a
   subject or subtopic: they all come from ids.json / the topic JSON, so new ones get their ticks by themselves. */

const SOURCES: Source[] = ['previous', 'practice'];

const bump = (m: Map<string, Tally>, key: string, done: boolean) => {
  const t = m.get(key) || { done: 0, total: 0 };
  m.set(key, { done: t.done + (done ? 1 : 0), total: t.total + 1 });
};

/* subject -> memorized / shown MCQs, from ids.json (no topic JSON needed) */
export function subjectTallies(ids: IdIndex, src: QuestionSource, memo: ReadonlySet<string>): Map<string, Tally> {
  const m = new Map<string, Tally>();
  for (const [id, t, s] of ids.mcq) if (isShown(SOURCES[s], src)) bump(m, ids.topics[t], memo.has(id));
  return m;
}

/* one subject's questions: subtopic -> memorized / shown, and the whole subject under '' */
export function subTallies(list: readonly { id: string; sub: string; source: Source }[], src: QuestionSource,
  memo: ReadonlySet<string>): Map<string, Tally> {
  const m = new Map<string, Tally>([['', { done: 0, total: 0 }]]);
  for (const q of list) {
    if (!isShown(q.source, src)) continue;
    const on = memo.has(q.id);
    bump(m, q.sub, on);
    bump(m, '', on);
  }
  return m;
}

/* subKey(topic, sub) and the topic of every subject exam that asked a question of the pool the source setting shows, so an
   exam on the hidden source never marks a scope started */
export function examinedScopes(results: readonly (Parameters<typeof scopeOf>[0] & { answers?: { id: string }[] })[],
  pool: ReadonlyMap<string, readonly string[]>): Set<string> {
  const vis = new Set<string>();
  pool.forEach(l => l.forEach(id => vis.add(id)));
  const s = new Set<string>();
  for (const r of results) {
    const x = scopeOf(r);
    if (x && (r.answers || []).some(a => vis.has(a.id))) s.add(subKey(x.topic, x.sub)).add(x.topic);
  }
  return s;
}

export interface Tick {
  done: boolean;
  progress: number | null; /* 0..1 for the % badge while started and not done */
}

/* the % badge: a started tally never reads 0% (the badge rounds), so the first mark always shows */
export function badge(t: Tally): number | null {
  const s = share(t);
  return s === null ? null : Math.max(0.01, s);
}

/* a Subject Care % badge: the share answered correctly, once started (a question answered in a subject exam, right or
   wrong, or an exam taken on the scope) and while not finished; null otherwise (not started: empty ring; done: the tick).
   A started share never rounds up from nothing, so a scope with only wrong answers reads 0%. */
export function startedShare(t: Tally, started: boolean): number | null {
  if (!t.total || t.done >= t.total || !(started || t.done > 0)) return null;
  return t.done ? Math.max(0.01, t.done / t.total) : 0;
}

export const leafTick = (t: Tally | undefined): Tick => (t ? { done: tallyDone(t), progress: badge(t) } : { done: false, progress: null });

/* a parent over its children: done when every child with questions is done (children with none are skipped, a parent
   without such a child is not done); the badge is the share of all their questions */
export function parentTick(kids: Iterable<Tally>): Tick {
  const work = [...kids].filter(t => t.total > 0);
  return { done: allDone(work.map(tallyDone)), progress: badge(sumTally(work)) };
}
