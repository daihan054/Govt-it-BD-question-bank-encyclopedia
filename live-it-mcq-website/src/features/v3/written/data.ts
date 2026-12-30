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

/* a subject's written questions, [] for a subject the bank does not have, undefined while loading */
export function useWrittenSubject(topic: string): WrittenQuestion[] | undefined {
  const index = useIndex().data;
  const known = !!index?.written.topics.some(t => t.topic === topic);
  const query = useWrittenTopic(known ? topic : undefined);
  if (!index) return undefined;
  if (!known) return [];
  return query.data ?? (query.isError ? [] : undefined);
}

/* one subtopic of a subject ('' = the questions with no subtopic) */
export function useWrittenSub(topic: string, sub: string): WrittenQuestion[] | undefined {
  const all = useWrittenSubject(topic);
  return useMemo(() => all?.filter(q => q.sub === sub), [all, sub]);
}

/* every written question, only when asked for (the reading mode's subject counts under a source filter) */
export function useAllWrittenWhen(on: boolean) {
  return useQuery({ queryKey: ['data', 'written-all'], queryFn: fetchAllWritten, enabled: on, staleTime: Infinity, gcTime: Infinity });
}
