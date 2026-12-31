import { useLocalSearchParams, useRouter } from 'expo-router';
import { useMemo } from 'react';
import type { JobRow } from '@/features/mcq/jobs';
import { filterJobs, JOB_CATS, NO_YEAR, type JobCat } from '@/lib/jobGroups';

/* the category and year filters of the job lists, kept in ?cat= and ?year= so Back from an exam, a reload and a shared
   link keep them; an unknown value counts as "all" */
export function useJobFilters(rows: JobRow[]) {
  const router = useRouter();
  const q = useLocalSearchParams<{ cat?: string; year?: string }>();
  const cat: JobCat | '' = JOB_CATS.includes(q.cat as JobCat) ? (q.cat as JobCat) : '';
  const year = typeof q.year === 'string' && (/^\d{4}$/.test(q.year) || q.year === NO_YEAR) ? q.year : '';
  const view = useMemo(() => filterJobs(rows, cat, year), [rows, cat, year]);
  return {
    ...view, cat, year,
    setCat: (c: JobCat | '') => router.setParams({ cat: c || undefined }),
    setYear: (y: string) => router.setParams({ year: y || undefined }),
    clear: () => router.setParams({ cat: undefined, year: undefined }),
  };
}
