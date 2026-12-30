import { useQuery } from '@tanstack/react-query';
import { useMemo, useRef } from 'react';
import { loadAnswers } from '@/data/loaders';
import { fetchAllWritten, fetchWrittenTopics, useIds } from '@/data/queries';
import { writtenIdMap } from '@/data/select';
import type { TextById, WrittenQuestion } from '@/data/types';
import { writtenProgress, type WHistory } from '@/lib/written';
import { useProgress } from '@/state/store';
import { shownWritten, useWSource } from '@/features/v3/written/data';

export const NO_ANSWER = '(Answer not found)';
export const ALL_SUBS = '*';

const STATIC = { staleTime: Infinity, gcTime: Infinity } as const;

export function useWrittenProg(): Map<string, WHistory> {
  const written = useProgress(s => s.written);
  return useMemo(() => writtenProgress(written), [written]);
}

/* app.js W_BY_ID without the question text: id -> topic, for every written question */
export function useWrittenIds(): Map<string, string> | undefined {
  const ids = useIds();
  return useMemo(() => (ids.data ? writtenIdMap(ids.data) : undefined), [ids.data]);
}

export function useAllWritten(enabled = true) {
  return useQuery({ queryKey: ['data', 'written-all'], queryFn: fetchAllWritten, enabled, ...STATIC });
}

/* useWrittenIds cut to the written source setting (id -> topic of the questions it shows); with a source set it loads
   every written file, as ids.json has no written source. Results and running exams keep useWrittenIds. */
export function useShownWrittenIds(): Map<string, string> | undefined {
  const src = useWSource();
  const ids = useWrittenIds();
  const all = useAllWritten(src !== 'both').data;
  return useMemo(() => {
    if (src === 'both') return ids;
    const shown = shownWritten(all, src);
    return shown && new Map(shown.map(q => [q.id, q.topic]));
  }, [src, ids, all]);
}

export function useWrittenOfTopics(topics: string[] | undefined) {
  const key = topics ? [...new Set(topics)].sort() : [];
  return useQuery({
    queryKey: ['data', 'written-topics', ...key],
    queryFn: () => fetchWrittenTopics(key),
    enabled: !!topics,
    ...STATIC,
  });
}

/* The questions of a list of ids (in that order), loading only the topics they belong to. */
export function useWrittenByIds(ids: string[] | undefined): WrittenQuestion[] | undefined {
  const topicOf = useWrittenIds();
  const topics = useMemo(
    () => (ids && topicOf ? [...new Set(ids.map(id => topicOf.get(id)).filter((t): t is string => !!t))] : undefined),
    [ids, topicOf],
  );
  const data = useWrittenOfTopics(topics).data;
  return useMemo(() => {
    if (!ids || !data) return undefined;
    const byId = new Map(data.map(q => [q.id, q]));
    return ids.map(id => byId.get(id)).filter((q): q is WrittenQuestion => !!q);
  }, [ids, data]);
}

/* The model answers of several topics in one map (the read mode of a list that spans topics). */
export function useAnswersOf(topics: string[] | undefined) {
  const key = topics ? [...new Set(topics)].sort() : [];
  return useQuery({
    queryKey: ['data', 'answers-of', ...key],
    queryFn: async (): Promise<TextById> => Object.assign({}, ...(await Promise.all(key.map(loadAnswers)))),
    enabled: !!topics,
    ...STATIC,
  });
}

export async function modelAnswer(q: { id: string; topic: string }): Promise<string> {
  try {
    const answers = await loadAnswers(q.topic);
    return answers[q.id] ?? NO_ANSWER;
  } catch {
    return NO_ANSWER;
  }
}

/* A list that is worked out once, when its data is ready, and then kept (app.js built it once per route). */
export function useFrozen<T>(key: string, ready: boolean, compute: () => T): T | undefined {
  const ref = useRef<{ key: string; value: T } | null>(null);
  if (ref.current && ref.current.key !== key) ref.current = null;
  if (ready && !ref.current) ref.current = { key, value: compute() };
  return ref.current?.value;
}
