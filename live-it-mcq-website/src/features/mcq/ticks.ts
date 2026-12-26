import { useMemo } from 'react';
import { examSubs, type QuestionSource } from '@/data/select';
import type { McqTopic } from '@/data/types';
import { examinedSubs, subKey } from '@/lib/exam';
import { useProgress } from '@/state/store';

export function useExamined(): Map<string, number> {
  const results = useProgress(s => s.results);
  return useMemo(() => examinedSubs(results), [results]);
}

/* app.js topicDone(topic): every subtopic that can be examined has an exam in the history */
export function topicDone(topic: McqTopic | undefined, src: QuestionSource, seen: Map<string, number>): boolean {
  if (!topic) return false;
  const subs = examSubs(topic, src);
  return subs.length > 0 && subs.every(s => seen.has(subKey(topic.topic, s)));
}
