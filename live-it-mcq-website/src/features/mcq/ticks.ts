import { useMemo } from 'react';
import { usePool } from '@/data/queries';
import { examSubs, visiblePool, type QuestionSource } from '@/data/select';
import type { McqTopic } from '@/data/types';
import { answeredByTopic, coverage, subDone, type Coverage } from '@/lib/exam';
import { useProgress } from '@/state/store';
import { useSource } from './data';

/* what app.js's answeredByTopic() and poolBySub() give the tick screens; pool is null until pool.json loads */
export interface Covered {
  seen: Map<string, Set<string>>;
  pool: Map<string, string[]> | null;
}

export function useCovered(): Covered {
  const results = useProgress(s => s.results);
  const src = useSource();
  const data = usePool().data;
  const seen = useMemo(() => answeredByTopic(results), [results]);
  const pool = useMemo(() => (data ? visiblePool(data, src) : null), [data, src]);
  return useMemo(() => ({ seen, pool }), [seen, pool]);
}

export const coverOf = (cov: Covered, topic: string, sub: string): Coverage | null =>
  cov.pool ? coverage(topic, sub, cov.seen, cov.pool) : null;

export const subTick = (cov: Covered, topic: string, sub: string): boolean =>
  !!cov.pool && subDone(topic, sub, cov.seen, cov.pool);

/* app.js topicDone(topic): every subtopic that can be examined has all its questions answered in exams */
export function topicDone(topic: McqTopic | undefined, src: QuestionSource, cov: Covered): boolean {
  if (!topic || !cov.pool) return false;
  const subs = examSubs(topic, src);
  return subs.length > 0 && subs.every(s => subTick(cov, topic.topic, s));
}
