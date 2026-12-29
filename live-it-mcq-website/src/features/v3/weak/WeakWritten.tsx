import type { Href } from 'expo-router';
import { useMemo } from 'react';
import { View } from 'react-native';
import { TextLink } from '@/components/Button';
import { Markdown } from '@/components/Markdown';
import { Row } from '@/components/Row';
import { Muted, Txt } from '@/components/Txt';
import type { WrittenQuestion } from '@/data/types';
import { useStartScoped } from '@/features/written/cover';
import { useWrittenIds, useWrittenOfTopics } from '@/features/written/data';
import { v3WRead } from '@/lib/v3paths';
import { W_SCOPE } from '@/lib/wcover';
import { weakness, writtenAttempts, writtenTopicsOf, type WeakRow } from '@/lib/weakness';
import { useProgress } from '@/state/store';
import { Empty, Loading, Report, Shell } from './WeakParts';

/* /v3/weak/written: the subtopics most often graded Partly or Didn't know in Subject Care written exams */

function WrittenListOf({ row, byId }: { row: WeakRow; byId: Map<string, WrittenQuestion> }) {
  const qs = row.stillWrong.map(id => byId.get(id)).filter((q): q is WrittenQuestion => !!q);
  if (!qs.length) return <Muted>These questions are no longer in the bank.</Muted>;
  return (
    <View className="gap-2.5">
      {qs.map((q, i) => (
        <View key={q.id} testID="weak-q" className="rounded-[10px] border border-line p-3">
          <Row gap="gap-1.5" className="items-start">
            <Txt b>{`${i + 1}.`}</Txt>
            <View className="min-w-0 flex-1"><Markdown text={q.q} /></View>
          </Row>
          <View className="mt-1.5"><TextLink href={v3WRead(q.topic, q.sub) as Href}>Read the answer</TextLink></View>
        </View>
      ))}
    </View>
  );
}

export function WeakWritten() {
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
  return (
    <Shell kind="written">
      {!scoped.length ? <Empty kind="written" /> : !report ? <Loading /> : (
        <Report kind="written" report={report} onRetake={retake} listOf={r => <WrittenListOf row={r} byId={byId} />} />
      )}
    </Shell>
  );
}
