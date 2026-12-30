import { useRouter } from 'expo-router';
import { useMemo } from 'react';
import type { Question } from '@/data/types';
import { leftTitle, ofSource, scopeOf, shuffle } from '@/lib/exam';
import { gradable } from '@/lib/settings';
import type { Result } from '@/state/types';
import { useIdMaps, useQuestionsByIds, useSource } from './data';
import { startExam } from './startExam';
import { coverOf, useCovered } from './ticks';

/* the result page's retry: a subject exam's left questions (useCovered, cut to the question source), else this exam's
   unanswered ones of the question source */
export function useRetry(res: Result, byId: Map<string, Question>) {
  const router = useRouter();
  const maps = useIdMaps();
  const cov = useCovered();
  const src = useSource();
  const scope = useMemo(() => scopeOf(res), [res]);
  const cover = useMemo(() => (scope ? coverOf(cov, scope.topic, scope.sub) : null), [scope, cov]);
  const leftQs = useQuestionsByIds(cover ? cover.left : null, maps?.mcq ?? null);
  const skipped = useMemo(
    () => ofSource(res.answers.filter(a => a.status === 'skipped').map(a => byId.get(a.id)).filter((q): q is Question => !!q && gradable(q)), src),
    [res, byId, src],
  );

  const go = (list: Question[]) => startExam({ id: 'custom', title: leftTitle(res.exam_title), questions: shuffle(list), scope }, router);

  return { scope, cover, leftQs, skipped, go };
}
