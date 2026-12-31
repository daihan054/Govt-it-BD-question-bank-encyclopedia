import { MEMO_DAY, rankOf, type Rating } from './rating';

/* The toast after the reading-mode "Memorized" switch: what the mark did to the rating. */

const points = (n: number): string => `${n < 0 ? '−' : '+'}${Math.abs(n)} point${Math.abs(n) === 1 ? '' : 's'}`;
const withArticle = (name: string): string => `${/^[aeiou]/i.test(name) ? 'an' : 'a'} ${name}`;

/* `before` and `after` are the ratings around the switch; null (the progress has not loaded yet) gives the plain text */
export function memoToast(id: string, on: boolean, before: Rating | null, after: Rating | null): string {
  const plain = on ? 'Marked as memorized' : 'Memorized mark removed';
  if (!before || !after) return plain;
  const d = after.rating - before.rating;
  if (!on) return d < 0 ? `${plain} · ${points(d)}` : plain;
  if (d > 0) {
    const rank = rankOf(after.max);
    if (rank !== rankOf(before.max)) return `${points(d)} · You are now ${withArticle(rank.name)}!`;
    return `${plain} · ${points(d)} (${after.memo.today} of ${MEMO_DAY} today)`;
  }
  /* a question already answered right in an exam pays nothing whatever the limits say */
  if (after.known.has(id)) return plain;
  if (after.memo.limit === 'exam') return `${plain} · take an exam to earn more points`;
  if (after.memo.limit === 'day') return `${plain} · today's ${MEMO_DAY} points are earned`;
  return plain;
}
