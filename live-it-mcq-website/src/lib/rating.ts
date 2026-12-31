import type { Memo, Result, WrittenResult } from '../state/types';

/* The rating system. Every exam has its own rating (its difficulty) and pays points into the user's rating.

   The rating is worked out from the saved results and the reading-mode "memorized" marks every time, oldest first, and is
   stored nowhere: it covers the exams taken before the feature existed, is the same on every device, and cannot drift from
   the history. Deleting a result or taking a mark back therefore takes its points back too.

   1. Exam rating: 700 + 195 per doubling of the size from 5 questions, + up to 260 for mixed subjects, + 150 for a
      written exam, - up to 400 for questions already answered correctly before. A 20 question subtopic is about 1090,
      a full 100 question job exam about 1800.
   2. Expected score: 1 / (1 + 10 ^ ((exam rating - your rating) / 800)), the Elo curve: the harder the exam is for you,
      the less is expected.
   3. Points: K x (score - expected). K grows with the exam size (20 questions: 80, 100: 133), counts double fading to
      normal over the first five exams, and counts only the share of questions not yet answered correctly in an exam, so
      retaking a solved exam pays nothing. A gain grows 5 % per day of the streak (30 %
      at most); a loss is halved, so taking an exam is never a bad bet. Reaching the target (50 % or more) pays at least 1.
   4. Memorizing: marking a question memorized pays 1 point, at most 20 a day and at most 100 between two
      rated exams with something new in them. So
      reading always moves the rating a little, and an exam has to confirm it before reading pays on. A question already
      answered correctly in an exam pays nothing. A question has one mark, the latest: marking it again never pays twice. */

export const RANKS = [
  { key: 'newbie', name: 'Newbie', from: 0 },
  { key: 'pupil', name: 'Pupil', from: 400 },
  { key: 'specialist', name: 'Specialist', from: 800 },
  { key: 'expert', name: 'Expert', from: 1200 },
  { key: 'cm', name: 'Candidate Master', from: 1600 },
  { key: 'master', name: 'Master', from: 1900 },
  { key: 'im', name: 'International Master', from: 2200 },
  { key: 'gm', name: 'Grandmaster', from: 2400 },
  { key: 'igm', name: 'International Grandmaster', from: 2600 },
  { key: 'lgm', name: 'Legendary Grandmaster', from: 3000 },
  { key: 'tourist', name: 'Tourist', from: 3400 },
] as const;
export type Rank = (typeof RANKS)[number];
export type RankKey = Rank['key'];

export const rankOf = (rating: number): Rank => {
  let r: Rank = RANKS[0];
  for (const x of RANKS) if (rating >= x.from) r = x;
  return r;
};
export const rankIndex = (key: RankKey): number => RANKS.findIndex(r => r.key === key);
export const nextRank = (rating: number): Rank | null => RANKS.find(r => r.from > rating) ?? null;

const SCALE = 800;
const PLACEMENT = 5;
/* a written question is worth this many MCQs when sizes are compared */
const WRITTEN_SIZE = 4;

const clamp = (x: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, x));

export interface ExamShape {
  /* questions; a written question counts as four */
  questions: number;
  /* different subjects among them */
  topics: number;
  written?: boolean;
  /* 0 to 1: the share not yet answered correctly in an earlier exam */
  fresh?: number;
}

const sizeOf = (s: ExamShape) => Math.max(1, s.questions * (s.written ? WRITTEN_SIZE : 1));

export function examRating(s: ExamShape): number {
  const size = 195 * Math.log2(sizeOf(s) / 5);
  const mixed = Math.min(260, 80 * Math.log2(Math.max(1, s.topics)));
  const repeat = 400 * (1 - clamp(s.fresh ?? 1, 0, 1));
  return Math.round(clamp(700 + size + mixed + (s.written ? 150 : 0) - repeat, 100, 2200));
}

export const expectedScore = (rating: number, exam: number): number => 1 / (1 + 10 ** ((exam - rating) / SCALE));

/* the weight of an exam, before the streak: `before` = rated exams taken so far */
function weight(s: ExamShape, before: number): number {
  const n = sizeOf(s);
  const placement = 1 + Math.max(0, PLACEMENT - before) / PLACEMENT;
  return (160 * n / (n + 20)) * placement * clamp(s.fresh ?? 1, 0, 1);
}

/* the gain factor of a day streak: day 1 none, then 5 % a day up to 30 % */
export const streakBonus = (days: number): number => 1 + 0.05 * clamp(days - 1, 0, 6);

/* the points for a score (0 to 1) */
export function pointsFor(rating: number, s: ExamShape, score: number, opt: { before: number; streak: number; cut: number }): number {
  const got = clamp(score, 0, 1);
  const raw = weight(s, opt.before) * (got - expectedScore(rating, examRating(s)));
  const pts = Math.round(raw >= 0 ? raw * streakBonus(opt.streak) : raw / 2);
  /* the 1 point minimum needs a real pass (50 % even when the user's target is lower) and something new in the exam */
  const least = got * 100 >= Math.max(opt.cut, 50) && s.fresh !== 0 ? 1 : -Math.floor(rating);
  return Math.max(pts, least) || 0;
}

/* what a full score would pay, shown while the exam runs */
export const maxPoints = (rating: number, s: ExamShape, before: number, streak: number): number =>
  pointsFor(rating, s, 1, { before, streak, cut: 0 });

/* the points of one mark, the most in a day, and the most between two rated exams (a retake of solved questions only
   does not count as one here, or it would reopen the limit for nothing) */
export const MEMO_POINT = 1;
export const MEMO_DAY = 20;
export const MEMO_BETWEEN = 100;

export interface MemoPoints {
  /* all points earned with marks */
  points: number;
  /* the points earned with marks today */
  today: number;
  /* the points marks can still earn now, and which limit is met when that is 0 */
  left: number;
  limit: 'day' | 'exam' | null;
}

/* one point of the rating graph: a rated exam, or the marks of one day that paid (split when an exam comes between them) */
export interface RatingStep {
  kind: 'exam' | 'memo';
  at: string;
  /* the exam's title; '' for marks */
  title: string;
  /* the marks that paid; 0 for an exam */
  marks: number;
  delta: number;
  after: number;
}

export interface RatingEntry {
  file: string;
  kind: 'mcq' | 'written';
  title: string;
  at: string;
  /* false: nothing was answered, so the exam did not count */
  rated: boolean;
  exam: number;
  /* 0 to 1 */
  score: number;
  expected: number;
  fresh: number;
  /* consecutive days with a rated exam, this one included */
  streak: number;
  before: number;
  delta: number;
  after: number;
  /* the rank reached for the first time with this exam */
  promoted: Rank | null;
}

export interface Rating {
  rating: number;
  max: number;
  rank: Rank;
  maxRank: Rank;
  next: Rank | null;
  /* 0 to 1 of the way from this rank to the next (1 at the top) */
  progress: number;
  /* rated exams */
  exams: number;
  /* whether anything has paid points or counted yet: a rated exam or a mark (before that no rating is shown) */
  started: boolean;
  memo: MemoPoints;
  /* the streak still alive today (0 when neither today nor yesterday has a rated exam) */
  streak: number;
  /* whether a rated exam was taken today */
  today: boolean;
  /* every exam, oldest first; marks between two exams move the rating too, so `before` can be above the last `after` */
  entries: RatingEntry[];
  /* everything that moved the rating, oldest first */
  steps: RatingStep[];
  byFile: Map<string, RatingEntry>;
  /* the ids answered correctly in an exam so far (the questions that are no longer fresh) */
  known: Set<string>;
}

/* a day number in the user's own time zone */
const dayOf = (t: Date): number => Math.floor((t.getTime() - t.getTimezoneOffset() * 60_000) / 86_400_000);

type Item = { r: Result; kind: 'mcq' } | { r: WrittenResult; kind: 'written' };

/* the marks that are on, oldest first */
const marksOf = (memo: Memo | null | undefined): { id: string; t: number }[] => Object.entries(memo || {})
  .filter(([, sec]) => sec > 0).map(([id, sec]) => ({ id, t: sec * 1000 })).sort((a, b) => a.t - b.t || (a.id < b.id ? -1 : 1));

export function computeRating(results: Result[], writtenResults: WrittenResult[], cut: number, now: Date = new Date(), memo: Memo | null = null): Rating {
  const items: (Item & { t: number })[] = [
    ...results.map(r => ({ r, kind: 'mcq' as const, t: Date.parse(r.submitted_at) })),
    ...writtenResults.map(r => ({ r, kind: 'written' as const, t: Date.parse(r.submitted_at) })),
  ].filter(x => Number.isFinite(x.t));
  items.sort((a, b) => a.t - b.t || (a.r.file < b.r.file ? -1 : a.r.file > b.r.file ? 1 : 0));

  const known = new Set<string>();
  const entries: RatingEntry[] = [];
  const steps: RatingStep[] = [];
  let rating = 0, max = 0, exams = 0, streak = 0, lastDay = -Infinity;

  const today = dayOf(now), marks = marksOf(memo);
  let at = 0, memoPoints = 0, sinceExam = 0, memoDay = -Infinity, onDay = 0, memoToday = 0, open: RatingStep | null = null;
  /* pays the marks made before time t */
  const payMarks = (t: number) => {
    for (; at < marks.length && marks[at].t < t; at++) {
      const m = marks[at], day = dayOf(new Date(m.t));
      if (day !== memoDay) { memoDay = day; onDay = 0; open = null; }
      if (known.has(m.id) || onDay >= MEMO_DAY || sinceExam >= MEMO_BETWEEN) continue;
      onDay += MEMO_POINT;
      if (day === today) memoToday += MEMO_POINT;
      sinceExam += MEMO_POINT;
      memoPoints += MEMO_POINT;
      rating += MEMO_POINT;
      max = Math.max(max, rating);
      if (!open) steps.push(open = { kind: 'memo', at: '', title: '', marks: 0, delta: 0, after: 0 });
      open.at = new Date(m.t).toISOString();
      open.marks++;
      open.delta += MEMO_POINT;
      open.after = rating;
    }
  };

  for (const it of items) {
    payMarks(it.t);
    const answers = it.r.answers || [];
    const right = it.kind === 'mcq'
      ? it.r.answers.filter(a => a.status === 'correct') : it.r.answers.filter(a => a.grade === 'ok');
    const tried = it.kind === 'mcq'
      ? it.r.answers.some(a => a.status === 'correct' || a.status === 'wrong') : it.r.answers.some(a => a.got > 0);
    const score = it.r.max_score > 0 && Number.isFinite(it.r.score) ? clamp(it.r.score / it.r.max_score, 0, 1) : 0;
    const fresh = answers.length ? answers.filter(a => !known.has(a.id)).length / answers.length : 1;
    const shape: ExamShape = { questions: answers.length, topics: new Set(answers.map(a => a.topic)).size, written: it.kind === 'written', fresh };
    const exam = examRating(shape);
    const rated = tried && it.r.max_score > 0;
    const before = rating;
    let delta = 0, promoted: Rank | null = null;
    const expected = expectedScore(before, exam);
    if (rated) {
      const day = dayOf(new Date(it.t));
      if (day !== lastDay) streak = day === lastDay + 1 ? streak + 1 : 1;
      lastDay = day;
      delta = pointsFor(before, shape, score, { before: exams, streak, cut });
      rating = before + delta;
      exams++;
      if (rating > max) {
        if (rankOf(rating) !== rankOf(max)) promoted = rankOf(rating);
        max = rating;
      }
      right.forEach(a => known.add(a.id));
      if (fresh > 0) sinceExam = 0;
      open = null;
      steps.push({ kind: 'exam', at: it.r.submitted_at, title: it.r.exam_title, marks: 0, delta, after: rating });
    }
    entries.push({ file: it.r.file, kind: it.kind, title: it.r.exam_title, at: it.r.submitted_at, rated, exam, score, expected, fresh, streak, before, delta, after: rating, promoted });
  }
  payMarks(Infinity);
  const dayLeft = MEMO_DAY - memoToday, examLeft = MEMO_BETWEEN - sinceExam;
  const rank = rankOf(rating), next = nextRank(rating);
  return {
    rating, max, rank, maxRank: rankOf(max), next, progress: next ? (rating - rank.from) / (next.from - rank.from) : 1, exams,
    started: exams > 0 || memoPoints > 0,
    memo: { points: memoPoints, today: memoToday, left: Math.min(dayLeft, examLeft), limit: examLeft <= 0 ? 'exam' : dayLeft <= 0 ? 'day' : null },
    steps,
    streak: lastDay === today || lastDay === today - 1 ? streak : 0, today: lastDay === today, entries,
    byFile: new Map(entries.map(e => [e.file, e])), known,
  };
}
