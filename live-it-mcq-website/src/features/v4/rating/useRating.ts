import { computeRating, type Rating } from '@/lib/rating';
import { displayName } from '@/features/account/AccountCard';
import { useProgress, useSettings } from '@/state/store';
import { useAccount } from '@/state/useSync';
import type { Result, WrittenResult } from '@/state/types';

/* the last answer, shared by every component on the page: the rating changes only with the results, the target or the day */
let memo: { r: Result[]; w: WrittenResult[]; cut: number; day: string; value: Rating } | null = null;

export function ratingOf(r: Result[], w: WrittenResult[], cut: number): Rating {
  const day = new Date().toDateString();
  if (!memo || memo.r !== r || memo.w !== w || memo.cut !== cut || memo.day !== day) memo = { r, w, cut, day, value: computeRating(r, w, cut) };
  return memo.value;
}

/* the user's rating, worked out from the saved results; null until they have loaded */
export function useRating(): Rating | null {
  const r = useProgress(s => s.results);
  const w = useProgress(s => s.writtenResults);
  const ready = useProgress(s => s.hydrated);
  const { cut } = useSettings();
  return ready ? ratingOf(r, w, cut) : null;
}

/* the name the site greets: the one set in Profile, else the Google name */
export function useMyName(): string {
  return displayName(useSettings().profileName, useAccount(), useProgress(s => s.mode) === 'local');
}
