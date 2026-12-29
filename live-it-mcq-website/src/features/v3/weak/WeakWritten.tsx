import type { Href } from 'expo-router';
import { View } from 'react-native';
import { TextLink } from '@/components/Button';
import { Markdown } from '@/components/Markdown';
import { Row } from '@/components/Row';
import { Muted, Txt } from '@/components/Txt';
import type { WrittenQuestion } from '@/data/types';
import { v3WRead } from '@/lib/v3paths';
import type { WeakRow } from '@/lib/weakness';
import { Empty, Loading, Report, Shell } from './WeakParts';
import { useWeakWritten } from './useWeakWritten';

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
  const { scoped, report, byId, retake } = useWeakWritten();
  return (
    <Shell kind="written">
      {!scoped.length ? <Empty kind="written" /> : !report ? <Loading /> : (
        <Report kind="written" report={report} onRetake={retake} listOf={r => <WrittenListOf row={r} byId={byId} />} />
      )}
    </Shell>
  );
}
