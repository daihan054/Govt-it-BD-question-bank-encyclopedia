import type { useRouter } from 'expo-router';
import { startExamState, type ExamSpec } from '@/lib/exam';
import type { QuestionLike } from '@/lib/settings';
import { keepRunning, running } from '@/state/session';
import { getSettings } from '@/state/store';

type Nav = Pick<ReturnType<typeof useRouter>, 'push' | 'replace'>;

/* app.js startExam(): asks before replacing a running exam, keeps the new one in livemcq-running, opens /exam */
export function startExam<Q extends QuestionLike>(exam: ExamSpec<Q>, router: Nav, replace = false): void {
  if (!exam.questions.length) {
    window.alert('এই বাছাইয়ে কোনো প্রশ্ন নেই।');
    if (replace) router.replace('/');
    return;
  }
  const go = replace ? router.replace : router.push;
  if (running() && !window.confirm('আরেকটি পরীক্ষা চলছে। সেটা বাতিল করে নতুনটা শুরু করবেন?')) {
    go('/exam');
    return;
  }
  keepRunning(startExamState(exam, getSettings()));
  go('/exam');
}
