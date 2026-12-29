import { useQuery } from '@tanstack/react-query';
import { useMemo } from 'react';
import { loadIds } from '@/data/loaders';
import { dataKeys, useIndex } from '@/data/queries';
import type { Tally } from '@/lib/tree';
import { useMemorized } from '@/state/store';
import { useSource } from '@/features/mcq/data';
import { careSection, useCovered, type CareSection } from '@/features/mcq/ticks';
import { parentTick, subjectTallies, type Tick } from './readTicks';

/* The MCQ section ticks for the hub tiles (and the home page): Subject Care and Reading mode, each a green ✓ when the
   whole tree under it is done, or a % badge while started. */

const NONE: Tick = { done: false, progress: null };

/* Subject Care: the share badge is the share of every subject's exam questions last answered correctly */
export function useCareSection(): CareSection | null {
  const index = useIndex().data;
  const src = useSource();
  const cov = useCovered();
  return useMemo(() => careSection(index, src, cov), [index, src, cov]);
}

/* Reading mode, per subject: memorized / shown MCQs, from ids.json. ids.json is only fetched once something is marked:
   with no marks nothing is ticked. null while it loads. */
export function useReadTallies(): Map<string, Tally> | null {
  const memo = useMemorized();
  const src = useSource();
  const ids = useQuery({ queryKey: dataKeys.ids, queryFn: loadIds, enabled: memo.size > 0, staleTime: Infinity, gcTime: Infinity }).data;
  return useMemo(() => (memo.size && ids ? subjectTallies(ids, src, memo) : memo.size ? null : new Map()), [ids, src, memo]);
}

export function useReadSection(): Tick {
  const t = useReadTallies();
  return useMemo(() => (t ? parentTick(t.values()) : NONE), [t]);
}

export function useMcqSectionTicks(): { care: Tick; read: Tick } {
  const c = useCareSection();
  const read = useReadSection();
  return { care: c ? { done: c.done, progress: c.progress } : NONE, read };
}
