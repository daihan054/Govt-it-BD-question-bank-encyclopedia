import type { Course, CourseEntry } from '../state/types';

export interface LessonLike {
  v?: number;
  video?: string;
  it: string;
}

export const courseLessons = <L extends LessonLike>(lessons: L[]): L[] => lessons.filter(l => l.v);

export const cstat = (course: Course | null | undefined, v: number | string): CourseEntry => (course || {})[v] || {};

export const courseDone = (course: Course | null | undefined, lessons: LessonLike[]): number =>
  courseLessons(lessons).filter(l => cstat(course, l.v as number).done).length;

export const coursePct = (done: number, total: number): number => Math.round((done / total) * 100);

export function courseSections<L extends LessonLike>(lessons: L[]): { name: string; list: L[] }[] {
  const out: { name: string; list: L[] }[] = [];
  courseLessons(lessons).forEach(l => {
    const last = out[out.length - 1];
    if (last && last.name === l.it) last.list.push(l);
    else out.push({ name: l.it, list: [l] });
  });
  return out;
}

export function resumeLesson<L extends LessonLike>(lessons: L[], course: Course | null | undefined): L {
  const list = courseLessons(lessons);
  const open = list
    .filter(l => cstat(course, l.v as number).at && !cstat(course, l.v as number).done)
    .sort((a, b) => (cstat(course, b.v as number).at as string).localeCompare(cstat(course, a.v as number).at as string));
  return open[0] || list.find(l => !cstat(course, l.v as number).done) || list[0];
}

export const classPct = (s: CourseEntry): number => (s.d ? Math.min(99, Math.round(((s.t || 0) / s.d) * 100)) : 0);

export const watchChange = (s: CourseEntry, t: number, d: number): CourseEntry => ({
  t: Math.round(t),
  d: Math.round(d),
  done: !!(s.done || (d && t >= d * 0.9)),
});

export const ENDED_CHANGE: CourseEntry = { done: true, t: 0 };

export const youtubeStart = (s: CourseEntry): number => (s.t && !s.done ? Math.max(0, s.t - 5) : 0);

export const videoResumeAt = (s: CourseEntry, duration: number): number | null =>
  s.t && !s.done && s.t < duration - 15 ? s.t : null;

export const VIDEO_SAVE_STEP_SEC = 10;
export const YT_SAVE_EVERY_MS = 30000;
export const COURSE_SAVE_DELAY_MS = 4000;
