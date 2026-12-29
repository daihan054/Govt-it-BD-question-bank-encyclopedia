import { useRouter, type Href } from 'expo-router';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useIndex } from '@/data/queries';
import { courseDone, courseLessons, coursePct, courseSections, cstat, resumeLesson } from '@/lib/course';
import { progressStore, useProgress, useSettings } from '@/state/store';
import { lessonUnits, mcqCounts, writtenCounts } from './routine';
import type { useLessons } from './useLessons';

export type LessonsData = NonNullable<ReturnType<typeof useLessons>>;

export function toggleClass(v: number) {
  const s = progressStore.getState();
  const now = !cstat(s.course, v).done;
  s.markClass(v, now ? { done: true } : { done: false, t: 0 });
  s.saveCourse(true);
}

export function useCourseView(n: string | undefined, data: LessonsData, hrefOf: (v: number) => Href) {
  const { LESSONS } = data;
  const LIST = useMemo(() => courseLessons(LESSONS), [LESSONS]);
  const SECTIONS = useMemo(() => courseSections(LESSONS), [LESSONS]);
  const router = useRouter();
  const hydrated = useProgress(s => s.hydrated);
  const course = useProgress(s => s.course);
  const { questionSource } = useSettings();
  const index = useIndex().data;
  const scroll = useRef<{ scrollTo(o: { y: number; animated: boolean }): void } | null>(null);
  const [ends, setEnds] = useState(0);
  const cur = LIST.find(l => l.v === +(n ?? NaN));

  useEffect(() => {
    if (!cur && hydrated) router.replace(hrefOf(resumeLesson(LESSONS, progressStore.getState().course).v as number));
  }, [cur, hydrated, router, LESSONS]);

  useEffect(() => {
    if (!cur || !hydrated) return;
    progressStore.getState().markClass(cur.v as number, {});
    progressStore.getState().saveCourse();
  }, [cur, hydrated, ends]);

  useEffect(() => { scroll.current?.scrollTo({ y: 0, animated: false }); }, [cur]);

  const unit = useMemo(() => {
    if (!index || !cur) return null;
    return lessonUnits(LESSONS, mcqCounts(index, questionSource), writtenCounts(index)).find(u => u.v === cur.v) || { m: [], wr: [] };
  }, [index, questionSource, cur, LESSONS]);

  const total = LIST.length;
  const i = cur ? LIST.indexOf(cur) : -1;
  const prev = cur ? LIST[i - 1] : undefined;
  const next = cur ? LIST[i + 1] : undefined;
  const st = cur ? cstat(course, cur.v as number) : null;
  const done = courseDone(course, LESSONS), pct = coursePct(done, total);

  const toggleDone = () => {
    if (!cur) return;
    const s = progressStore.getState();
    const now = !cstat(s.course, cur.v as number).done;
    s.markClass(cur.v as number, { done: now });
    s.saveCourse(true);
    if (now && next) router.push(hrefOf(next.v as number));
    else { s.markClass(cur.v as number, {}); s.saveCourse(); }
  };

  const onEnded = () => setEnds(e => e + 1);

  return { LIST, SECTIONS, course, cur, total, prev, next, st, done, pct, unit, ends, onEnded, scroll, toggleDone };
}
