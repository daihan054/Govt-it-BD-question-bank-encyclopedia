import { useMemo } from 'react';
import { useIdMaps, useQuestionsByIds } from '@/features/mcq/data';
import { useJobList } from '@/features/mcq/jobs';
import { PracticeView } from '@/features/mcq/PracticeView';
import { useCountExam } from './CountExam';

/* /v3/mcq/job/<name>: one exam's MCQs as a practice page; the exam button asks how many first */
export function McqJob({ name }: { name: string }) {
  const all = useJobList('mcq');
  const job = useMemo(() => (all ? all.find(j => j.name === name || !!j.aka?.includes(name)) ?? { name, ids: [], w: [] } : null), [all, name]);
  const maps = useIdMaps();
  const list = useQuestionsByIds(job ? job.ids : null, maps?.mcq ?? null);
  const title = job ? job.name : name;
  const exam = useCountExam({ title });
  return (
    <>
      <PracticeView key={title} title={title} list={list} onExam={exam.open} />
      {exam.dialog}
    </>
  );
}
