import type { useRouter } from 'expo-router';
import { startExamState, type ExamSpec } from '@/lib/exam';
import type { QuestionLike } from '@/lib/settings';
import { ask, tell } from '@/state/dialog';
import { keepRunning, running } from '@/state/session';
import { getSettings } from '@/state/store';

type Nav = Pick<ReturnType<typeof useRouter>, 'push' | 'replace'>;

/* app.js startExam(): asks before replacing a running exam, keeps the new one in livemcq-running, opens /exam */
export async function startExam<Q extends QuestionLike>(exam: ExamSpec<Q>, router: Nav, replace = false): Promise<void> {
  if (!exam.questions.length) {
    await tell('No questions match this selection.');
    if (replace) router.replace('/');
    return;
  }
  const go = replace ? router.replace : router.push;
  if (running() && !(await ask({
    title: 'An exam is running', message: 'Another exam is running. Cancel it and start the new one?',
    ok: 'Start the new one', cancel: 'Go back to it', danger: true,
  }))) {
    go('/exam');
    return;
  }
  keepRunning(startExamState(exam, getSettings()));
  go('/exam');
}
