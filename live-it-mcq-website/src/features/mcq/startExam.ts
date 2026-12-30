import type { useRouter } from 'expo-router';
import { ofSource, startExamState, type ExamSpec } from '@/lib/exam';
import type { QuestionLike } from '@/lib/settings';
import { ask, tell } from '@/state/dialog';
import { examPath, getMode, homePath } from '@/lib/uiMode';
import { keepRunning, running } from '@/state/session';
import { getSettings } from '@/state/store';

type Nav = Pick<ReturnType<typeof useRouter>, 'push' | 'replace'>;

const NONE_OF_SOURCE = 'None of these questions are in your MCQ question source (Settings).';

/* app.js startExam(): asks before replacing a running exam, keeps the new one in livemcq-running, opens /exam (/v4/exam
   on the v4 pages). Only the questions of the question-source setting go in (startExamState). */
export async function startExam<Q extends QuestionLike>(exam: ExamSpec<Q>, router: Nav, replace = false): Promise<void> {
  const s = getSettings();
  if (!ofSource(exam.questions, s.questionSource).length) {
    await tell(exam.questions.length ? NONE_OF_SOURCE : 'No questions match this selection.');
    if (replace) router.replace(homePath(getMode()));
    return;
  }
  const go = replace ? router.replace : router.push;
  if (running() && !(await ask({
    title: 'An exam is running', message: 'Another exam is running. Cancel it and start the new one?',
    ok: 'Start the new one', cancel: 'Go back to it', danger: true,
  }))) {
    go(examPath(getMode()));
    return;
  }
  keepRunning(startExamState(exam, s));
  go(examPath(getMode()));
}
