import { useQueries, type QueryObserverResult } from '@tanstack/react-query';
import { useMemo } from 'react';
import { dataKeys } from '@/data/queries';
import { loadTopicMcq, loadWrittenTopic } from '@/data/loaders';
import { isShown } from '@/data/select';
import type { Question, WrittenQuestion } from '@/data/types';
import { inPicks, type CustomKind, type CustomPick } from '@/lib/customExam';
import { gradable } from '@/lib/settings';
import { useSource } from '@/features/mcq/data';
import { useWSource, wShown } from '@/features/v3/written/data';

export interface CustomPools<Q> {
  /* topic -> its questions inside the picks (source-filtered, MCQ gradable only); null while any picked topic loads */
  pools: Record<string, Q[]> | null;
  error: boolean;
}

/* Loads the picked subjects' questions (one query per picked topic, with the same keys, loaders and cache times as
   useTopicMcq / useWrittenTopic in src/data/queries.ts, so the cache is shared) and filters them with inPicks. */

const STATIC = { staleTime: Infinity, gcTime: Infinity } as const;

/* the picked topics, each once, in pick order */
const topicsOf = (picks: CustomPick[]): string[] => [...new Set(picks.map(p => p.topic).filter(Boolean))];

interface Loaded<T> {
  datas: (T[] | undefined)[];
  pending: boolean;
  error: boolean;
}

/* module-level (stable) combine: useQueries keeps its result identity (replaceEqualDeep) while the data is unchanged */
function combine<T>(results: QueryObserverResult<T[], Error>[]): Loaded<T> {
  return {
    datas: results.map(r => r.data),
    pending: results.some(r => r.isPending),
    error: results.some(r => r.isError),
  };
}

function build<Q extends { topic?: string; sub?: string | null }>(
  topics: string[], loaded: Loaded<Q>, keep: (q: Q) => boolean,
): CustomPools<Q> {
  if (loaded.error) return { pools: null, error: true };
  if (loaded.pending) return { pools: null, error: false };
  const pools: Record<string, Q[]> = {};
  topics.forEach((t, i) => { pools[t] = (loaded.datas[i] ?? []).filter(keep); });
  return { pools, error: false };
}

export function useMcqPools(picks: CustomPick[]): CustomPools<Question> {
  const src = useSource();
  const topics = useMemo(() => topicsOf(picks), [picks]);
  const loaded = useQueries({
    queries: topics.map(t => ({ queryKey: dataKeys.mcq(t), queryFn: () => loadTopicMcq(t), ...STATIC })),
    combine: combine<Question>,
  });
  return useMemo(() => {
    /* gradable && !conflict is examPool's rule, the one every other exam uses (pool.json / McqSub.e count the same) */
    return build(topics, loaded, q => gradable(q) && !q.conflict && isShown(q.source, src) && inPicks(q, picks));
  }, [topics, loaded, src, picks]);
}

export function useWrittenPools(picks: CustomPick[]): CustomPools<WrittenQuestion> {
  const src = useWSource();
  const topics = useMemo(() => topicsOf(picks), [picks]);
  const loaded = useQueries({
    queries: topics.map(t => ({ queryKey: dataKeys.written(t), queryFn: () => loadWrittenTopic(t), ...STATIC })),
    combine: combine<WrittenQuestion>,
  });
  /* written: every question of the written source setting (useWSource); q.sub '' = 'Others', the same key
     WrittenTopic.subs[].sub and the Subject Care sub pages use */
  return useMemo(() => build(topics, loaded, q => wShown(q, src) && inPicks(q, picks)), [topics, loaded, src, picks]);
}

export type { CustomKind };
