import type { useRouter } from 'expo-router';

type Router = ReturnType<typeof useRouter>;
import { wSource } from '@/lib/settings';
import { startWrittenState, type WrittenExamSpec } from '@/lib/written';
import { ask, tell } from '@/state/dialog';
import { keepWRunning, wRunning } from '@/state/session';
import { getSettings } from '@/state/store';
import { examInSource } from './pool';

/* app.js startWritten(); `to` is the page of the running exam (/wrunning, or the v3 runner). Only questions of the
   written source setting go in. */
export async function startWritten<W extends { id: string; source?: string }>(
  spec: WrittenExamSpec<W>, router: Router, replace = false, to = '/wrunning',
): Promise<boolean> {
  const go = (path: string) => (replace ? router.replace(path as never) : router.push(path as never));
  const exam = examInSource(spec, wSource(getSettings()));
  if (!exam.questions.length) {
    await tell('No questions match this selection.');
    return false;
  }
  if (wRunning() && !(await ask({
    title: 'A written exam is in progress',
    message: 'Another written exam is in progress. Cancel it and start a new one?',
    ok: 'Start the new one', cancel: 'Go to the running one', danger: true,
  }))) {
    go(to);
    return true;
  }
  keepWRunning(startWrittenState(exam));
  go(to);
  return true;
}
