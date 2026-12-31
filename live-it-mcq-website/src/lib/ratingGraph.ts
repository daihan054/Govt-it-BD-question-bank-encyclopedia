import { rankOf, RANKS, type RankKey, type RatingStep } from './rating';

/* The geometry of the rating graph (src/features/v4/rating/RatingGraph.tsx). Point 0 is the start at rating 0, point i the
   rating after the i-th step (a rated exam, or a day of memorizing); the points are evenly spaced, whatever the days between them. */

/* room around the plot: rating labels on the left, the "Max" label above, dates below */
export const PAD = { left: 40, right: 12, top: 24, bottom: 24 } as const;
/* about one character of the 12 px axis text */
const CHAR = 6.8;
const LABEL_GAP = 14;
const DOT_GAP = 11;
const DATE_GAP = 96;

export interface GraphPoint { rating: number; at: string; kind: RatingStep['kind'] }
export interface Band { key: RankKey; y: number; height: number }
export interface Graph {
  plot: { left: number; right: number; top: number; bottom: number };
  /* the highest rating on the y scale (the lowest is always 0, where everyone starts) */
  hi: number;
  x: number[];
  y: number[];
  path: string;
  bands: Band[];
  yLabels: { value: number; key: RankKey; y: number }[];
  dates: { text: string; x: number }[];
  /* the points that get a dot: all of them, or an even share when they would touch */
  dots: number[];
  /* the first point at the highest rating */
  max: number;
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export function shortDate(at: string): string {
  const d = new Date(at);
  return Number.isNaN(d.getTime()) ? '' : `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
}

/* the centre of a text, moved so that the text stays between lo and hi */
export function keepInside(x: number, text: string, lo: number, hi: number): number {
  const half = (text.length * CHAR) / 2;
  return hi - lo < 2 * half ? (lo + hi) / 2 : Math.min(hi - half, Math.max(lo + half, x));
}

const r1 = (n: number) => Math.round(n * 10) / 10;

/* points: the steps, oldest first (at least one) */
export function layoutGraph(points: GraphPoint[], width: number, height: number): Graph {
  const n = points.length;
  const plot = { left: PAD.left, right: Math.max(PAD.left + 1, width - PAD.right), top: PAD.top, bottom: Math.max(PAD.top + 1, height - PAD.bottom) };
  const ratings = [0, ...points.map(p => p.rating)];
  let max = 0;
  ratings.forEach((r, i) => { if (r > ratings[max] || i === 1 && r === ratings[max]) max = i; });
  /* a low first rating still sees some room above it, so a small gain does not fill the graph */
  const hi = Math.max(200, Math.ceil(ratings[max] * 1.12));
  const w = plot.right - plot.left, h = plot.bottom - plot.top;
  const yOf = (r: number) => r1(plot.bottom - (r / hi) * h);
  const x = ratings.map((_, i) => r1(plot.left + (w * i) / Math.max(1, n)));
  const y = ratings.map(yOf);

  const bands: Band[] = [];
  const yLabels: Graph['yLabels'] = [];
  RANKS.forEach((r, i) => {
    if (r.from >= hi) return;
    const top = yOf(Math.min(hi, RANKS[i + 1]?.from ?? hi)), low = yOf(r.from);
    bands.push({ key: r.key, y: top, height: r1(low - top) });
    const last = yLabels[yLabels.length - 1];
    if (!last || last.y - low >= LABEL_GAP) yLabels.push({ value: r.from, key: r.key, y: low });
  });

  /* dates from the newest back, so the last step always has its date; one that repeats or would touch is left out */
  const dates: Graph['dates'] = [];
  const want = Math.min(n, Math.max(1, Math.floor(w / DATE_GAP)));
  let edge = Infinity;
  for (let j = want - 1; j >= 0; j--) {
    const i = want === 1 ? n : 1 + Math.round(((n - 1) * j) / (want - 1));
    const text = shortDate(points[i - 1]?.at ?? '');
    if (!text || dates[0]?.text === text) continue;
    const cx = keepInside(x[i], text, 0, width), half = (text.length * CHAR) / 2;
    if (cx + half + 8 > edge) continue;
    dates.unshift({ text, x: r1(cx) });
    edge = cx - half;
  }

  const step = Math.max(1, Math.ceil((DOT_GAP * n) / w));
  const dots: number[] = [];
  for (let i = n; i > 0; i -= step) if (step === 1 || i === max || Math.abs(x[i] - x[max]) >= DOT_GAP) dots.unshift(i);
  if (max > 0 && !dots.includes(max)) dots.push(max);

  return { plot, hi, x, y, path: x.map((v, i) => `${i ? 'L' : 'M'}${v} ${y[i]}`).join(''), bands, yLabels, dates, dots, max };
}

/* the step (1 to n) nearest to a horizontal position */
export function nearestPoint(g: Graph, px: number): number {
  const n = g.x.length - 1;
  return Math.min(n, Math.max(1, Math.round(((px - g.plot.left) / (g.plot.right - g.plot.left)) * n)));
}

/* the name of a step in the tooltip */
export const stepTitle = (s: RatingStep): string =>
  s.kind === 'exam' ? s.title : `${s.marks} question${s.marks === 1 ? '' : 's'} memorized`;

/* what a screen reader hears for the graph */
export function graphSummary(points: GraphPoint[]): string {
  const n = points.length;
  if (!n) return '';
  const now = points[n - 1].rating, top = points.reduce((m, p) => Math.max(m, p.rating), 0);
  const from = shortDate(points[0].at), to = shortDate(points[n - 1].at);
  const span = !from || !to ? '' : from === to ? `, ${to}` : `, ${from} to ${to}`;
  const exams = points.filter(p => p.kind === 'exam').length;
  /* an exam splits the marks of its day into two steps, still one day */
  const days = new Set(points.filter(p => p.kind === 'memo').map(p => shortDate(p.at))).size;
  const what = [
    exams ? `${exams} rated exam${exams === 1 ? '' : 's'}` : '',
    days ? `${days} day${days === 1 ? '' : 's'} of memorizing` : '',
  ].filter(Boolean).join(' and ');
  return `Rating graph: ${what}${span}. Now ${now}, ${rankOf(now).name}. Highest ${top}, ${rankOf(top).name}.`;
}
