import type { DeckCard } from '@/lib/flashcards';

/* Pure helpers of the Flashcards overview (unit tested in model.test.ts). Day numbers are Asia/Dhaka days since
   1970-01-01 (dayOf in src/lib/flashcards.ts), so a day's date is read with UTC getters. */

const DAY_MS = 86_400_000;
const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export const weekday = (day: number): string => WEEKDAYS[new Date(day * DAY_MS).getUTCDay()];

/* "Sat, 2 Jan" */
export function dateOf(day: number): string {
  const d = new Date(day * DAY_MS);
  return `${WEEKDAYS[d.getUTCDay()]}, ${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]}`;
}

/* the labels of the 7-day forecast: Today, then the weekdays */
export const weekLabels = (today: number, days = 7, first = 'Today'): string[] =>
  Array.from({ length: days }, (_, i) => (i ? weekday(today + i) : first));

/* the first day after today on which a learning card is due, or null when none is (all mastered or hidden) */
export function nextDue(cards: Pick<DeckCard, 'status' | 'due'>[], today: number): { day: number; days: number } | null {
  let min = Infinity;
  for (const c of cards) if (c.status === 'later' && c.due > today && c.due < min) min = c.due;
  return Number.isFinite(min) ? { day: min, days: min - today } : null;
}

/* the height of a forecast bar in px: 0 for no cards, at least `min` for any */
export function barHeight(n: number, max: number, full: number, min = 6): number {
  if (n <= 0 || max <= 0) return 0;
  return Math.max(min, Math.round((n / max) * full));
}

/* a one-line plain-text preview of a question's Markdown: its first non-empty line without images, links, emphasis,
   tags or maths delimiters, cut at `max` characters */
export function preview(md: string, max = 140, image = '[image]'): string {
  const line = (md || '').split('\n').map(x => x.trim()).find(Boolean) || '';
  const t = line
    .replace(/!\[[^\]]*\]\([^)]*\)/g, image)
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]*>/g, ' ')
    .replace(/(\*\*|__|`|\$)/g, '')
    .replace(/^#+\s*/, '')
    .replace(/\s+/g, ' ')
    .trim();
  return t.length > max ? `${t.slice(0, max - 1).trimEnd()}…` : t;
}
