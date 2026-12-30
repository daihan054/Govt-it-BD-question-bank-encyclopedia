import { useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'expo-router';
import { useMemo } from 'react';
import { loadTopicMcq } from '@/data/loaders';
import { dataKeys, useIds, usePool } from '@/data/queries';
import { isShown } from '@/data/select';
import type { Question } from '@/data/types';
import { useIdMaps, useSource } from '@/features/mcq/data';
import { startExam } from '@/features/mcq/startExam';
import { tn } from '@/lib/bn';
import { ALL_QUESTIONS, scopeOf, subLabel } from '@/lib/exam';
import { gradable } from '@/lib/settings';
import { wSubName } from '@/lib/wcover';
import { mcqAttempts, poolSubs, shownAttempts, weakness, type WeakRow } from '@/lib/weakness';
import { useProgress } from '@/state/store';

export type WeakKind = 'mcq' | 'written';

const subName = (kind: WeakKind, sub: string) => (kind === 'mcq' ? (sub ? subLabel(sub) : ALL_QUESTIONS) : wSubName(sub));
export const rowTitle = (kind: WeakKind, r: { topic: string; sub: string }) => `${subName(kind, r.sub)} (${tn(r.topic)})`;

export function useWeakMcq() {
  const results = useProgress(s => s.results);
  const pool = usePool();
  const router = useRouter();
  const client = useQueryClient();
  const src = useSource();
  const maps = useIdMaps();
  const ids = useIds();
  const scoped = useMemo(() => results.filter(r => !!scopeOf(r)), [results]);
  const report = useMemo(() => {
    if (!pool.data || (src !== 'both' && !maps)) return null;
    const all = mcqAttempts(scoped, poolSubs(pool.data));
    return weakness(shownAttempts(all, id => maps?.mcq.get(id)?.source, src));
  }, [pool.data, maps, src, scoped]);
  const retake = async (r: WeakRow) => {
    const all = await client.fetchQuery({ queryKey: dataKeys.mcq(r.topic), queryFn: () => loadTopicMcq(r.topic), staleTime: Infinity });
    const byId = new Map(all.map(q => [q.id, q]));
    const questions = r.stillWrong.map(id => byId.get(id)).filter((q): q is Question => !!q && gradable(q) && isShown(q.source, src));
    void startExam({ id: 'custom', title: `Weak: ${rowTitle('mcq', r)}`, questions, scope: { topic: r.topic, sub: r.sub } }, router);
  };
  /* pool.json (or ids.json, needed for a source setting) could not load: the report would never come */
  const failed = !report && ((!pool.data && pool.isError) || (src !== 'both' && !ids.data && ids.isError));
  const retry = () => {
    if (pool.isError) void pool.refetch();
    if (ids.isError) void ids.refetch();
  };
  return { scoped, report, retake, src, failed, retry };
}
