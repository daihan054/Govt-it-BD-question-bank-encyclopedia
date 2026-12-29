import { useRouter } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import { useImageSizes } from '@/data/queries';
import { resultPct, resultTopics } from '@/lib/exam';
import { getMode, historyPath } from '@/lib/uiMode';
import type { AnswerStatus, Result } from '@/state/types';
import { useProgress, useSettings } from '@/state/store';
import { useIdMaps, useQuestionsByIds } from './data';
import type { CardQuestion } from './McqCard';
import { useProgressive } from './useProgressive';

export type ResultFilter = AnswerStatus | 'all';
export const RESULT_FILTERS: [ResultFilter, string][] = [['wrong', 'Wrong'], ['skipped', 'Skipped'], ['correct', 'Correct'], ['all', 'All']];

export function useResultByFile(file: string | undefined): Result | undefined {
  const router = useRouter();
  const hydrated = useProgress(s => s.hydrated);
  const res = useProgress(s => s.results.find(r => r.file === file));
  useEffect(() => { if (hydrated && !res) router.replace(historyPath(getMode())); }, [hydrated, res, router]);
  return res;
}

export function useResultView(res: Result) {
  const cut = +useSettings().cut;
  const sizes = useImageSizes().data;
  const maps = useIdMaps();
  const ids = useMemo(() => res.answers.map(a => a.id), [res]);
  const now = useQuestionsByIds(ids, maps?.mcq ?? null);
  const byId = useMemo(() => new Map((now ?? []).map(q => [q.id, q])), [now]);
  const [filter, setFilter] = useState<ResultFilter>(res.wrong ? 'wrong' : 'all');

  const pct = resultPct(res);
  const list = res.answers.filter(a => filter === 'all' || a.status === filter).map(a => {
    const n = byId.get(a.id);
    const q: CardQuestion = {
      id: a.id, topic: a.topic, q: a.q || n?.q || '(This question is no longer in the bank)', options: a.options || n?.options || [],
      answer: a.correct_idx, hasExpl: n?.hasExpl, exams: n?.exams,
    };
    return { a, q };
  });
  const { limit } = useProgressive(list.length, filter);
  const topics = resultTopics(res);

  return { cut, sizes, byId, filter, setFilter, pct, list, limit, topics };
}
