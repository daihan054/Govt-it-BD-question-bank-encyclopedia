import { useMemo } from 'react';
import { ymd } from '@/lib/dates';
import { pending } from '@/lib/history';
import { useHist, useIdMaps, useSource, visibleIn } from './data';

/* app.js wrongScreen(): ids of pending() and of dueToday() */
export function useWrongIds() {
  const maps = useIdMaps();
  const hist = useHist();
  const src = useSource();
  return useMemo(() => {
    if (!maps) return null;
    const rows = pending(hist, maps.mcq, visibleIn(maps.mcq, src)), today = ymd();
    return { all: rows.map(([id]) => id), due: rows.filter(([, h]) => (h.due as string) <= today).map(([id]) => id) };
  }, [maps, hist, src]);
}
