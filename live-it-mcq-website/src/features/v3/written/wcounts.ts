import type { Count } from '@/data/select';
import type { DataIndex } from '@/data/types';

/* writtenTopicCounts() over the shown questions only (id -> subject pairs): [subject, count], subjects without any left
   out, most first, ties in bank order */
export function writtenTopicCountsOf(index: DataIndex, pairs: Iterable<readonly [string, string]>): Count[] {
  const n = new Map<string, number>();
  for (const [, t] of pairs) n.set(t, (n.get(t) || 0) + 1);
  return index.written.topics.map((t, at) => ({ key: t.topic, n: n.get(t.topic) || 0, at }))
    .filter(r => r.n > 0).sort((a, b) => b.n - a.n || a.at - b.at).map(({ key, n: c }) => ({ key, n: c }));
}
