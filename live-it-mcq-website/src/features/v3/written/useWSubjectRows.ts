import { useMemo } from 'react';
import { useIndex } from '@/data/queries';
import { writtenTopicCounts, type Count } from '@/data/select';
import { GENERAL } from '@/lib/bn';
import { EMPTY, type Tally } from '@/lib/tree';
import { tickOf, type Tick, type TreeTick } from '@/lib/wcover';
import { useWCareTree, useWReadTree, useWShownPairs } from './sectionTicks';
import { writtenTopicCountsOf } from './wcounts';

export type WKind = 'care' | 'read';

/* one subject tile: its question count n, the got-right (care) or memorized (read) tally and its ✓ / % tick */
export type WSubjectRow = { key: string; n: number; tally: Tally; tick: Tick };

/* the subject rows of /written/care and /written/read: the subjects with questions the written question-source setting
   shows, each counting only those, most first, split into IT subjects and General, each with its tick, and the
   "X / Y subjects complete" tree tick. rows stays null while loading. */
export function useWSubjectRows(kind: WKind) {
  const index = useIndex().data;
  const pairs = useWShownPairs();
  const care = useWCareTree();
  const read = useWReadTree();
  const counts = useMemo((): Count[] | null => {
    if (!index || !pairs) return null;
    return pairs instanceof Map ? writtenTopicCounts(index) : writtenTopicCountsOf(index, pairs);
  }, [index, pairs]);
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
