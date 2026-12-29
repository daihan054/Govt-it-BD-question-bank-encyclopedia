import { shuffle, type Random } from './exam';
import { gradable, type QuestionLike } from './settings';

/* The questions a v3 "Take an exam with these" exam gives, n of them: the gradable ones only (the same set the
   coverage tick counts, so "All" can finish a subtopic in one go), the still-left ones (untouched and last answered
   wrong) first, shuffled, then the rest, shuffled. n at or above the count = all of them. Pure. */
export function pickForExam<Q extends QuestionLike>(list: Q[], left: Iterable<string> | null | undefined, n: number, random: Random = Math.random): Q[] {
  const can = list.filter(gradable);
  const want = new Set(left ?? []);
  const first = shuffle(can.filter(q => want.has(q.id)), random);
  const rest = shuffle(can.filter(q => !want.has(q.id)), random);
  const k = Math.max(0, Math.min(can.length, Math.floor(n)));
  return [...first, ...rest].slice(0, k);
}

/* how many questions such an exam can hold */
export const examableCount = (list: QuestionLike[]): number => list.filter(gradable).length;
