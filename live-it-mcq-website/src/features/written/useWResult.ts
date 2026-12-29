import { useRouter } from 'expo-router';
import { useEffect } from 'react';
import { getMode } from '@/lib/uiMode';
import { writtenResultTopics } from '@/lib/written';
import { useProgress, useSettings } from '@/state/store';
import type { Grade, WrittenResult } from '@/state/types';

export interface WResultView {
  res: WrittenResult;
  cut: number;
  pct: number;
  count: (g: Grade) => number;
  topics: [string, { got: number; max: number }][];
}

export function useWResult(file: string): WResultView | null {
  const router = useRouter();
  const res = useProgress(s => s.writtenResults.find(r => r.file === file));
  const hydrated = useProgress(s => s.hydrated);
  const cut = +useSettings().cut;
  useEffect(() => { if (hydrated && !res) router.replace(getMode() === 'v4' ? '/v4/written' : '/written'); }, [hydrated, res, router]);
  if (!res) return null;
  const pct = res.max_score ? Math.round(res.score / res.max_score * 100) : 0;
  const count = (g: Grade) => res.answers.filter(a => a.grade === g).length;
  return { res, cut, pct, count, topics: writtenResultTopics(res) };
}
