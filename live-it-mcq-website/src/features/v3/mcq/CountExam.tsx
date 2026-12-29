import type { Scope } from '@/state/types';
import { CountDialog, timeText } from '@/features/v3/CountDialog';
import { useCountExamCore } from './useCountExamCore';

/* v3 "Take an exam with these": ask how many (all or some), then start an exam of that many with the global MCQ time
   per question. left = the still-left ids (untouched + last wrong), which go in first. */
export function useCountExam({ title, scope = null, left }: { title: string; scope?: Scope | null; left?: string[] | null }) {
  const core = useCountExamCore({ title, scope, left });
  const dialog = (
    <CountDialog visible={core.visible} total={core.total} timeLabel={n => timeText(n, core.per, 's')}
      note={core.note}
      onClose={core.close}
      onConfirm={core.confirm} />
  );
  return { open: core.open, dialog };
}
