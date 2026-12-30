import { useMemo } from 'react';
import { useIndex } from '@/data/queries';
import { useSource } from '@/features/mcq/data';
import { shownWritten, useAllWrittenWhen, useWSource } from '@/features/v3/written/data';
import { mcqCounts, writtenCounts, writtenTally, type Counts } from './routine';

/* the course's and routine's subtopic counts under the MCQ and written source settings; null while loading */
export function useCounts(): { mc: Counts; wc: Counts } | null {
  const index = useIndex().data;
  const src = useSource();
  const wsrc = useWSource();
  const all = useAllWrittenWhen(wsrc !== 'both');
  return useMemo(() => {
    if (!index) return null;
    const mc = mcqCounts(index, src);
    if (wsrc === 'both') return { mc, wc: writtenCounts(index) };
    if (!all.data && !all.isError) return null;
    return { mc, wc: writtenCounts(index, writtenTally(shownWritten(all.data ?? [], wsrc) ?? [])) };
  }, [index, src, wsrc, all.data, all.isError]);
}
