import { useMemo } from 'react';
import { useProgress } from '@/state/store';
import { useIdMaps, useSource, visibleIn } from './data';

/* app.js favorites(): bookmarked MCQs that are shown, and bookmarked written questions */
export function useFavoriteIds() {
  const maps = useIdMaps();
  const src = useSource();
  const bookmarks = useProgress(s => s.bookmarks);
  return useMemo(() => {
    if (!maps) return null;
    const vis = visibleIn(maps.mcq, src);
    return { mcq: bookmarks.filter(id => vis(maps.mcq.get(id))), written: bookmarks.filter(id => maps.written.has(id)) };
  }, [maps, src, bookmarks]);
}
