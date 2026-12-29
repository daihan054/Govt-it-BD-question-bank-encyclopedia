import { Page } from '@/components/Page';
import { SkeletonCard } from '@/components/Skeleton';
import type { RunningWritten } from '@/state/types';
import { Mark } from './Mark';
import { Paper } from './Paper';
import { Upload } from './Upload';
import { useWExamGuard, useWExamRun } from './useWExamRun';

export type { Slot } from './useWExamRun';

/* /v3/written/exam: the running written exam, in three phases. paper: the questions and the timer, the student writes
   on paper and may photograph each answer; upload: no timer, every answer's photos; mark: the photos go to the AI one
   question at a time, the student can mark any answer themselves, then the result is saved. */
export function WExamRunner() {
  const S = useWExamGuard();
  if (!S) return <Page />;
  return <Runner S={S} />;
}

function Runner({ S }: { S: RunningWritten }) {
  const { qs, run, ai, gate, config, slot, memOnly, saving, queue, setRun, used, submit, finish, cancel, save } = useWExamRun(S);
  if (!qs) return <Page><SkeletonCard options={0} /><SkeletonCard options={0} /></Page>;
  const common = { S, qs, run, ai, slot, memOnly, onCancel: cancel };
  if (run.phase === 'paper') return <Paper {...common} onSubmit={submit} />;
  if (run.phase === 'upload') return <Upload {...common} used={used} gate={gate} onFinish={finish} />;
  return <Mark {...common} used={used} gate={gate} config={config} queue={queue} setRun={setRun} saving={saving} onSave={save} />;
}
