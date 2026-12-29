import { useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'expo-router';
import { useMemo } from 'react';
import { View } from 'react-native';
import { Markdown } from '@/components/Markdown';
import { LETTERS } from '@/components/QuestionCard';
import { Row } from '@/components/Row';
import { Skeleton } from '@/components/Skeleton';
import { Muted, Txt } from '@/components/Txt';
import { loadTopicMcq } from '@/data/loaders';
import { dataKeys, usePool, useTopicMcq } from '@/data/queries';
import type { Question } from '@/data/types';
import { startExam } from '@/features/mcq/startExam';
import { scopeOf } from '@/lib/exam';
import { gradable } from '@/lib/settings';
import { mcqAttempts, poolSubs, weakness, type WeakRow } from '@/lib/weakness';
import { useProgress } from '@/state/store';
import { Empty, Loading, Report, rowTitle, Shell } from './WeakParts';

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
  const results = useProgress(s => s.results);
  const pool = usePool();
  const router = useRouter();
  const client = useQueryClient();
  const scoped = useMemo(() => results.filter(r => !!scopeOf(r)), [results]);
  const report = useMemo(() => (pool.data ? weakness(mcqAttempts(scoped, poolSubs(pool.data))) : null), [pool.data, scoped]);
  const retake = async (r: WeakRow) => {
    const all = await client.fetchQuery({ queryKey: dataKeys.mcq(r.topic), queryFn: () => loadTopicMcq(r.topic), staleTime: Infinity });
    const byId = new Map(all.map(q => [q.id, q]));
    const questions = r.stillWrong.map(id => byId.get(id)).filter((q): q is Question => !!q && gradable(q));
    void startExam({ id: 'custom', title: `Weak: ${rowTitle('mcq', r)}`, questions, scope: { topic: r.topic, sub: r.sub } }, router);
  };
  return (
    <Shell kind="mcq">
      {!scoped.length ? <Empty kind="mcq" /> : !report ? <Loading /> : (
        <Report kind="mcq" report={report} onRetake={r => void retake(r)} listOf={r => <McqList row={r} />} />
      )}
    </Shell>
  );
}
