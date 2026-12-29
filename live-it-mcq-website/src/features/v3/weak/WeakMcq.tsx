import { useMemo } from 'react';
import { View } from 'react-native';
import { Markdown } from '@/components/Markdown';
import { LETTERS } from '@/components/QuestionCard';
import { Row } from '@/components/Row';
import { Skeleton } from '@/components/Skeleton';
import { Muted, Txt } from '@/components/Txt';
import { useTopicMcq } from '@/data/queries';
import type { Question } from '@/data/types';
import type { WeakRow } from '@/lib/weakness';
import { Empty, Loading, Report, Shell } from './WeakParts';
import { useWeakMcq } from './useWeakMcq';

/* /v3/weak/mcq: the subtopics most often answered wrong in Subject Care MCQ exams */

function McqList({ row }: { row: WeakRow }) {
  const data = useTopicMcq(row.topic);
  const qs = useMemo(() => {
    const byId = new Map((data.data ?? []).map(q => [q.id, q]));
    return row.stillWrong.map(id => byId.get(id)).filter((q): q is Question => !!q);
  }, [data.data, row.stillWrong]);
  if (data.isPending) return <Skeleton />;
  if (!qs.length) return <Muted>These questions are no longer in the bank.</Muted>;
  return (
    <View className="gap-2.5">
      {qs.map((q, i) => {
        const has = q.answer !== null && !!q.options[q.answer];
        return (
          <View key={q.id} testID="weak-q" className="rounded-[10px] border border-line p-3">
            <Row gap="gap-1.5" className="items-start">
              <Txt b>{`${i + 1}.`}</Txt>
              <View className="min-w-0 flex-1"><Markdown text={q.q} /></View>
            </Row>
            <Row gap="gap-1.5" className="mt-1.5 items-start">
              <Txt b tone="text-ok">{has ? `Answer: ${LETTERS[q.answer as number]})` : 'Answer:'}</Txt>
              <View className="min-w-0 flex-1" testID="weak-answer"><Markdown text={has ? q.options[q.answer as number] : q.answerText || '—'} variant="opt" /></View>
            </Row>
          </View>
        );
      })}
    </View>
  );
}

export function WeakMcq() {
  const { scoped, report, retake } = useWeakMcq();
  return (
    <Shell kind="mcq">
      {!scoped.length ? <Empty kind="mcq" /> : !report ? <Loading /> : (
        <Report kind="mcq" report={report} onRetake={r => void retake(r)} listOf={r => <McqList row={r} />} />
      )}
    </Shell>
  );
}
