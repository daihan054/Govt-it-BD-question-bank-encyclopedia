import { useMemo } from 'react';
import { useIds, useIndex } from '@/data/queries';
import { isShown, mcqIdMap } from '@/data/select';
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
  const hist = useMemo(() => progress(p.results, p.practice), [p.results, p.practice]);
  const mastery = useMemo(() => (index && byId ? masteryFromIndex(index, byId, hist, src) : null), [index, byId, hist, src]);
  return useMemo(() => ({ ready: hydrated && !!mastery && !!byId, p, hist, byId, mastery, src, index }),
    [hydrated, p, hist, byId, mastery, src, index]);
}

export function useProfileStats() {
  const m = useMastery();
  return useMemo(() => (m.ready ? profileStats(m.p, m.mastery!, m.hist, m.byId!) : null), [m]);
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
