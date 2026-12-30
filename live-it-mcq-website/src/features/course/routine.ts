import type { DataIndex } from '../../data/types';
import { GENERAL, IT_TOPIC, tn } from '../../lib/bn';
import { addDays, days, ymd } from '../../lib/dates';
import type { Lesson, Spec } from './lessons';

/* Port of app.js lessonUnits(), generalItems() and routine(). The counts are app.js's subCounts():
   topic + SEP + sub -> number of questions, in the order the subtopics first come in the bank. */

export const SEP = '\u0000';
export type Counts = Map<string, number>;
export type QuestionSource = 'both' | 'previous' | 'practice';

export interface UnitItem { t: string; s: string; n: number }
export interface Unit extends Lesson { m: UnitItem[]; wr: UnitItem[]; topic: string | null }
export interface GeneralItem { k: 'm' | 'w'; t: string; s: string; n: number; part?: string }
export interface Day {
  date: string;
  day: number;
  units: Unit[];
  again: boolean;
  general: GeneralItem[];
  topic: string | null;
}
export interface Plan { days: Day[]; packed: boolean; study: number }

/* subCounts(visibleBank()) from index.json: first bank position of a subtopic = smallest `at` over the shown sources */
export function mcqCounts(index: DataIndex, src: QuestionSource): Counts {
  const vis = src === 'previous' ? [0] : src === 'practice' ? [1] : [0, 1];
  const rows: { key: string; n: number; at: number }[] = [];
  index.mcq.topics.forEach(t => t.subs.forEach(s => {
    const n = vis.reduce((a, k) => a + s.n[k], 0);
    const at = Math.min(...vis.map(k => (s.at[k] < 0 ? Infinity : s.at[k])));
    if (n > 0) rows.push({ key: t.topic + SEP + s.sub, n, at });
  }));
  return new Map(rows.sort((a, b) => a.at - b.at).map(r => [r.key, r.n]));
}

/* subCounts(WRITTEN) from index.json: topics in the order they first come, subtopics in their topic's order.
   `shown` (writtenTally of the questions the written source setting shows) replaces index.json's counts. */
export function writtenCounts(index: DataIndex, shown?: Counts): Counts {
  const m: Counts = new Map();
  index.written.topics.forEach(t => t.subs.forEach(s => {
    const k = t.topic + SEP + s.sub, n = shown ? shown.get(k) ?? 0 : s.n;
    if (n > 0) m.set(k, n);
  }));
  return m;
}

/* topic + SEP + sub -> how many of these written questions it has */
export function writtenTally(list: { topic: string; sub: string }[]): Counts {
  const m: Counts = new Map();
  list.forEach(q => m.set(q.topic + SEP + q.sub, (m.get(q.topic + SEP + q.sub) ?? 0) + 1));
  return m;
}

export const subsOf = (counts: Counts, t: string): string[] =>
  [...counts].filter(([k]) => k.startsWith(t + SEP)).sort((a, b) => b[1] - a[1]).map(([k]) => k.slice(t.length + 1));

/* LESSONS with the subtopic names checked against the bank; any IT subtopic no lesson names is added to its topic's last lesson */
export function lessonUnits(lessons: Lesson[], mc: Counts, wc: Counts): Unit[] {
  const covered = { m: new Set<string>(), w: new Set<string>() };
  const pick = (spec: Spec | undefined, counts: Counts, kind: 'm' | 'w', whole: boolean): UnitItem[] =>
    Object.entries(spec || {}).flatMap(([t, ss]) => {
      if (whole) {
        return counts.size && subsOf(counts, t).length
          ? [{ t, s: '', n: subsOf(counts, t).reduce((a, s) => a + (counts.get(t + SEP + s) as number), 0) }] : [];
      }
      return (ss === '*' ? subsOf(counts, t) : ss.filter(s => counts.has(t + SEP + s))).map(s => {
        covered[kind].add(t + SEP + s);
        return { t, s, n: counts.get(t + SEP + s) as number };
      });
    });
  const units: Unit[] = lessons.map(l => Object.assign({}, l, { m: pick(l.mcq, mc, 'm', l.kind === 'revise'), wr: pick(l.w, wc, 'w', false), topic: null }));
  ([['m', mc, 'mcq'], ['w', wc, 'w']] as const).forEach(([kind, counts, key]) => {
    for (const [k, n] of counts) {
      const t = k.slice(0, k.indexOf(SEP)), s = k.slice(t.length + 1);
      if (!IT_TOPIC(t) || covered[kind].has(k)) continue;
      const has = (u: Unit) => u.kind !== 'revise' && !!((u.mcq && u.mcq[t]) || (u.w && u.w[t]));
      let u = [...units].reverse().find(x => has(x) && x[key] && x[key]![t]) || [...units].reverse().find(has);
      if (!u) {
        u = { it: tn(t), kind: 'self', mcq: { [t]: [] }, w: { [t]: [] }, m: [], wr: [], topic: null };
        units.push(u);
      }
      (kind === 'm' ? u.m : u.wr).push({ t, s, n });
    }
  });
  units.forEach(u => { u.topic = (u.m.concat(u.wr).find(x => IT_TOPIC(x.t)) || u.m[0] || u.wr[0] || ({} as UnitItem)).t || null; });
  return units;
}

/* gk, bangla, english, math subtopics (MCQ and written) in turns; big ones split into parts, small ones put together */
export function generalItems(lessons: Lesson[], mc: Counts, wc: Counts): GeneralItem[][] {
  const inLesson = new Set<string>();
  lessons.forEach(l => ([['m', l.mcq], ['w', l.w]] as const).forEach(([k, spec]) => Object.entries(spec || {})
    .forEach(([t, ss]) => GENERAL.includes(t) && ss !== '*' && ss.forEach(s => inLesson.add(k + t + SEP + s)))));
  const queues = GENERAL.map(t => {
    const items: GeneralItem[][] = [];
    ([['m', mc, 60], ['w', wc, 40]] as const).forEach(([k, counts, cap]) => {
      let group: GeneralItem[] | null = null;
      subsOf(counts, t).filter(s => !inLesson.has(k + t + SEP + s)).forEach(s => {
        const n = counts.get(t + SEP + s) as number, parts = Math.ceil(n / cap);
        if (parts > 1) {
          for (let p = 1; p <= parts; p++) items.push([{ k, t, s, n, part: `${p}/${parts}` }]);
          return;
        }
        if (!group || group.reduce((a, x) => a + x.n, 0) >= 20) items.push(group = []);
        group.push({ k, t, s, n });
      });
    });
    return items;
  });
  const out: GeneralItem[][] = [];
  for (let i = 0; queues.some(q => i < q.length); i++) queues.forEach(q => { if (i < q.length) out.push(q[i]); });
  return out;
}

export function routine(examDate: string | undefined, planStart: string | undefined, units: Unit[], gen: GeneralItem[][], today = ymd()): Plan | null {
  if (!examDate) return null;
  const start = planStart || today, total = days(start, examDate);
  if (total < 1) return null;
  const U = units.length, G = gen.length;
  let rev = Math.floor(total * 0.15);
  if (total - rev < U) rev = Math.max(Math.floor(total * 0.07), total - U);
  if (total - rev > U && total - rev - U < U / 4) rev = total - U;
  const study = Math.max(1, total - rev), at = (d: number) => Math.floor(d * U / study);
  const slice = <T,>(list: T[], n: number, d: number) => list.slice(Math.floor(d * list.length / n), Math.floor((d + 1) * list.length / n));
  const plan: Day[] = [];
  for (let d = 0; d < total; d++) {
    const dayUnits = d >= study ? [] : study <= U ? slice(units, study, d) : [units[at(d)]];
    const general = !G ? [] : d < study && G > study ? slice(gen, study, d).flat() : gen[d % G];
    plan.push({
      date: addDays(start, d),
      day: d + 1,
      units: dayUnits,
      again: d > 0 && d < study && study > U && at(d - 1) === at(d),
      general,
      topic: (dayUnits.find(u => u.topic) || ({} as Unit)).topic || null,
    });
  }
  return { days: plan, packed: study < U, study };
}
