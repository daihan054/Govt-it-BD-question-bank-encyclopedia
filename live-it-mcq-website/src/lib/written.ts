import type { AiSummary, Grade, NewWrittenResult, RunningWritten, WrittenAnswer, WrittenGrade } from '../state/types';
import { GENERAL } from './bn';
import { addDays, r2, ymd } from './dates';
import { shuffle, type Random } from './exam';

export const WGAPS = [1, 3, 7, 21];

export const GRADES: Record<Grade, string> = { no: "Didn't know", part: 'Partly', ok: 'Got it' };

export interface WrittenQuestionLike {
  id: string;
  topic: string;
  sub: string;
  q: string;
  asked: number;
}

export interface WHistory {
  step: number;
  seen: number;
  bad: number;
  due: string | null;
  grade: Grade | null;
  at?: string;
}

export function writtenProgress(grades: WrittenGrade[] | null | undefined): Map<string, WHistory> {
  const map = new Map<string, WHistory>();
  for (const e of (grades || []).slice().sort((a, b) => (a.at < b.at ? -1 : 1))) {
    const h = map.get(e.id) || { step: -1, seen: 0, bad: 0, due: null, grade: null };
    h.seen++;
    h.grade = e.grade;
    h.at = e.at;
    if (e.grade !== 'ok') h.bad++;
    h.step = e.grade === 'no' ? 0 : e.grade === 'part' ? 1 : Math.max(2, h.step + 1);
    h.due = h.step < WGAPS.length ? addDays(ymd(new Date(e.at)), WGAPS[h.step]) : null;
    map.set(e.id, h);
  }
  return map;
}

export const writtenDue = <W>(prog: Map<string, WHistory>, byId: Map<string, W>, today: string = ymd()): W[] =>
  [...prog].filter(([id, h]) => h.due && h.due <= today && byId.has(id)).map(([id]) => byId.get(id) as W);

export const writtenWeak = <W>(prog: Map<string, WHistory>, byId: Map<string, W>): W[] =>
  [...prog].filter(([id, h]) => h.grade !== 'ok' && byId.has(id)).map(([id]) => byId.get(id) as W);

export const writtenSeenCount = <W>(prog: Map<string, WHistory>, byId: Map<string, W>): number =>
  [...prog].filter(([id]) => byId.has(id)).length;

export const writtenRepeat = <W extends WrittenQuestionLike>(written: W[]): W[] => written.filter(q => q.asked > 1);

export const writtenNew = <W extends WrittenQuestionLike>(written: W[], prog: Map<string, WHistory>): W[] => written.filter(q => !prog.has(q.id));

export function wTopics(written: { topic: string }[]): [string, number][] {
  const m = new Map<string, number>();
  written.forEach(q => m.set(q.topic, (m.get(q.topic) || 0) + 1));
  return [...m].sort((a, b) => b[1] - a[1]);
}

export interface WPreset {
  title: string;
  count: number;
  minutes: number;
  marks: number;
  general: number;
}

export const WPRESETS: Record<string, WPreset> = {
  daily: { title: 'Daily Written', count: 5, minutes: 45, marks: 10, general: 0 },
  half: { title: 'Half Written Test', count: 8, minutes: 90, marks: 10, general: 1 },
  full: { title: 'Full Written Test', count: 10, minutes: 180, marks: 10, general: 2 },
};

export function pickWritten<W extends WrittenQuestionLike>(count: number, topics: string[] | null | undefined, written: W[], prog: Map<string, WHistory>, random: Random = Math.random): W[] {
  const names = topics && topics.length ? topics : wTopics(written).map(t => t[0]);
  const buckets = new Map<string, W[]>();
  for (const t of names) {
    const list = shuffle(written.filter(q => q.topic === t), random)
      .sort((x, y) => (prog.has(x.id) ? 1 : 0) - (prog.has(y.id) ? 1 : 0) || y.asked - x.asked);
    if (list.length) buckets.set(t, list);
  }
  const draw: string[] = [];
  buckets.forEach((list, t) => {
    for (let i = Math.ceil(Math.sqrt(list.length)); i > 0; i--) draw.push(t);
  });
  const order: string[] = [];
  for (const t of shuffle(draw, random)) if (!order.includes(t)) order.push(t);
  const out: W[] = [];
  for (let round = 0; out.length < count; round++) {
    const before = out.length;
    for (const t of order) {
      const q = (buckets.get(t) as W[])[round];
      if (q && out.length < count) out.push(q);
    }
    if (out.length === before) break;
  }
  return out;
}

export const itWrittenTopics = (written: { topic: string }[]): string[] => wTopics(written).map(t => t[0]).filter(t => !GENERAL.includes(t));

export function presetWritten<W extends WrittenQuestionLike>(key: string, written: W[], prog: Map<string, WHistory>, random: Random = Math.random): W[] {
  const p = WPRESETS[key];
  return shuffle(
    pickWritten(p.count - p.general, itWrittenTopics(written), written, prog, random).concat(p.general ? pickWritten(p.general, GENERAL, written, prog, random) : []),
    random,
  );
}

export interface WrittenExamSpec<W> {
  id: string;
  title: string;
  minutes: number;
  marks: number;
  questions: W[];
}

export function presetWrittenExam<W extends WrittenQuestionLike>(key: string, written: W[], prog: Map<string, WHistory>, random: Random = Math.random): WrittenExamSpec<W> {
  const p = WPRESETS[key];
  return { id: 'w-' + key, title: p.title, minutes: p.minutes, marks: p.marks, questions: presetWritten(key, written, prog, random) };
}

export const startWrittenState = <W extends { id: string }>(exam: WrittenExamSpec<W>, nowMs: number = Date.now()): RunningWritten => ({
  id: exam.id, title: exam.title, minutes: exam.minutes, marks: exam.marks, ids: exam.questions.map(q => q.id), startedAt: nowMs,
});

export const writtenTimeUsed = (S: RunningWritten, nowMs: number = Date.now()): number =>
  Math.round(Math.min(S.minutes * 60, (nowMs - S.startedAt) / 1000));

export const gradeMarks = (marks: number): number[] => [0, marks / 2, marks];

export function gradeFromInput(value: unknown, marks: number): { got: number; grade: Grade } {
  const v = Math.max(0, Math.min(marks, +(value as number) || 0));
  return { got: v, grade: v >= marks * 0.8 ? 'ok' : v > 0 ? 'part' : 'no' };
}

export function finishWritten<W extends WrittenQuestionLike>(
  S: RunningWritten, qs: W[], got: (number | null)[], grades: (Grade | null)[], used: number, now: Date = new Date(), ai: (AiSummary | null | undefined)[] = [],
): NewWrittenResult {
  return {
    exam_id: S.id, exam_title: S.title, submitted_at: now.toISOString(),
    time_used_sec: used, time_limit_sec: S.minutes * 60, per_question: S.marks,
    max_score: qs.length * S.marks, score: r2(got.reduce((a: number, b) => a + (b || 0), 0)),
    answers: qs.map((q, i) => {
      const a: WrittenAnswer = { id: q.id, n: i + 1, topic: q.topic, q: q.q, marks: S.marks, got: got[i] || 0, grade: grades[i] || 'no' };
      const summary = ai[i];
      if (summary) a.ai = summary;
      return a;
    }),
  };
}

export function writtenResultTopics(res: { answers: { topic: string; got: number; marks: number }[] }): [string, { got: number; max: number }][] {
  const topics: Record<string, { got: number; max: number }> = {};
  res.answers.forEach(a => {
    const t = topics[a.topic] || (topics[a.topic] = { got: 0, max: 0 });
    t.got += a.got;
    t.max += a.marks;
  });
  return Object.entries(topics).sort((a, b) => a[1].got / a[1].max - b[1].got / b[1].max);
}

export function writtenSubRows<W extends WrittenQuestionLike>(topic: string, written: W[], prog: Map<string, WHistory>): { sub: string; n: number; done: number; top: boolean }[] {
  const list = written.filter(q => q.topic === topic);
  const subs = new Map<string, number>();
  list.forEach(q => subs.set(q.sub, (subs.get(q.sub) || 0) + 1));
  return [...subs]
    .sort((a, b) => b[1] - a[1])
    .map(([s, n], i) => ({ sub: s, n, done: list.filter(q => q.sub === s && prog.has(q.id)).length, top: i < 3 }));
}
