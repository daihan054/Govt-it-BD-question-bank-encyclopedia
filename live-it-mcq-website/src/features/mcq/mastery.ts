import { useMemo } from 'react';
import { useIndex } from '@/data/queries';
import { gradableCount, isShown } from '@/data/select';
import type { TopicMastery } from '@/lib/stats';
import { useHist, useIdMaps, useSource } from './data';

/* app.js topicMastery(), with the per-topic totals taken from index.json instead of the whole bank; both follow the question source */
export function useMastery(): TopicMastery[] | null {
  const index = useIndex().data;
  const maps = useIdMaps();
  const hist = useHist();
  const src = useSource();
  return useMemo(() => {
    if (!index || !maps) return null;
    const total = index.mcq.topics.map(t => [t.topic, gradableCount(t, src)] as const).filter(([, n]) => n > 0);
    const agg = new Map<string, { attempted: number; seen: number; correct: number }>();
    for (const [id, v] of hist) {
      const q = maps.mcq.get(id);
      if (!q || !isShown(q.source, src)) continue;
      const a = agg.get(q.topic) || { attempted: 0, seen: 0, correct: 0 };
      a.attempted++;
      a.seen += v.seen;
      a.correct += Math.max(0, v.seen - v.wrong);
      agg.set(q.topic, a);
    }
    return total
      .map(([t, tot]) => {
        const a = agg.get(t) || { attempted: 0, seen: 0, correct: 0 };
        return { topic: t, total: tot, attempted: a.attempted, seen: a.seen, acc: a.seen ? a.correct / a.seen : null };
      })
      .sort((x, y) => y.total - x.total);
  }, [index, maps, hist, src]);
}
