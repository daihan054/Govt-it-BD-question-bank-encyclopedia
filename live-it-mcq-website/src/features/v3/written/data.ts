import { useQuery } from '@tanstack/react-query';
import { useMemo } from 'react';
import { fetchAllWritten, useIndex, useWrittenTopic } from '@/data/queries';
import type { WrittenQuestion } from '@/data/types';
import { wSource } from '@/lib/settings';
import { useSettings } from '@/state/store';
import type { QuestionSource } from '@/state/types';

/* a written question's source: practice (3. Practice-answer-only) or previous-year */
export const wSourceOf = (q: Pick<WrittenQuestion, 'source'>): 'previous' | 'practice' => (q.source === 'practice' ? 'practice' : 'previous');

/* the question-source setting: previous hides practice questions, practice shows only them */
export const wShown = (q: Pick<WrittenQuestion, 'source'>, src: QuestionSource): boolean => src === 'both' || wSourceOf(q) === src;

/* the written question-source setting (Profile > Settings): every written page lists, counts and draws only these */
export function useWSource(): QuestionSource {
  return wSource(useSettings());
}

/* a written list cut to the setting; undefined stays undefined (loading) */
export const shownWritten = <Q extends Pick<WrittenQuestion, 'source'>>(list: Q[] | undefined, src: QuestionSource): Q[] | undefined =>
  list && (src === 'both' ? list : list.filter(q => wShown(q, src)));

/* a written list and its load state: list undefined while loading or failed, error when index.json or the subject's
   file failed to load, retry loads what failed again */
export type WLoad<T> = { list: T | undefined; error: boolean; retry: () => void };

/* a subject's written questions: [] for a subject the bank does not have; a failed load is an error, never an empty list */
export function useWrittenSubjectLoad(topic: string): WLoad<WrittenQuestion[]> {
  const index = useIndex();
  const known = !!index.data?.written.topics.some(t => t.topic === topic);
  const query = useWrittenTopic(known ? topic : undefined);
  if (!index.data) return { list: undefined, error: index.isError, retry: () => { index.refetch(); } };
  if (!known) return { list: [], error: false, retry: () => {} };
  return { list: query.data, error: !query.data && query.isError, retry: () => { query.refetch(); } };
}

/* a subject's written questions, [] for a subject the bank does not have or that failed to load, undefined while loading */
export function useWrittenSubject(topic: string): WrittenQuestion[] | undefined {
  const { list, error } = useWrittenSubjectLoad(topic);
  return error ? [] : list;
}

/* one subtopic of a subject ('' = the questions with no subtopic), with its load state */
export function useWrittenSubLoad(topic: string, sub: string): WLoad<WrittenQuestion[]> {
  const { list: all, error, retry } = useWrittenSubjectLoad(topic);
  const list = useMemo(() => all?.filter(q => q.sub === sub), [all, sub]);
  return { list, error, retry };
}

/* one subtopic of a subject ('' = the questions with no subtopic) */
export function useWrittenSub(topic: string, sub: string): WrittenQuestion[] | undefined {
  const { list, error } = useWrittenSubLoad(topic, sub);
  return error ? [] : list;
}

/* every written question, only when asked for (the reading mode's subject counts under a source filter) */
export function useAllWrittenWhen(on: boolean) {
  return useQuery({ queryKey: ['data', 'written-all'], queryFn: fetchAllWritten, enabled: on, staleTime: Infinity, gcTime: Infinity });
}
