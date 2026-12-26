import type { useRouter } from 'expo-router';

type Router = ReturnType<typeof useRouter>;
import { startWrittenState, type WrittenExamSpec } from '@/lib/written';
import { keepWRunning, wRunning } from '@/state/session';
import { alertBox, confirmBox } from './ui';

/* app.js startWritten() */
export function startWritten<W extends { id: string }>(exam: WrittenExamSpec<W>, router: Router, replace = false): boolean {
  const go = (path: string) => (replace ? router.replace(path as never) : router.push(path as never));
  if (!exam.questions.length) {
    alertBox('এই বাছাইয়ে কোনো প্রশ্ন নেই।');
    return false;
  }
  if (wRunning() && !confirmBox('আরেকটি written পরীক্ষা চলছে। সেটা বাতিল করে নতুনটা শুরু করবেন?')) {
    go('/wrunning');
    return true;
  }
  keepWRunning(startWrittenState(exam));
  go('/wrunning');
  return true;
}
