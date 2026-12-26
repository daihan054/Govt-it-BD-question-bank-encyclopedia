import { useEffect, useState } from 'react';

/* The lesson list is loaded on demand, so the course and routine pages share it without adding it to every page */
type LessonsModule = typeof import('./lessons');

let mod: LessonsModule | null = null;
let pending: Promise<LessonsModule> | null = null;

export const loadLessons = (): Promise<LessonsModule> => (pending ??= import('./lessons').then(m => (mod = m)));

export function useLessons(): LessonsModule | null {
  const [m, setM] = useState(mod);
  useEffect(() => {
    if (!m) loadLessons().then(setM);
  }, [m]);
  return m;
}
