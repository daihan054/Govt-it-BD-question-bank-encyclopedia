import { useMemo } from 'react';
import { usePool } from '@/data/queries';
import { examSubs, visiblePool, type QuestionSource } from '@/data/select';
import type { DataIndex, McqTopic } from '@/data/types';
import { answeredByTopic, coverage, scopeOf, subDone, subKey, type Coverage } from '@/lib/exam';
import { allDone, EMPTY, sumTally } from '@/lib/tree';
import { badge } from '@/features/v3/mcq/readTicks';
import { useProgress } from '@/state/store';
import { useSource } from './data';

/* each question's latest exam answer and the gradable pool, for the tick screens; pool is null until pool.json loads */
export interface Covered {
  seen: Map<string, Map<string, boolean>>;
  pool: Map<string, string[]> | null;
  examined: Set<string>; /* subKey(topic, sub) of every subject exam, and its topic */
}

export function useCovered(): Covered {
  const results = useProgress(s => s.results);
  const src = useSource();
  const data = usePool().data;
  const seen = useMemo(() => answeredByTopic(results), [results]);
  const pool = useMemo(() => (data ? visiblePool(data, src) : null), [data, src]);
  const examined = useMemo(() => {
    const s = new Set<string>();
    results.forEach(r => {
      const x = scopeOf(r);
      if (x) s.add(subKey(x.topic, x.sub)).add(x.topic);
    });
    return s;
  }, [results]);
  return useMemo(() => ({ seen, pool, examined }), [seen, pool, examined]);
}

export const coverOf = (cov: Covered, topic: string, sub: string): Coverage | null =>
  cov.pool ? coverage(topic, sub, cov.seen, cov.pool) : null;

/* the share of a subtopic's (sub '' = the subject's) questions last answered correctly in exams, once it has had an
   exam and while wrong or untouched questions are left; null otherwise (no exam yet, or done: the tile shows the tick) */
export function progressOf(cov: Covered, topic: string, sub: string): number | null {
  const c = coverOf(cov, topic, sub);
  if (!c || !c.total || !c.left.length) return null;
  const started = c.done > 0 || cov.examined.has(sub ? subKey(topic, sub) : topic);
  return started ? c.done / c.total : null;
}

export const subTick = (cov: Covered, topic: string, sub: string): boolean =>
  !!cov.pool && subDone(topic, sub, cov.seen, cov.pool);

/* every subtopic that can be examined has all its questions last answered correctly in exams */
export function topicDone(topic: McqTopic | undefined, src: QuestionSource, cov: Covered): boolean {
  if (!topic || !cov.pool) return false;
  const subs = examSubs(topic, src);
  return subs.length > 0 && subs.every(s => subTick(cov, topic.topic, s));
}

export interface CareSection {
  done: boolean;            /* every subject with exam-able subtopics is topicDone */
  progress: number | null;  /* the share of those subjects' exam questions last answered correctly, while started and not done */
  complete: number;         /* subjects done */
  subjects: number;         /* subjects with exam-able subtopics */
}

/* the top of the Subject Care tree: subtopic ✓ (subTick) -> subject ✓ (topicDone) -> the whole section; subjects with
   nothing to examine under the question-source setting are skipped. null until index.json and pool.json load. */
export function careSection(index: DataIndex | undefined, src: QuestionSource, cov: Covered): CareSection | null {
  if (!index || !cov.pool) return null;
  const work = index.mcq.topics.filter(t => examSubs(t, src).length > 0);
  const flags = work.map(t => topicDone(t, src, cov));
  const done = allDone(flags);
  const tally = sumTally(work.map(t => {
    const c = coverOf(cov, t.topic, '');
    return c ? { done: c.done, total: c.total } : EMPTY;
  }));
  return { done, progress: done ? null : badge(tally), complete: flags.filter(Boolean).length, subjects: work.length };
}
