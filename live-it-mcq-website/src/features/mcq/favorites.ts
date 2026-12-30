import { useQuery } from '@tanstack/react-query';
import { useMemo } from 'react';
import { fetchWrittenTopics } from '@/data/queries';
import { useProgress } from '@/state/store';
import { useWSource, wShown } from '@/features/v3/written/data';
import { useIdMaps, useSource, visibleIn } from './data';

/* app.js favorites(): bookmarked MCQs and written questions of the question-source settings; the written ones need
   their topics loaded (ids.json has no written source) unless the written setting is both */
export function useFavoriteIds() {
  const maps = useIdMaps();
  const src = useSource();
  const wsrc = useWSource();
  const bookmarks = useProgress(s => s.bookmarks);
  const wTopics = useMemo(() => {
    if (!maps || wsrc === 'both') return [];
    return [...new Set(bookmarks.map(id => maps.written.get(id)).filter((t): t is string => !!t))].sort();
  }, [maps, wsrc, bookmarks]);
  const wq = useQuery({
    queryKey: ['mcq-feature', 'written', ...wTopics],
    queryFn: () => fetchWrittenTopics(wTopics),
    enabled: wTopics.length > 0,
    staleTime: Infinity,
    gcTime: Infinity,
  });
  return useMemo(() => {
    if (!maps) return null;
    if (wTopics.length && !wq.data && !wq.isError) return null;
    const wOk = wTopics.length ? new Set((wq.data ?? []).filter(q => wShown(q, wsrc)).map(q => q.id)) : null;
    const vis = visibleIn(maps.mcq, src);
    return {
      mcq: bookmarks.filter(id => vis(maps.mcq.get(id))),
      written: bookmarks.filter(id => maps.written.has(id) && (!wOk || wOk.has(id))),
    };
  }, [maps, src, wsrc, bookmarks, wTopics, wq.data, wq.isError]);
}
