import { useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'expo-router';
import { useMemo } from 'react';
import { loadTopicMcq } from '@/data/loaders';
import { dataKeys, usePool } from '@/data/queries';
import type { Question } from '@/data/types';
import { startExam } from '@/features/mcq/startExam';
import { scopeOf } from '@/lib/exam';
import { gradable } from '@/lib/settings';
import { mcqAttempts, poolSubs, weakness, type WeakRow } from '@/lib/weakness';
import { useProgress } from '@/state/store';
import { rowTitle } from './WeakParts';

export function useWeakMcq() {
  const results = useProgress(s => s.results);
  const pool = usePool();
  const router = useRouter();
  const client = useQueryClient();
  const scoped = useMemo(() => results.filter(r => !!scopeOf(r)), [results]);
  const report = useMemo(() => (pool.data ? weakness(mcqAttempts(scoped, poolSubs(pool.data))) : null), [pool.data, scoped]);
  const retake = async (r: WeakRow) => {
    const all = await client.fetchQuery({ queryKey: dataKeys.mcq(r.topic), queryFn: () => loadTopicMcq(r.topic), staleTime: Infinity });
    const byId = new Map(all.map(q => [q.id, q]));
    const questions = r.stillWrong.map(id => byId.get(id)).filter((q): q is Question => !!q && gradable(q));
    void startExam({ id: 'custom', title: `Weak: ${rowTitle('mcq', r)}`, questions, scope: { topic: r.topic, sub: r.sub } }, router);
  };
  return { scoped, report, retake };
}
