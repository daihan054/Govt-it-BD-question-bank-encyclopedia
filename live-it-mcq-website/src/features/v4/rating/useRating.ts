import { computeRating, type Rating } from '@/lib/rating';
import { displayName } from '@/features/account/AccountCard';
import { useProgress, useSettings } from '@/state/store';
import { useAccount } from '@/state/useSync';
import type { Memo, Result, WrittenResult } from '@/state/types';

/* the last answer, shared by every component on the page: the rating changes only with the results, the memorized marks,
   the target or the day */
let last: { r: Result[]; w: WrittenResult[]; cut: number; marks: Memo | undefined; day: string; value: Rating } | null = null;

export function ratingOf(r: Result[], w: WrittenResult[], cut: number, marks?: Memo): Rating {
  const day = new Date().toDateString();
  if (!last || last.r !== r || last.w !== w || last.cut !== cut || last.marks !== marks || last.day !== day) {
    last = { r, w, cut, marks, day, value: computeRating(r, w, cut, new Date(), marks) };
  }
  return last.value;
}

/* the user's rating, worked out from the saved results and the memorized marks; null until they have loaded */
export function useRating(): Rating | null {
  const r = useProgress(s => s.results);
  const w = useProgress(s => s.writtenResults);
  const marks = useProgress(s => s.memo);
  const ready = useProgress(s => s.hydrated);
  const { cut } = useSettings();
  return ready ? ratingOf(r, w, cut, marks) : null;
}

/* the name the site greets: the one set in Profile, else the Google name */
export function useMyName(): string {
  return displayName(useSettings().profileName, useAccount(), useProgress(s => s.mode) === 'local');
}
