import { useMemo } from 'react';
import { useTopicMcq } from '@/data/queries';
import { isShown } from '@/data/select';
import { scopeTitle } from '@/lib/exam';
import { useSource } from '@/features/mcq/data';
import { PracticeView } from '@/features/mcq/PracticeView';
import { coverOf, useCovered } from '@/features/mcq/ticks';
import { useCountExam } from './CountExam';

/* /v3/mcq/care/<topic>/<sub>: the classic subtopic page; its exam button asks how many questions first */
export function CareSub({ topic, sub }: { topic: string; sub: string }) {
  const src = useSource();
  const query = useTopicMcq(topic);
  const list = useMemo(() => {
    const data = query.data ?? (query.isError ? [] : undefined);
    return data?.filter(q => isShown(q.source, src) && (!sub || q.sub === sub));
  }, [query.data, query.isError, src, sub]);
  const scope = useMemo(() => ({ topic, sub }), [topic, sub]);
  const cov = useCovered();
  const left = useMemo(() => coverOf(cov, topic, sub)?.left ?? null, [cov, topic, sub]);
  const title = scopeTitle(topic, sub);
  const exam = useCountExam({ title, scope, left });
  return (
    <>
      <PracticeView key={topic + '\u0000' + sub} title={title} list={list} scope={scope} onExam={exam.open} />
      {exam.dialog}
    </>
  );
}
