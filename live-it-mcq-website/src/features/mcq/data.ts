import { useQuery } from '@tanstack/react-query';
import { useMemo } from 'react';
import { fetchAllMcq, fetchTopics, useIds, useIndex } from '@/data/queries';
import { isShown, mcqIdMap, writtenIdMap, type QuestionSource } from '@/data/select';
import type { Question, Source } from '@/data/types';
import { progress, type QHistory } from '@/lib/history';
import { useSyncStatus } from '@/state/useSync';
import { useProgress, useSettings } from '@/state/store';

export type IdInfo = { topic: string; source: Source };

export function useSource(): QuestionSource {
  return useSettings().questionSource as QuestionSource;
}

/* app.js BY_ID / W_BY_ID without the question text */
export function useIdMaps() {
  const ids = useIds();
  const maps = useMemo(() => (ids.data ? { mcq: mcqIdMap(ids.data), written: writtenIdMap(ids.data) } : null), [ids.data]);
  return maps;
}

export const visibleIn = (byId: Map<string, IdInfo>, src: QuestionSource) => (q: IdInfo | undefined) =>
  !!q && isShown(q.source, src);

export function useHist(): Map<string, QHistory> {
  const results = useProgress(s => s.results);
  const practice = useProgress(s => s.practice);
  return useMemo(() => progress(results, practice), [results, practice]);
}

/* The MCQs with these ids, in the order of `ids` (unknown ids are left out), loading only their topics. */
export function useQuestionsByIds(ids: string[] | null | undefined, byId: Map<string, IdInfo> | null) {
  const topics = useMemo(() => {
    if (!ids || !byId) return null;
    const t = new Set<string>();
    ids.forEach(id => { const x = byId.get(id); if (x) t.add(x.topic); });
    return [...t].sort();
  }, [ids, byId]);
  const q = useQuery({
    queryKey: ['mcq-feature', 'topics', ...(topics ?? [])],
    queryFn: () => fetchTopics(topics as string[]),
    enabled: !!topics,
    staleTime: Infinity,
    gcTime: Infinity,
  });
  return useMemo(() => {
    if (!ids || !q.data) return undefined;
    const m = new Map(q.data.map(x => [x.id, x]));
    return ids.map(id => m.get(id)).filter((x): x is Question => !!x);
  }, [ids, q.data]);
}

export function useTopicsMcq(topics: string[] | null) {
  return useQuery({
    queryKey: ['mcq-feature', 'topics', ...[...(topics ?? [])].sort()],
    queryFn: () => fetchTopics(topics as string[]),
    enabled: !!topics && topics.length > 0,
    staleTime: Infinity,
    gcTime: Infinity,
  });
}

export function useAllMcq() {
  return useQuery({ queryKey: ['mcq-feature', 'all'], queryFn: fetchAllMcq, staleTime: Infinity, gcTime: Infinity });
}

/* saved exams: the local server's list in local mode, data/exams.json (index.exams) online */
export function useSavedExams() {
  const index = useIndex();
  const mode = useSyncStatus(s => s.mode);
  const local = useSyncStatus(s => s.exams);
  return mode === 'local' && local ? local : index.data?.exams ?? [];
}
