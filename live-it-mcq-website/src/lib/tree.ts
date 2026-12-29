/* Ticks that roll up a tree: subtopic -> subject -> the whole section (Subject Care, Reading mode).
   A leaf is done when every one of its questions is done; a parent is done when every child is done. Nothing here
   knows the subjects or subtopics by name, so new ones in the bank get ticks on their own. */

export interface Tally {
  done: number;
  total: number;
}

export const EMPTY: Tally = { done: 0, total: 0 };

/* every child done; a parent without children is never done */
export const allDone = (kids: readonly boolean[]): boolean => kids.length > 0 && kids.every(Boolean);

export const tallyDone = (t: Tally): boolean => t.total > 0 && t.done >= t.total;

export const sumTally = (ts: readonly Tally[]): Tally =>
  ts.reduce((a, t) => ({ done: a.done + Math.min(t.done, t.total), total: a.total + t.total }), EMPTY);

/* the share done, for a % badge: only while started and not finished (a finished one shows the tick instead) */
export const share = (t: Tally): number | null => (t.total > 0 && t.done > 0 && t.done < t.total ? t.done / t.total : null);

/* how many of ids are in the done set */
export function tallyOf(ids: Iterable<string>, done: ReadonlySet<string>): Tally {
  let n = 0;
  let total = 0;
  for (const id of ids) {
    total++;
    if (done.has(id)) n++;
  }
  return { done: n, total };
}
