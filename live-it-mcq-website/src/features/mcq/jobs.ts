import { useMemo } from 'react';
import { useJobs } from '@/data/queries';
import { examDateKey } from '@/lib/exam';
import { useAllWrittenWhen, useWSource, wShown } from '@/features/v3/written/data';
import { useIdMaps, useSource, visibleIn } from './data';

export type JobRow = { name: string; ids: string[]; w: string[]; aka?: string[]; added?: number };

/* app.js examList(): every exam name with the MCQs and written questions its source settings show, newest first;
   `only` skips the other kind (a written source other than 'both' loads every written question to read its source) */
export function useJobList(only?: 'mcq' | 'written'): JobRow[] | null {
  const jobs = useJobs().data;
  const maps = useIdMaps();
  const src = useSource();
  const wsrc = useWSource();
  const wantW = only !== 'mcq';
  const cut = wantW && wsrc !== 'both';
  const wAll = useAllWrittenWhen(cut).data;
  const wOk = useMemo(() => {
    if (!cut) return maps ? (id: string) => maps.written.has(id) : null;
    if (!wAll) return null;
    const s = new Set(wAll.filter(q => wShown(q, wsrc)).map(q => q.id));
    return (id: string) => s.has(id);
  }, [cut, maps, wAll, wsrc]);
  return useMemo(() => {
    if (!jobs || !maps || !wOk) return null;
    const vis = visibleIn(maps.mcq, src);
    return jobs
      .map(j => ({
        name: j.name, aka: j.aka, added: j.added,
        ids: only === 'written' ? [] : j.ids.filter(id => vis(maps.mcq.get(id))),
        w: wantW ? (j.w ?? []).filter(wOk) : [],
      }))
      .filter(j => j.ids.length || j.w.length)
      .sort((a, b) => examDateKey(b.name).localeCompare(examDateKey(a.name)) || a.name.localeCompare(b.name));
  }, [jobs, maps, src, only, wantW, wOk]);
}
