import { useMemo } from 'react';
import { useJobList } from '@/features/mcq/jobs';
import { useAnswersOf, useWrittenByIds } from '@/features/written/data';
import { ReadList } from './ReadList';

const NONE: string[] = [];

/* /v3/written/job/<name>: one exam's written questions in reading mode (answers from every subject they belong to) */
export function V3WJob({ name }: { name: string }) {
  const all = useJobList('written');
  const job = useMemo(() => (all ? all.find(j => j.name === name || !!j.aka?.includes(name)) ?? null : undefined), [all, name]);
  const list = useWrittenByIds(job === undefined ? undefined : job ? job.w : NONE);
  const answers = useAnswersOf(list && list.length ? list.map(q => q.topic) : undefined);
  const ready = !!list && (!list.length || answers.isSuccess || answers.isError);
  return <ReadList key={name} title={job ? job.name : name} list={list} answers={ready ? answers.data ?? {} : undefined} topicPill />;
}
