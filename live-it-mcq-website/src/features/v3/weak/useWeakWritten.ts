import { useMemo } from 'react';
import { useStartScoped } from '@/features/written/cover';
import { useWrittenIds, useWrittenOfTopics } from '@/features/written/data';
import { W_SCOPE } from '@/lib/wcover';
import { weakness, writtenAttempts, writtenTopicsOf, type WeakRow } from '@/lib/weakness';
import { useProgress } from '@/state/store';

export function useWeakWritten() {
  const grades = useProgress(s => s.written);
  const topicOf = useWrittenIds();
  const start = useStartScoped();
  const scoped = useMemo(() => grades.filter(g => !!g.exam && g.exam.startsWith(W_SCOPE)), [grades]);
  const topics = useMemo(() => (topicOf && scoped.length ? writtenTopicsOf(scoped, topicOf) : undefined), [topicOf, scoped]);
  const data = useWrittenOfTopics(topics);
  const list = data.data ?? (data.isError ? [] : undefined);
  const byId = useMemo(() => new Map((list ?? []).map(q => [q.id, q])), [list]);
  const report = useMemo(() => {
    if (!list) return null;
    return weakness(writtenAttempts(scoped, new Map(list.map(q => [q.id, { topic: q.topic, sub: q.sub }]))));
  }, [list, scoped]);
  const retake = (r: WeakRow) => start({ topic: r.topic, sub: r.sub }, r.stillWrong, list ?? [], true);
  return { scoped, report, byId, retake };
}
