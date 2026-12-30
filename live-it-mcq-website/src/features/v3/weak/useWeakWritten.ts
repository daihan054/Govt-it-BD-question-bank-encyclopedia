import { useMemo } from 'react';
import { useIds } from '@/data/queries';
import { useStartScoped } from '@/features/written/cover';
import { shownWritten, useWSource, wSourceOf } from '@/features/v3/written/data';
import { useWrittenIds, useWrittenOfTopics } from '@/features/written/data';
import { W_SCOPE } from '@/lib/wcover';
import { shownAttempts, weakness, writtenAttempts, writtenTopicsOf, type WeakRow } from '@/lib/weakness';
import { useProgress } from '@/state/store';

export function useWeakWritten() {
  const grades = useProgress(s => s.written);
  const topicOf = useWrittenIds();
  const ids = useIds();
  const src = useWSource();
  const start = useStartScoped();
  const scoped = useMemo(() => grades.filter(g => !!g.exam && g.exam.startsWith(W_SCOPE)), [grades]);
  /* only subjects the bank still has a written file for: a removed subject's file is gone (404), not a failed load */
  const topics = useMemo(() => {
    if (!topicOf || !scoped.length) return undefined;
    const known = new Set(topicOf.values());
    return writtenTopicsOf(scoped, topicOf).filter(t => known.has(t));
  }, [topicOf, scoped]);
  const data = useWrittenOfTopics(topics);
  const list = data.data;
  const byId = useMemo(() => new Map((list ?? []).map(q => [q.id, q])), [list]);
  const report = useMemo(() => {
    if (!list) return null;
    const all = writtenAttempts(scoped, new Map(list.map(q => [q.id, { topic: q.topic, sub: q.sub }])));
    return weakness(shownAttempts(all, id => { const q = byId.get(id); return q && wSourceOf(q); }, src));
  }, [list, byId, src, scoped]);
  const retake = (r: WeakRow) => start({ topic: r.topic, sub: r.sub }, r.stillWrong, shownWritten(list, src) ?? [], true);
  /* ids.json or the written files could not load: the report would never come (an empty list would show wrong rows) */
  const failed = !report && ((!ids.data && ids.isError) || (!data.data && data.isError));
  const retry = () => {
    if (ids.isError) void ids.refetch();
    if (data.isError) void data.refetch();
  };
  return { scoped, report, byId, retake, src, failed, retry };
}
