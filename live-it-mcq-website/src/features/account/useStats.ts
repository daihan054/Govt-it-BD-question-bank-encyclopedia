import { useMemo } from 'react';
import { useIds, useIndex } from '@/data/queries';
import { isShown, mcqIdMap } from '@/data/select';
import { useAllWrittenWhen, useWSource, wShown } from '@/features/v3/written/data';
import { dueToday, progress } from '@/lib/history';
import { awards, compassStats, profileStats } from '@/lib/stats';
import { useProgress, useSettings } from '@/state/store';
import type { Progress } from '@/state/types';
import { masteryFromIndex } from './mastery';

function useStoredProgress(): Progress {
  const results = useProgress(s => s.results);
  const practice = useProgress(s => s.practice);
  const written = useProgress(s => s.written);
  const writtenResults = useProgress(s => s.writtenResults);
  const bookmarks = useProgress(s => s.bookmarks);
  const settings = useProgress(s => s.settings);
  return useMemo(() => ({ results, practice, written, writtenResults, bookmarks, settings, drafts: {}, course: {} }),
    [results, practice, written, writtenResults, bookmarks, settings]);
}

function useMastery() {
  const index = useIndex().data;
  const ids = useIds().data;
  const hydrated = useProgress(s => s.hydrated);
  const p = useStoredProgress();
  const src = useSettings().questionSource;
  const byId = useMemo(() => (ids ? mcqIdMap(ids) : null), [ids]);
  const shownById = useMemo(() => (byId && src !== 'both' ? new Map([...byId].filter(([, q]) => isShown(q.source, src))) : byId), [byId, src]);
  const hist = useMemo(() => progress(p.results, p.practice), [p.results, p.practice]);
  const mastery = useMemo(() => (index && byId ? masteryFromIndex(index, byId, hist, src) : null), [index, byId, hist, src]);
  return useMemo(() => ({ ready: hydrated && !!mastery && !!byId, p, hist, byId, shownById, mastery, src, index }),
    [hydrated, p, hist, byId, shownById, mastery, src, index]);
}

/* index.json or ids.json could not load, so the stats never come: the page shows an error with a retry */
export function useStatsFailed(): { failed: boolean; retry: () => void } {
  const index = useIndex();
  const ids = useIds();
  const failed = (!index.data && index.isError) || (!ids.data && ids.isError);
  const retry = () => {
    if (index.isError) void index.refetch();
    if (ids.isError) void ids.refetch();
  };
  return { failed, retry };
}

/* the written ids the written source setting shows; null when it shows all. Loads every written file only then. */
function useWrittenShown(): { ready: boolean; shown: Set<string> | null } {
  const wsrc = useWSource();
  const all = useAllWrittenWhen(wsrc !== 'both');
  return useMemo(() => {
    if (wsrc === 'both') return { ready: true, shown: null };
    if (!all.data) return { ready: all.isError, shown: new Set<string>() };
    return { ready: true, shown: new Set(all.data.filter(q => wShown(q, wsrc)).map(q => q.id)) };
  }, [wsrc, all.data, all.isError]);
}

/* accuracy, bank cover, topics mastered and favourites count only the shown sources; exams, answered, streaks, best score and written graded are records */
export function useProfileStats() {
  const m = useMastery();
  const w = useWrittenShown();
  return useMemo(() => {
    if (!m.ready || !w.ready) return null;
    const st = profileStats(m.p, m.mastery!, m.hist, m.shownById!);
    if (m.src === 'both' && !w.shown) return st;
    const shown = (id: string) => (m.byId!.has(id) ? m.shownById!.has(id) : !w.shown || w.shown.has(id));
    return { ...st, bookmarks: m.p.bookmarks.filter(shown).length };
  }, [m, w]);
}

export function useAwards() {
  const m = useMastery();
  return useMemo(() => (m.ready ? awards(m.p, m.mastery!) : null), [m]);
}

export function useCompass() {
  const m = useMastery();
  return useMemo(() => {
    if (!m.ready) return null;
    const due = dueToday(m.hist, m.byId!, q => !!q && isShown(q.source, m.src)).length;
    return { ...compassStats(m.mastery!, due), names: new Map(m.index!.mcq.topics.map(t => [t.topic, t.name])) };
  }, [m]);
}
