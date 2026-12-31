import { useLocalSearchParams, useRouter } from 'expo-router';
import { useMemo } from 'react';
import type { JobRow } from '@/features/mcq/jobs';
import { filterJobs, JOB_CATS, NO_YEAR, type JobCat, type JobPick } from '@/lib/jobGroups';

/* the category, year and exam-taker filters of the job lists, kept in ?cat=, ?year= and ?by= so Back from an exam, a reload
   and a shared link keep them; an unknown value counts as "all". `known` holds every taker of the list. */
export function useJobFilters(rows: JobRow[], known: ReadonlySet<string>) {
  const router = useRouter();
  const q = useLocalSearchParams<{ cat?: string; year?: string; by?: string }>();
  const cat: JobCat | '' = JOB_CATS.includes(q.cat as JobCat) ? (q.cat as JobCat) : '';
  const year = typeof q.year === 'string' && (/^\d{4}$/.test(q.year) || q.year === NO_YEAR) ? q.year : '';
  const taker = typeof q.by === 'string' && known.has(q.by) ? q.by : '';
  const view = useMemo(() => filterJobs(rows, { cat, year, taker }), [rows, cat, year, taker]);
  return {
    ...view, cat, year, taker,
    set: (p: Partial<JobPick>) => router.setParams({
      ...('cat' in p ? { cat: p.cat || undefined } : {}), ...('year' in p ? { year: p.year || undefined } : {}), ...('taker' in p ? { by: p.taker || undefined } : {}),
    }),
    clear: () => router.setParams({ cat: undefined, year: undefined, by: undefined }),
  };
}
