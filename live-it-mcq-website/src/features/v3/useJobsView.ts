import { useLocalSearchParams, useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import { useSource } from '@/features/mcq/data';
import { useJobList, type JobRow } from '@/features/mcq/jobs';
import { useWSource } from '@/features/v3/written/data';
import { byExamDate } from '@/lib/dates';

export type JobSort = 'date' | 'old' | 'added';
const SORTS: JobSort[] = ['date', 'old', 'added'];

export type JobKind = 'mcq' | 'written';
export const jobCount = (j: JobRow, kind: JobKind) => (kind === 'mcq' ? j.ids.length : j.w.length);

export const addedOn = (t: number) => {
  const d = new Date(t * 1000);
  return `${String(d.getDate()).padStart(2, '0')}.${String(d.getMonth() + 1).padStart(2, '0')}.${d.getFullYear()}`;
};

/* the job solutions list without its markup: the exams that have questions of one kind shown by its source setting
   (src), the text filter and the sort, kept in the ?find= and ?sort= URL parameters so Back from an exam page brings
   them back (newest date first by default; Oldest first keeps undated exams last too) */
export function useJobsView(kind: JobKind) {
  const every = useJobList(kind);
  const mSrc = useSource(), wSrc = useWSource();
  const src = kind === 'mcq' ? mSrc : wSrc;
  const all = useMemo(() => (every ? every.filter(j => jobCount(j, kind) > 0) : null), [every, kind]);
  const router = useRouter();
  const q = useLocalSearchParams<{ sort?: string; find?: string }>();
  const asked = q.sort;
  const sort: JobSort = SORTS.includes(asked as JobSort) ? (asked as JobSort) : 'date';
  const setSort = (s: JobSort) => router.setParams({ sort: s === 'date' ? undefined : s });
  const [find, setText] = useState(typeof q.find === 'string' ? q.find : '');
  const setFind = (s: string) => {
    setText(s);
    router.setParams({ find: s.trim() ? s : undefined });
  };
  const list = useMemo(() => {
    const words = find.toLowerCase().split(/\s+/);
    const hits = (all ?? []).filter(j => words.every(w => j.name.toLowerCase().includes(w)));
    if (sort === 'old') { const oldest = byExamDate(false); return [...hits].sort((a, b) => oldest(a.name, b.name)); }
    return sort === 'added' ? hits.map((j, i) => [j, i] as const).sort((a, b) => (b[0].added ?? 0) - (a[0].added ?? 0) || a[1] - b[1]).map(([j]) => j) : hits;
  }, [all, find, sort]);
  return { all, list, sort, setSort, find, setFind, src };
}
