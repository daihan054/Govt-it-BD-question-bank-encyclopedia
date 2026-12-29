import { useMemo } from 'react';
import { useIndex } from '@/data/queries';
import { writtenTopicCounts, type Count } from '@/data/select';
import { GENERAL } from '@/lib/bn';
import { wSource } from '@/lib/settings';
import { EMPTY, type Tally } from '@/lib/tree';
import { tickOf, type Tick, type TreeTick } from '@/lib/wcover';
import { useSettings } from '@/state/store';
import { useAllWrittenWhen, wShown } from './data';
import { useWCareTree, useWReadTree } from './sectionTicks';

export type WKind = 'care' | 'read';

/* one subject tile: its question count n, the got-right (care) or memorized (read) tally and its ✓ / % tick */
export type WSubjectRow = { key: string; n: number; tally: Tally; tick: Tick };

/* the subject rows of /written/care and /written/read: counts by subject (on reading mode only the questions the
   question-source setting shows), split into IT subjects and General, each with its tick, and the "X / Y subjects
   complete" tree tick. rows stays null while loading. */
export function useWSubjectRows(kind: WKind) {
  const index = useIndex().data;
  const src = wSource(useSettings());
  const filtered = kind === 'read' && src !== 'both';
  const all = useAllWrittenWhen(filtered).data;
  const care = useWCareTree();
  const read = useWReadTree(kind === 'read');
  const counts = useMemo((): Count[] | null => {
    if (!index) return null;
    const base = writtenTopicCounts(index);
    if (!filtered) return base;
    if (!all) return null;
    const n = new Map<string, number>();
    all.forEach(q => { if (wShown(q, src)) n.set(q.topic, (n.get(q.topic) || 0) + 1); });
    return base.map(c => ({ ...c, n: n.get(c.key) || 0 })).filter(c => c.n > 0);
  }, [index, filtered, all, src]);
  const tree: TreeTick | undefined = kind === 'care' ? care?.tick : read?.tick;
  const rowOf = ({ key, n }: Count): WSubjectRow => {
    const ok = kind === 'care' ? care?.ok.get(key) : read?.topics.get(key);
    const tally = ok ?? { ...EMPTY, total: n };
    const tick = tickOf(tally, kind === 'care' ? !!care?.graded.get(key)?.done : tally.done > 0);
    return { key, n, tally, tick };
  };
  const rows = counts ? {
    it: counts.filter(c => !GENERAL.includes(c.key)).map(rowOf),
    general: counts.filter(c => GENERAL.includes(c.key)).map(rowOf),
  } : null;
  return { rows, tree };
}
