import { useMemo } from 'react';
import { ymd } from '@/lib/dates';
import { weakTopics } from '@/lib/history';
import { getMode, resultPath, wresultPath } from '@/lib/uiMode';
import { ask } from '@/state/dialog';
import { useProgress } from '@/state/store';
import { useHist, useIdMaps, useSource, visibleIn } from './data';

export type HistRow = { file: string; exam_title: string; submitted_at: string; score: number; max_score: number };
export const newestFirst = <R extends HistRow>(list: R[]) => list.slice().sort((a, b) => (a.submitted_at < b.submitted_at ? 1 : -1));

export function useHistory() {
  const results = useProgress(s => s.results);
  const writtenResults = useProgress(s => s.writtenResults);
  const deleteResults = useProgress(s => s.deleteResults);
  const hist = useHist();
  const maps = useIdMaps();
  const src = useSource();
  /* the weak topics from the answers to questions of the question-source setting; the lists stay records */
  const weak = useMemo(() => {
    if (!maps) return [];
    const vis = visibleIn(maps.mcq, src);
    return weakTopics(new Map([...hist].filter(([id]) => vis(maps.mcq.get(id)))), maps.mcq);
  }, [hist, maps, src]);

  const href = (r: HistRow, written: boolean) => (written ? wresultPath : resultPath)(getMode(), r.file);

  const del = async (r: HistRow, written: boolean): Promise<boolean> => {
    const date = ymd(new Date(r.submitted_at));
    const yes = await ask({ title: 'Delete this exam?', message: `"${r.exam_title}" (${date}) will be removed from Exam History, and its points from your rating. This can't be undone.`, ok: 'Delete', danger: true });
    if (!yes) return false;
    deleteResults(written ? [] : [r.file], written ? [r.file] : []).catch(() => {});
    return true;
  };

  return { mcq: newestFirst(results) as HistRow[], written: newestFirst(writtenResults || []) as HistRow[], weak, del, href };
}
