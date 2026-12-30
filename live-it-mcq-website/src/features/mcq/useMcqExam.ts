import { useRouter } from 'expo-router';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useImageSizes } from '@/data/queries';
import type { Question } from '@/data/types';
import { finishExam, secondsLeft, toggleAnswer } from '@/lib/exam';
import { getMode, homePath, resultPath } from '@/lib/uiMode';
import { cancelExit } from '@/lib/v3paths';
import { ask } from '@/state/dialog';
import { dropRunning, keepRunning, running } from '@/state/session';
import type { RunningExam } from '@/state/types';
import { useProgress, useSettings } from '@/state/store';
import { useIdMaps, useQuestionsByIds } from './data';
import { useProgressive } from './useProgressive';

export function useRunningExam(): [RunningExam | null, (s: RunningExam | null) => void] {
  const router = useRouter();
  const [S, setS] = useState<RunningExam | null>(() => running());
  useEffect(() => { if (!S) router.replace(homePath(getMode()) as never); }, [S, router]);
  return [S, setS];
}

export function useMcqExam(S: RunningExam, setS: (s: RunningExam | null) => void) {
  const router = useRouter();
  const settings = useSettings();
  const sizes = useImageSizes().data;
  const saveResult = useProgress(s => s.saveResult);
  const maps = useIdMaps();
  const loaded = useQuestionsByIds(S.ids, maps?.mcq ?? null);
  const qs: Question[] | undefined = loaded;
  const [left, setLeft] = useState(() => secondsLeft(S));
  const { limit, ensure } = useProgressive(qs ? qs.length : 0, qs);
  const cards = useRef<Record<string, unknown>>({});
  const finished = useRef(false);
  const latest = useRef(S);
  latest.current = S;

  const finish = useCallback(async (auto: boolean) => {
    if (finished.current || !qs) return;
    finished.current = true;
    const cur = latest.current;
    dropRunning();
    const res = finishExam(cur, qs, auto);
    try {
      const file = await saveResult(res);
      router.replace(resultPath(getMode(), file) as never);
    } catch (e) {
      keepRunning(cur);
      finished.current = false;
    }
  }, [qs, saveResult, router]);

  useEffect(() => {
    if (!qs) return;
    const tick = () => {
      const l = secondsLeft(latest.current);
      setLeft(l);
      if (l <= 0) finish(true);
    };
    tick();
    const id = setInterval(tick, 500);
    return () => clearInterval(id);
  }, [qs, finish]);

  const answered = Object.keys(S.answers).length;
  const select = (id: string, i: number) => {
    const next = toggleAnswer(latest.current, id, i);
    latest.current = next;
    keepRunning(next);
    setS(next);
  };
  const selectRef = useRef(select);
  selectRef.current = select;
  const handlers = useRef(new Map<string, (i: number) => void>());
  const handlerFor = (id: string) => {
    let h = handlers.current.get(id);
    if (!h) handlers.current.set(id, (h = (i: number) => selectRef.current(id, i)));
    return h;
  };
  const jump = (i: number) => {
    if (!qs) return;
    const id = qs[i].id;
    ensure(i + 1);
    setTimeout(() => {
      const el = cards.current[id] as unknown as HTMLElement | null;
      if (el && typeof el.scrollIntoView === 'function') el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 30);
  };

  const submit = async () => {
    if (!qs) return;
    const blank = qs.length - answered;
    const yes = await ask({
      title: 'Submit the exam?', message: `${blank} question${blank === 1 ? '' : 's'} still unanswered. Submit anyway?`, ok: 'Submit',
    });
    if (yes) finish(false);
  };
  const cancel = async () => {
    const yes = await ask({ title: 'Cancel this exam?', message: 'Nothing will be saved.', ok: 'Cancel exam', cancel: 'Keep going', danger: true });
    if (!yes || finished.current) return;
    dropRunning();
    finished.current = true;
    router.replace(cancelExit('mcq', getMode(), latest.current.scope, latest.current.from === 'custom' ? 'custom' : undefined) as never);
  };

  const n = qs ? qs.length : S.ids.length;
  return { settings, sizes, qs, left, limit, cards, answered, n, handlerFor, jump, submit, cancel };
}
