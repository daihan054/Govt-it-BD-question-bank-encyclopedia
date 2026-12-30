import { useMemo } from 'react';
import { useStartScoped } from '@/features/written/cover';
import { shownWritten, useWSource, wSourceOf } from '@/features/v3/written/data';
import { useWrittenIds, useWrittenOfTopics } from '@/features/written/data';
import { W_SCOPE } from '@/lib/wcover';
import { shownAttempts, weakness, writtenAttempts, writtenTopicsOf, type WeakRow } from '@/lib/weakness';
import { useProgress } from '@/state/store';

export function useWeakWritten() {
  const grades = useProgress(s => s.written);
  const topicOf = useWrittenIds();
  const src = useWSource();
  const start = useStartScoped();
  const scoped = useMemo(() => grades.filter(g => !!g.exam && g.exam.startsWith(W_SCOPE)), [grades]);
  const topics = useMemo(() => (topicOf && scoped.length ? writtenTopicsOf(scoped, topicOf) : undefined), [topicOf, scoped]);
  const data = useWrittenOfTopics(topics);
  const list = data.data ?? (data.isError ? [] : undefined);
  const byId = useMemo(() => new Map((list ?? []).map(q => [q.id, q])), [list]);
  const report = useMemo(() => {
    if (!list) return null;
    const all = writtenAttempts(scoped, new Map(list.map(q => [q.id, { topic: q.topic, sub: q.sub }])));
    return weakness(shownAttempts(all, id => { const q = byId.get(id); return q && wSourceOf(q); }, src));
  }, [list, byId, src, scoped]);
  const retake = (r: WeakRow) => start({ topic: r.topic, sub: r.sub }, r.stillWrong, shownWritten(list, src) ?? [], true);
  return { scoped, report, byId, retake, src };
}
