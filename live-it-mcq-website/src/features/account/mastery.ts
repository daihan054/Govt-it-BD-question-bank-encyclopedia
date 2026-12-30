import type { DataIndex, Source, SourceIndex } from '../../data/types';
import type { QuestionSource } from '../../state/types';
import type { QHistory } from '../../lib/history';
import type { TopicMastery } from '../../lib/stats';

const shown = (src: QuestionSource): SourceIndex[] => (src === 'previous' ? [0] : src === 'practice' ? [1] : [0, 1]);

/* lib/stats topicMastery() computed from index.json + ids.json, so the whole bank never has to load.
   Topics are ranked by gradable count, ties in bank order, like app.js's Map + stable sort.
   Totals and the answers counted both follow the question-source setting. */
export function masteryFromIndex(index: DataIndex, topicOf: Map<string, { topic: string; source?: Source }>, hist: Map<string, QHistory>, src: QuestionSource): TopicMastery[] {
  const vis = shown(src);
  const rows = index.mcq.topics.map(t => {
    let total = 0, at = Infinity;
    for (const s of t.subs) for (const k of vis) {
      if (s.g[k] <= 0) continue;
      total += s.g[k];
      if (s.at[k] >= 0) at = Math.min(at, s.at[k]);
    }
    return { topic: t.topic, total, at };
  }).filter(r => r.total > 0).sort((a, b) => a.at - b.at);
  const agg = new Map<string, { attempted: number; seen: number; correct: number }>();
  for (const [id, v] of hist) {
    const q = topicOf.get(id);
    if (!q || (src !== 'both' && q.source && q.source !== src)) continue;
    const a = agg.get(q.topic) || { attempted: 0, seen: 0, correct: 0 };
    a.attempted++;
    a.seen += v.seen;
    a.correct += Math.max(0, v.seen - v.wrong);
    agg.set(q.topic, a);
  }
  return rows
    .map(({ topic, total }) => {
      const a = agg.get(topic) || { attempted: 0, seen: 0, correct: 0 };
      return { topic, total, attempted: a.attempted, seen: a.seen, acc: a.seen ? a.correct / a.seen : null };
    })
    .sort((x, y) => y.total - x.total);
}
