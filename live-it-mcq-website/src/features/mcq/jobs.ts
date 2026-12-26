import { useMemo } from 'react';
import { useJobs } from '@/data/queries';
import { examDateKey } from '@/lib/exam';
import { useIdMaps, useSource, visibleIn } from './data';

/* app.js examList(): every exam name with its visible MCQs, newest first */
export function useJobList() {
  const jobs = useJobs().data;
  const maps = useIdMaps();
  const src = useSource();
  return useMemo(() => {
    if (!jobs || !maps) return null;
    const vis = visibleIn(maps.mcq, src);
    return jobs
      .map(j => ({ name: j.name, ids: j.ids.filter(id => vis(maps.mcq.get(id))) }))
      .filter(j => j.ids.length)
      .sort((a, b) => examDateKey(b.name).localeCompare(examDateKey(a.name)) || a.name.localeCompare(b.name));
  }, [jobs, maps, src]);
}
