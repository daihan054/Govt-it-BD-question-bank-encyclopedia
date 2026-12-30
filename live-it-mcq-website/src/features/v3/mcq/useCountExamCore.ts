import { useRouter } from 'expo-router';
import { useState } from 'react';
import type { Question } from '@/data/types';
import { ofSource } from '@/lib/exam';
import { perQSec } from '@/lib/settings';
import { examableCount, pickForExam } from '@/lib/v3pick';
import type { Scope } from '@/state/types';
import { useSettings } from '@/state/store';
import { startExam } from '@/features/mcq/startExam';

/* "Take an exam with these" without its dialog: the list asked about, how many can go in, the still-left note,
   and starting an exam of n questions (the still-left ids first) with the global MCQ time per question; only the
   questions of the question-source setting count and go in */
export function useCountExamCore({ title, scope = null, left }: { title: string; scope?: Scope | null; left?: string[] | null }) {
  const router = useRouter();
  const settings = useSettings();
  const [list, setList] = useState<Question[] | null>(null);
  const per = perQSec(settings);
  const total = list ? examableCount(list) : 0;
  const pending = !!(left && left.length && left.length < total);
  const note = pending ? `${left!.length} of them are still left (untouched or last answered wrong); those come first.` : undefined;
  const open = (l: Question[]) => setList(ofSource(l, settings.questionSource));
  const close = () => setList(null);
  const confirm = (n: number) => {
    if (!list) return;
    const questions = pickForExam(list, left, n);
    setList(null);
    startExam({ id: 'custom', title, questions, scope }, router);
  };
  return { visible: !!list, list, total, per, note, open, close, confirm };
}
