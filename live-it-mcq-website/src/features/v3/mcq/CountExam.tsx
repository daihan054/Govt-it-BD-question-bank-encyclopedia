import { useRouter } from 'expo-router';
import { useState } from 'react';
import type { Question } from '@/data/types';
import { perQSec } from '@/lib/settings';
import { examableCount, pickForExam } from '@/lib/v3pick';
import type { Scope } from '@/state/types';
import { useSettings } from '@/state/store';
import { startExam } from '@/features/mcq/startExam';
import { CountDialog, timeText } from '@/features/v3/CountDialog';

/* v3 "Take an exam with these": ask how many (all or some), then start an exam of that many with the global MCQ time
   per question. left = the still-left ids (untouched + last wrong), which go in first. */
export function useCountExam({ title, scope = null, left }: { title: string; scope?: Scope | null; left?: string[] | null }) {
  const router = useRouter();
  const settings = useSettings();
  const [list, setList] = useState<Question[] | null>(null);
  const per = perQSec(settings);
  const total = list ? examableCount(list) : 0;
  const pending = !!(left && left.length && left.length < total);
  const dialog = (
    <CountDialog visible={!!list} total={total} timeLabel={n => timeText(n, per, 's')}
      note={pending ? `${left!.length} of them are still left (untouched or last answered wrong); those come first.` : undefined}
      onClose={() => setList(null)}
      onConfirm={n => {
        if (!list) return;
        const questions = pickForExam(list, left, n);
        setList(null);
        startExam({ id: 'custom', title, questions, scope }, router);
      }} />
  );
  return { open: (l: Question[]) => setList(l), dialog };
}
