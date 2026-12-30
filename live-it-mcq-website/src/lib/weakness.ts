import type { Pool, Source } from '../data/types';
import type { Grade, QuestionSource, Result, Scope, WrittenGrade } from '../state/types';
import { scopeOf, subKey } from './exam';
import { W_SCOPE, wScopeOf } from './wcover';

/* The Weakness Analyzer: which subtopics a user gets wrong most in Subject Care exams, MCQ and written apart.
   Only answered questions count (an untouched one is not an attempt). Each attempt weighs 0 (right) to 1 (wrong).
   A subtopic's score (wrong + 1) / (answered + 3) ranks it, so 1 wrong of 1 does not top 6 wrong of 12. */

export const WEAK_MIN = 5;

export interface Attempt {
  id: string;
  topic: string;
  sub: string;
  wrong: number;
  at: string;
}

export interface WeakRow {
  topic: string;
  sub: string;
  answered: number;
  wrong: number;
  pct: number;
  score: number;
  stillWrong: string[];
  fixed: string[];
}

export interface WeakReport {
  rows: WeakRow[];
  few: WeakRow[];
  clean: number;
}

export const weakScore = (wrong: number, answered: number): number => (wrong + 1) / (answered + 3);

const byScore = (a: WeakRow, b: WeakRow): number =>
  b.score - a.score || b.stillWrong.length - a.stillWrong.length || a.sub.localeCompare(b.sub) || a.topic.localeCompare(b.topic);

/* attempts, in any order -> the weak subtopics (enough answers), the ones with too few answers, and how many had no mistake */
export function weakness(attempts: Attempt[]): WeakReport {
  const groups = new Map<string, { topic: string; sub: string; answered: number; wrong: number; last: Map<string, number>; bad: Set<string> }>();
  [...attempts].sort((a, b) => (a.at < b.at ? -1 : a.at > b.at ? 1 : 0)).forEach(a => {
    const k = subKey(a.topic, a.sub);
    let g = groups.get(k);
    if (!g) groups.set(k, (g = { topic: a.topic, sub: a.sub, answered: 0, wrong: 0, last: new Map(), bad: new Set() }));
    g.answered++;
    g.wrong += a.wrong;
    g.last.set(a.id, a.wrong);
    if (a.wrong > 0) g.bad.add(a.id);
  });
  const rows: WeakRow[] = [], few: WeakRow[] = [];
  let clean = 0;
  for (const g of groups.values()) {
    if (g.wrong <= 0) {
      clean++;
      continue;
    }
    const ids = [...g.last];
    const row: WeakRow = {
      topic: g.topic, sub: g.sub, answered: g.answered, wrong: g.wrong, pct: Math.round((100 * g.wrong) / g.answered),
      score: weakScore(g.wrong, g.answered),
      stillWrong: ids.filter(([, w]) => w > 0).map(([id]) => id),
      fixed: ids.filter(([id, w]) => w === 0 && g.bad.has(id)).map(([id]) => id),
    };
    (g.answered < WEAK_MIN ? few : rows).push(row);
  }
  return { rows: rows.sort(byScore), few: few.sort(byScore), clean };
}

/* pool.json -> question id -> its subject and subtopic, both sources (an earlier practice question still maps) */
export function poolSubs(pool: Pool): Map<string, Scope> {
  const m = new Map<string, Scope>();
  for (const [topic, subs] of Object.entries(pool))
    for (const [sub, pair] of Object.entries(subs)) pair.forEach(ids => ids.forEach(id => m.set(id, { topic, sub })));
  return m;
}

/* the question-source setting: only attempts at questions of the shown source count; an id the bank no longer has
   (no known source) counts only under both */
export const shownAttempts = (attempts: Attempt[], sourceOf: (id: string) => Source | undefined, src: QuestionSource): Attempt[] =>
  src === 'both' ? attempts : attempts.filter(a => sourceOf(a.id) === src);

type McqResult = Pick<Result, 'exam_id' | 'exam_title' | 'submitted_at' | 'answers' | 'scope'>;

/* the answered questions of Subject Care MCQ exams (subtopic or whole subject); job and other exams do not count */
export function mcqAttempts(results: McqResult[], subOf: Map<string, Scope>): Attempt[] {
  const out: Attempt[] = [];
  results.forEach(r => {
    const sc = scopeOf(r);
    if (!sc) return;
    (r.answers || []).forEach(a => {
      if (a.status !== 'correct' && a.status !== 'wrong') return;
      const at = subOf.get(a.id) || (sc.sub ? sc : null);
      if (!at) return;
      out.push({ id: a.id, topic: at.topic, sub: at.sub, wrong: a.status === 'wrong' ? 1 : 0, at: r.submitted_at || '' });
    });
  });
  return out;
}

export const W_WEIGHT: Record<Grade, number> = { ok: 0, part: 0.5, no: 1 };

/* the graded questions of Subject Care written exams (ws:...); subOf maps an id to its subject and subtopic */
export function writtenAttempts(grades: WrittenGrade[], subOf: Map<string, Scope>): Attempt[] {
  const out: Attempt[] = [];
  grades.forEach(g => {
    if (!g.exam || !g.exam.startsWith(W_SCOPE) || !(g.grade in W_WEIGHT)) return;
    const sc = wScopeOf(g.exam);
    if (!sc) return;
    const at = subOf.get(g.id) || (sc.sub !== null ? { topic: sc.topic, sub: sc.sub } : null);
    if (!at) return;
    out.push({ id: g.id, topic: at.topic, sub: at.sub, wrong: W_WEIGHT[g.grade], at: g.at || '' });
  });
  return out;
}

/* the subjects whose written files are needed to place the graded ids: the exam's subject and the id's own */
export function writtenTopicsOf(grades: WrittenGrade[], topicOf: Map<string, string> | undefined): string[] {
  const s = new Set<string>();
  grades.forEach(g => {
    const sc = g.exam && g.exam.startsWith(W_SCOPE) ? wScopeOf(g.exam) : null;
    if (!sc) return;
    s.add(sc.topic);
    const t = topicOf?.get(g.id);
    if (t) s.add(t);
  });
  return [...s].sort();
}

/* 8 -> "8", 2.5 -> "2.5" */
export const fmtWrong = (n: number): string => (Number.isInteger(n) ? String(n) : n.toFixed(1));

export const weakLine = (r: WeakRow): string =>
  `${fmtWrong(r.wrong)} wrong of ${r.answered} answered (${r.pct}%) · still wrong ${r.stillWrong.length} · fixed ${r.fixed.length}`;
