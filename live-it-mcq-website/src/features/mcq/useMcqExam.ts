import { useRouter } from 'expo-router';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useImageSizes } from '@/data/queries';
import type { Question } from '@/data/types';
import { answeredCount, finishExam, runningExamOk, sameExam, secondsLeft, toggleAnswer } from '@/lib/exam';
import { getMode, homePath, resultPath } from '@/lib/uiMode';
import { cancelExit } from '@/lib/v3paths';
import { answer, ask, dialogStore, type DialogSpec } from '@/state/dialog';
import { dropRunning, keepRunning, running, RUNNING_KEY } from '@/state/session';
import type { RunningExam } from '@/state/types';
import { useProgress, useSettings } from '@/state/store';
import { useIdMaps, useQuestionsByIds } from './data';
import { useProgressive } from './useProgressive';

export function useRunningExam(): [RunningExam | null, (s: RunningExam | null) => void] {
  const router = useRouter();
  const [S, setS] = useState<RunningExam | null>(() => {
    const raw = running(), ok = runningExamOk(raw);
    if (raw && !ok) dropRunning();
    return ok;
  });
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
  const dialogs = useRef(new Set<number>());

  /* this exam's confirm, closed (as "no") when the exam ends under it: time ran out, or another tab ended it */
  const askHere = async (spec: DialogSpec): Promise<boolean> => {
    if (dialogs.current.size) return false;
    const p = ask(spec);
    const q = dialogStore.getState().queue, id = q.length ? q[q.length - 1].id : null;
    if (id !== null) dialogs.current.add(id);
    try {
      return await p;
    } finally {
      if (id !== null) dialogs.current.delete(id);
    }
  };
  const closeDialogs = () => [...dialogs.current].forEach(id => answer(id, false));

  /* the exam was submitted or cancelled in another tab, or another exam replaced it: leave without saving */
  const leave = useCallback(() => {
    finished.current = true;
    [...dialogs.current].forEach(id => answer(id, false));
    router.replace(homePath(getMode()) as never);
  }, [router]);
  const stillOurs = () => {
    const now = runningExamOk(running());
    return !!now && sameExam(now, latest.current);
  };

  const finish = useCallback(async (auto: boolean) => {
    if (finished.current || !qs) return;
    const cur = latest.current;
    const stored = runningExamOk(running());
    if (!stored || !sameExam(stored, cur)) {
      leave();
      return;
    }
    finished.current = true;
    closeDialogs();
    dropRunning();
    const res = finishExam(cur, qs, auto);
    try {
      const file = await saveResult(res);
      router.replace(resultPath(getMode(), file) as never);
    } catch (e) {
      keepRunning(cur);
      finished.current = false;
    }
  }, [qs, saveResult, router, leave]);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.addEventListener !== 'function') return;
    const onStorage = (e: StorageEvent) => {
      if ((e.key !== null && e.key !== RUNNING_KEY) || finished.current) return;
      const now = runningExamOk(running());
      if (!now || !sameExam(now, latest.current)) leave();
      else {
        latest.current = now;
        setS(now);
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, [leave, setS]);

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

  const answered = qs ? answeredCount(S.answers, qs) : 0;
  const select = (id: string, i: number) => {
    if (finished.current) return;
    if (!stillOurs()) {
      leave();
      return;
    }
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
    const yes = await askHere({
      title: 'Submit the exam?',
      message: blank ? `${blank} question${blank === 1 ? '' : 's'} still unanswered. Submit anyway?` : 'Every question is answered. Submit now?',
      ok: 'Submit',
    });
    if (yes) finish(false);
  };
  const cancel = async () => {
    const yes = await askHere({ title: 'Cancel this exam?', message: 'Nothing will be saved.', ok: 'Cancel exam', cancel: 'Keep going', danger: true });
    if (!yes || finished.current) return;
    dropRunning();
    finished.current = true;
    router.replace(cancelExit('mcq', getMode(), latest.current.scope, latest.current.from === 'custom' ? 'custom' : undefined) as never);
  };

  const n = qs ? qs.length : S.ids.length;
  return { settings, sizes, qs, left, limit, cards, answered, n, handlerFor, jump, submit, cancel };
}
