import type { DataIndex } from '@/data/types';
import type { QuestionSource } from '@/data/select';
import { IT_TOPIC, tn } from '@/lib/bn';
import { addDays, days, ymd } from '@/lib/dates';
import { SEP } from '@/lib/exam';
import type { FullSettings } from '@/lib/settings';
import { LESSONS, type Lesson, type LessonSpec } from './lessons';

type Part = { t: string; s: string; n: number };
type Unit = Lesson & { m: Part[]; wr: Part[]; topic?: string | null };
export type RoutineDay = { date: string; day: number; units: Unit[]; topic: string | null };

const shown = (src: QuestionSource): (0 | 1)[] => (src === 'previous' ? [0] : src === 'practice' ? [1] : [0, 1]);

/* subCounts(visibleBank()) of app.js, in the same insertion order (first appearance in the bank) */
export function mcqSubCountMap(index: DataIndex, src: QuestionSource): Map<string, number> {
  const vis = shown(src);
  const rows: { k: string; n: number; at: number }[] = [];
  for (const t of index.mcq.topics) {
    for (const s of t.subs) {
      const n = vis.reduce<number>((a, i) => a + s.n[i], 0);
      if (!n) continue;
      const at = Math.min(...vis.map(i => (s.at[i] < 0 ? Infinity : s.at[i])));
      rows.push({ k: t.topic + SEP + s.sub, n, at });
    }
  }
  rows.sort((a, b) => a.at - b.at);
  return new Map(rows.map(r => [r.k, r.n]));
}

export function writtenSubCountMap(index: DataIndex): Map<string, number> {
  const m = new Map<string, number>();
  for (const t of index.written.topics) for (const s of t.subs) m.set(t.topic + SEP + s.sub, s.n);
  return m;
}

const subsOf = (counts: Map<string, number>, t: string) =>
  [...counts].filter(([k]) => k.startsWith(t + SEP)).sort((a, b) => b[1] - a[1]).map(([k]) => k.slice(t.length + 1));

function lessonUnits(mc: Map<string, number>, wc: Map<string, number>): Unit[] {
  const covered = { m: new Set<string>(), w: new Set<string>() };
  const pick = (spec: LessonSpec | undefined, counts: Map<string, number>, kind: 'm' | 'w', whole: boolean): Part[] =>
    Object.entries(spec || {}).flatMap(([t, ss]) => {
      if (whole) {
        const subs = subsOf(counts, t);
        return counts.size && subs.length ? [{ t, s: '', n: subs.reduce((a, s) => a + (counts.get(t + SEP + s) as number), 0) }] : [];
      }
      return (ss === '*' ? subsOf(counts, t) : ss.filter(s => counts.has(t + SEP + s))).map(s => {
        covered[kind].add(t + SEP + s);
        return { t, s, n: counts.get(t + SEP + s) as number };
      });
    });
  const units: Unit[] = LESSONS.map(l => ({ ...l, m: pick(l.mcq, mc, 'm', l.kind === 'revise'), wr: pick(l.w, wc, 'w', false) }));
  ([['m', mc, 'mcq'], ['w', wc, 'w']] as const).forEach(([kind, counts, key]) => {
    for (const [k, n] of counts) {
      const t = k.slice(0, k.indexOf(SEP)), s = k.slice(t.length + 1);
      if (!IT_TOPIC(t) || covered[kind].has(k)) continue;
      const has = (u: Unit) => u.kind !== 'revise' && !!((u.mcq && u.mcq[t]) || (u.w && u.w[t]));
      let u = [...units].reverse().find(x => has(x) && x[key] && (x[key] as LessonSpec)[t]) || [...units].reverse().find(has);
      if (!u) {
        u = { it: tn(t), kind: 'self', mcq: { [t]: [] }, w: { [t]: [] }, m: [], wr: [] };
        units.push(u);
      }
      (kind === 'm' ? u.m : u.wr).push({ t, s, n });
    }
  });
  units.forEach(u => (u.topic = (u.m.concat(u.wr).find(x => IT_TOPIC(x.t)) || u.m[0] || u.wr[0] || ({} as Part)).t || null));
  return units;
}

/* app.js routine(), without the general subtopics (the home page only shows the day's classes and topic);
   `wc` is the written subtopic counts under the written source setting, index.json's counts when left out */
export function routineDays(s: FullSettings, index: DataIndex, wc?: Map<string, number>): RoutineDay[] | null {
  if (!s.examDate) return null;
  const start = s.planStart || ymd(), total = days(start, s.examDate);
  if (total < 1) return null;
  const units = lessonUnits(mcqSubCountMap(index, s.questionSource), wc ?? writtenSubCountMap(index)), U = units.length;
  let rev = Math.floor(total * 0.15);
  if (total - rev < U) rev = Math.max(Math.floor(total * 0.07), total - U);
  if (total - rev > U && total - rev - U < U / 4) rev = total - U;
  const study = Math.max(1, total - rev), at = (d: number) => Math.floor((d * U) / study);
  const slice = <T,>(list: T[], n: number, d: number) => list.slice(Math.floor((d * list.length) / n), Math.floor(((d + 1) * list.length) / n));
  const plan: RoutineDay[] = [];
  for (let d = 0; d < total; d++) {
    const dayUnits = d >= study ? [] : study <= U ? slice(units, study, d) : [units[at(d)]];
    plan.push({ date: addDays(start, d), day: d + 1, units: dayUnits, topic: (dayUnits.find(u => u.topic) || ({} as Unit)).topic || null });
  }
  return plan;
}

export const courseClasses = (): number[] => LESSONS.filter(l => l.v).map(l => l.v as number);
