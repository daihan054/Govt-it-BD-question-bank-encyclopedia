/// <reference types="node" />
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { cleanProgress } from '../state/clean';
import type { Memo, Result, WrittenResult } from '../state/types';
import { computeRating, examRating, expectedScore, maxPoints, MEMO_BETWEEN, MEMO_DAY, nextRank, pointsFor, rankIndex, rankOf, RANKS, streakBonus, type Rating } from './rating';

process.env.TZ = 'Asia/Dhaka';

const CUT = 50, DAY = 86_400_000;
/* noon in Dhaka on day 0 */
const T0 = Date.UTC(2026, 0, 1, 6);
const at = (day: number, ms = 0) => new Date(T0 + day * DAY + ms).toISOString();
const NOW = new Date(T0);

interface Opt { n?: number; right?: number; wrong?: number; topics?: number; score?: number; max?: number; ids?: string; at?: string }
/* an MCQ result: the first `right` answers correct, then `wrong` wrong, the rest skipped */
function mcq(file: string, day: number, o: Opt = {}): Result {
  const { n = 20, right = 0, wrong = n - right, topics = 1, ids = file } = o;
  const answers = Array.from({ length: n }, (_, i) => ({
    id: `${ids}-${i}`, n: i + 1, topic: `t${i % topics}`, chosen: 0, correct_idx: 0,
    status: i < right ? 'correct' as const : i < right + wrong ? 'wrong' as const : 'skipped' as const,
  }));
  return {
    exam_id: 'e', exam_title: `Exam ${file}`, submitted_at: o.at ?? at(day), time_used_sec: 1, time_limit_sec: 1, auto_submitted: false,
    marks: { correct: 1, wrong: 0 }, score: o.score ?? right, max_score: o.max ?? n, correct: right, wrong, skipped: n - right - wrong, answers, file,
  };
}
function written(file: string, day: number, got: number[], marks = 10): WrittenResult {
  return {
    exam_id: 'w', exam_title: `Written ${file}`, submitted_at: at(day), time_used_sec: 1, time_limit_sec: 1, per_question: 1, file,
    max_score: got.length * marks, score: got.reduce((a, b) => a + b, 0),
    answers: got.map((g, i) => ({ id: `${file}-${i}`, n: i + 1, topic: 't', q: 'q', marks, got: g, grade: g >= marks ? 'ok' : g > 0 ? 'part' : 'no' })),
  };
}
const rate = (rs: Result[], ws: WrittenResult[] = [], now = NOW) => computeRating(rs, ws, CUT, now);

/* what must hold for any input */
function sane(r: Rating, count: number) {
  assert.equal(r.entries.length, count);
  let rating = 0, max = 0;
  for (const e of r.entries) {
    for (const k of ['exam', 'score', 'expected', 'fresh', 'streak', 'before', 'delta', 'after'] as const) assert.ok(Number.isFinite(e[k]), `${e.file}: ${k} is ${e[k]}`);
    assert.ok(e.score >= 0 && e.score <= 1 && e.fresh >= 0 && e.fresh <= 1);
    assert.equal(e.before, rating);
    assert.equal(e.after, e.before + e.delta);
    assert.ok(e.after >= 0);
    rating = e.after;
    max = Math.max(max, rating);
  }
  assert.equal(r.rating, rating);
  assert.equal(r.max, max);
  assert.equal(r.exams, r.entries.filter(e => e.rated).length);
  assert.ok(r.progress >= 0 && r.progress <= 1);
}

/* the same numbers on every run */
function random(seed: number) {
  let s = seed;
  return () => (s = (s * 1664525 + 1013904223) >>> 0) / 2 ** 32;
}
/* one exam a day by someone who gets each question right with the chance p */
function career(exams: number, n: number, topics: number, p: number, seed = 1): Rating {
  const rnd = random(seed);
  return rate(Array.from({ length: exams }, (_, i) => {
    const right = Array.from({ length: n }, rnd).filter(x => x < p).length;
    return mcq(`r${i}.json`, i, { n, right, topics });
  }));
}

test('ranks: a rank starts exactly at its first point', () => {
  assert.equal(RANKS.length, 11);
  RANKS.forEach((r, i) => {
    assert.equal(rankOf(r.from), r);
    assert.equal(rankIndex(r.key), i);
    if (i) {
      assert.ok(r.from > RANKS[i - 1].from);
      assert.equal(rankOf(r.from - 1), RANKS[i - 1]);
      assert.equal(nextRank(r.from - 1), r);
    }
    assert.equal(nextRank(r.from), RANKS[i + 1] ?? null);
  });
  assert.equal(rankOf(99_999).key, 'tourist');
});

test('exam rating: grows with size and mixed subjects, falls with repeated questions, stays in range', () => {
  const sizes = [5, 10, 20, 50, 100, 200].map(questions => examRating({ questions, topics: 1 }));
  sizes.slice(1).forEach((r, i) => assert.ok(r > sizes[i]));
  assert.equal(examRating({ questions: 20, topics: 1 }), 1090);
  const mixed = [1, 2, 4, 8].map(topics => examRating({ questions: 50, topics }));
  mixed.slice(1).forEach((r, i) => assert.ok(r > mixed[i]));
  assert.equal(examRating({ questions: 50, topics: 40 }) - mixed[0], 260);
  const repeated = [1, 0.75, 0.5, 0].map(fresh => examRating({ questions: 50, topics: 1, fresh }));
  repeated.slice(1).forEach((r, i) => assert.ok(r < repeated[i]));
  assert.equal(repeated[0] - repeated[3], 400);
  /* a written question counts as four, and the exam pays 150 more */
  assert.equal(examRating({ questions: 5, topics: 1, written: true }), examRating({ questions: 20, topics: 1 }) + 150);
  for (const questions of [0, 1, 20_000]) for (const topics of [0, 1, 500]) for (const fresh of [0, 1]) {
    const r = examRating({ questions, topics, fresh });
    assert.ok(r >= 100 && r <= 2200, String(r));
  }
});

test('expected score: half against an equal exam, less against a harder one', () => {
  assert.equal(expectedScore(1500, 1500), 0.5);
  assert.ok(expectedScore(1500, 1800) < 0.5 && expectedScore(1500, 1200) > 0.5);
});

test('no exam yet', () => {
  const r = rate([]);
  sane(r, 0);
  assert.deepEqual([r.rating, r.max, r.rank.key, r.next?.key, r.progress, r.exams, r.streak, r.today, r.known.size], [0, 0, 'newbie', 'pupil', 0, 0, 0, false, 0]);
});

test('the order of the saved lists does not matter; exams at the same time go by file name', () => {
  const rs = [mcq('a.json', 0, { right: 18 }), mcq('b.json', 1, { right: 4 }), mcq('c.json', 1, { right: 15, ids: 'a.json' }), mcq('d.json', 3, { n: 50, right: 30, topics: 5 })];
  const ws = [written('w.json', 1, [10, 5, 0]), written('v.json', 4, [8, 8])];
  const want = rate(rs, ws);
  sane(want, 6);
  assert.deepEqual(want.entries.map(e => e.file), ['a.json', 'b.json', 'c.json', 'w.json', 'd.json', 'v.json']);
  assert.deepEqual(rate(rs.slice().reverse(), ws.slice().reverse()), want);
  assert.deepEqual(rate([rs[2], rs[0], rs[3], rs[1]], ws), want);
  assert.equal(want.byFile.get('d.json'), want.entries[4]);
});

test('the lists given are not changed', () => {
  const rs = [mcq('b.json', 1, { right: 9 }), mcq('a.json', 0, { right: 9 })], copy = structuredClone(rs);
  rate(rs);
  assert.deepEqual(rs, copy);
});

test('placement: the first five exams weigh double fading to normal', () => {
  const s = { questions: 20, topics: 1 }, gain = (before: number) => pointsFor(600, s, 1, { before, streak: 1, cut: CUT });
  const gains = [0, 1, 2, 3, 4, 5].map(gain);
  gains.slice(1).forEach((g, i) => assert.ok(g < gains[i]));
  assert.ok(Math.abs(gains[0] - 2 * gains[5]) <= 1);
  assert.equal(gain(6), gains[5]);
  const first = rate([mcq('a.json', 0, { right: 20 })]).entries[0];
  assert.equal(first.delta, maxPoints(0, { questions: 20, topics: 1, fresh: 1 }, 0, 1));
  assert.ok(first.delta > 100);
});

test('streak: a gain grows 5 % a day up to 30 %, a loss does not', () => {
  assert.deepEqual([0, 1, 2, 7, 30].map(streakBonus), [1, 1, 1.05, 1.3, 1.3]);
  const s = { questions: 100, topics: 1 };
  assert.ok(pointsFor(900, s, 1, { before: 9, streak: 7, cut: CUT }) > pointsFor(900, s, 1, { before: 9, streak: 1, cut: CUT }));
  assert.equal(pointsFor(1900, s, 0, { before: 9, streak: 7, cut: CUT }), pointsFor(1900, s, 0, { before: 9, streak: 1, cut: CUT }));
});

test('streak: days are the days of the user\'s own time zone', () => {
  /* 23:30 and 00:30 in Dhaka are two days, though one UTC day; 00:30 and 23:30 of one Dhaka day are one, though two UTC days */
  const late = '2026-01-10T17:30:00.000Z', early = '2026-01-10T18:30:00.000Z', sameDay = '2026-01-11T17:30:00.000Z';
  const r = rate([mcq('a.json', 0, { right: 10, at: late }), mcq('b.json', 0, { right: 10, at: early }), mcq('c.json', 0, { right: 10, at: sameDay })]);
  assert.deepEqual(r.entries.map(e => e.streak), [1, 2, 2]);
  const gap = rate([0, 1, 2, 4, 5].map(d => mcq(`d${d}.json`, d, { right: 10 })));
  assert.deepEqual(gap.entries.map(e => e.streak), [1, 2, 3, 1, 2]);
});

test('streak: alive today and yesterday, broken after that', () => {
  const rs = [0, 1, 2].map(d => mcq(`d${d}.json`, d, { right: 10 }));
  const on = (iso: string) => { const r = rate(rs, [], new Date(iso)); return [r.streak, r.today]; };
  assert.deepEqual(on(at(2)), [3, true]);
  assert.deepEqual(on('2026-01-03T17:59:00.000Z'), [3, true]);
  assert.deepEqual(on('2026-01-03T18:00:00.000Z'), [3, false]);
  assert.deepEqual(on('2026-01-04T17:59:00.000Z'), [3, false]);
  assert.deepEqual(on('2026-01-04T18:00:00.000Z'), [0, false]);
});

test('a loss is half of the full loss', () => {
  const s = { questions: 100, topics: 1 }, rating = 1900;
  const full = (160 * 100 / 120) * (0 - expectedScore(rating, examRating(s)));
  assert.equal(pointsFor(rating, s, 0, { before: 9, streak: 1, cut: CUT }), Math.round(full / 2));
});

test('the rating never goes below 0', () => {
  const r = rate([mcq('a.json', 0, { right: 4 }), ...Array.from({ length: 40 }, (_, i) => mcq(`z${i}.json`, i + 1, { right: 0 }))]);
  sane(r, 41);
  assert.equal(r.rating, 0);
  assert.equal(r.rank.key, 'newbie');
});

test('reaching the target always pays at least 1, even far above the exam', () => {
  const s = { questions: 5, topics: 1 };
  assert.equal(pointsFor(3400, s, 0.5, { before: 9, streak: 1, cut: CUT }), 1);
  assert.ok(pointsFor(3400, s, 0.49, { before: 9, streak: 1, cut: CUT }) < 0);
  /* with no target a score of 0 is still not a pass */
  assert.ok(pointsFor(1000, s, 0, { before: 9, streak: 1, cut: 0 }) < 0);
});

test('an exam with nothing answered is not rated and leaves the streak and the placement alone', () => {
  const a = mcq('a.json', 0, { right: 15 }), c = mcq('c.json', 2, { right: 15 });
  const blank = mcq('b.json', 1, { right: 0, wrong: 0 });
  const r = rate([a, blank, c]);
  sane(r, 3);
  const b = r.byFile.get('b.json');
  assert.deepEqual([b?.rated, b?.delta, b?.promoted], [false, 0, null]);
  assert.equal(r.exams, 2);
  assert.equal(r.byFile.get('c.json')?.streak, 1);
  assert.deepEqual(r.byFile.get('c.json'), rate([a, c]).byFile.get('c.json'));
  assert.deepEqual([rate([blank], [], new Date(at(1))).streak, rate([blank], [], new Date(at(1))).today], [0, false]);
  assert.equal(rate([], [written('w.json', 0, [0, 0])]).entries[0].rated, false);
  assert.equal(rate([], [written('w.json', 0, [0, 4])]).entries[0].rated, true);
});

test('a negative score counts as 0', () => {
  const start = mcq('a.json', 0, { n: 100, right: 100 });
  const neg = rate([start, mcq('b.json', 1, { score: -5 })]), zero = rate([start, mcq('b.json', 1, { score: 0 })]);
  sane(neg, 2);
  assert.equal(neg.entries[1].score, 0);
  assert.ok(neg.entries[1].delta < 0);
  assert.equal(neg.rating, zero.rating);
});

test('max_score 0 is not rated; a score over the maximum counts as full', () => {
  const r = rate([mcq('a.json', 0, { right: 5, max: 0 }), mcq('b.json', 1, { right: 5, max: -20 }), mcq('c.json', 2, { right: 20, score: 900 })]);
  sane(r, 3);
  assert.deepEqual(r.entries.map(e => [e.rated, e.score]), [[false, 0], [false, 0], [true, 1]]);
});

test('odd data that cleanProgress lets through never gives NaN or throws', () => {
  const T = '2026-01-01T06:00:00.000Z';
  const odd = [
    { file: 'a.json', submitted_at: T, answers: [] },
    { file: 'b.json', submitted_at: T, answers: [{}] },
    { file: 'c.json', submitted_at: T, answers: [{ status: 'correct' }, { id: null, topic: null, status: null }], score: null, max_score: null },
    { file: 'd.json', submitted_at: T, answers: [{ id: 'x', status: 'correct' }], max_score: 1 },
    { file: 'e.json', submitted_at: T, answers: [{ id: 'x', status: 'correct', got: 3 }], score: 1 },
    { file: 'f.json', submitted_at: T, answers: [{ id: 'x', status: 'strange', grade: 'odd' }], score: 1, max_score: 1 },
    { file: 'g.json', submitted_at: T, answers: [{ status: 'wrong', got: 2 }], score: 1e308, max_score: 5e-324 },
    { file: 'h.json', submitted_at: T, answers: [{ status: 'wrong', got: -2 }], score: -1e308, max_score: 1e308 },
    { file: 'i.json', submitted_at: T, answers: [], score: 5, max_score: 10 },
    /* dates Date.parse reads: no time, no zone, far away, the last one there is */
    ...['2026-01-02', '2026-01-02 10:00', '1', 'Jan 5 2026', '-000001-01-01T00:00:00Z', '+275760-09-13T00:00:00.000Z'].map((submitted_at, i) =>
      ({ file: `t${i}.json`, submitted_at, answers: [{ id: `t${i}`, topic: 't', status: 'correct', got: 1, grade: 'ok' }], score: 1, max_score: 1 })),
  ];
  const p = cleanProgress({ results: odd, writtenResults: odd.map(r => ({ ...r, file: `w-${r.file}` })) });
  assert.equal(p?.results?.length, odd.length);
  assert.equal(p?.writtenResults?.length, odd.length);
  const r = computeRating(p?.results as Result[], p?.writtenResults as WrittenResult[], CUT, NOW);
  sane(r, odd.length * 2);
  assert.ok(Number.isFinite(r.streak));
  /* a date the store never lets in is left out, not counted */
  sane(rate([mcq('bad.json', 0, { right: 9, at: 'never' })]), 0);
});

test('promotion: once per rank, not again after a drop and a climb back', () => {
  const up = (i: number, d: number) => mcq(`u${i}.json`, d, { n: 100, right: 100, topics: 8 });
  const down = (i: number, d: number) => mcq(`x${i}.json`, d, { n: 100, right: 0, topics: 8 });
  let d = 0;
  const rs = [
    ...Array.from({ length: 6 }, (_, i) => up(i, d++)), ...Array.from({ length: 30 }, (_, i) => down(i, d++)), ...Array.from({ length: 30 }, (_, i) => up(100 + i, d++)),
  ];
  const r = rate(rs);
  sane(r, rs.length);
  const ups = r.entries.filter(e => e.promoted), keys = ups.map(e => e.promoted?.key);
  assert.equal(new Set(keys).size, keys.length);
  for (const e of ups) assert.equal(e.promoted, rankOf(e.after));
  /* the test really drops below a rank it had and gets it back */
  const peak = r.entries[5].after, low = Math.min(...r.entries.slice(6, 36).map(e => e.after));
  assert.ok(rankIndex(rankOf(low).key) < rankIndex(rankOf(peak).key));
  assert.ok(r.rating > peak);
  const back = r.entries.slice(36).filter(e => e.after <= peak);
  assert.ok(back.length > 0 && back.every(e => !e.promoted));
  assert.equal(ups.at(-1)?.promoted, r.maxRank);
});

test('deleting a result equals never having taken it', () => {
  const rs = Array.from({ length: 12 }, (_, i) => mcq(`r${i}.json`, i, { n: 30, right: 10 + i, topics: 3, ids: i % 3 ? `r${i}` : 'same' }));
  const all = rate(rs);
  for (const gone of rs) {
    const left = rate(rs.filter(r => r.file !== gone.file)), never = rs.filter(r => r !== gone).reduce<Result[]>((a, r) => [r, ...a], []);
    assert.deepEqual(left, rate(never));
    assert.equal(left.byFile.has(gone.file), false);
    /* the exams before it keep their numbers */
    const i = rs.indexOf(gone);
    assert.deepEqual(left.entries.slice(0, i), all.entries.slice(0, i));
  }
  /* its questions are fresh again */
  const a = mcq('a.json', 0, { right: 20 }), b = mcq('b.json', 1, { right: 20, ids: 'a.json' });
  assert.equal(rate([a, b]).byFile.get('b.json')?.fresh, 0);
  assert.equal(rate([b]).byFile.get('b.json')?.fresh, 1);
});

test('only a correct answer makes a question known', () => {
  const r = rate([mcq('a.json', 0, { right: 5 }), mcq('b.json', 1, { right: 20, ids: 'a.json' })], [written('w.json', 2, [10, 5])]);
  assert.equal(r.entries[1].fresh, 0.75);
  assert.equal(r.known.has('w.json-0'), true);
  assert.equal(r.known.has('w.json-1'), false);
});

test('long run: a 60 % scorer on 20 question exams stays below Master', () => {
  for (const seed of [1, 2, 3]) {
    const r = career(1000, 20, 1, 0.6, seed);
    sane(r, 1000);
    assert.ok(r.max < 1900, `seed ${seed}: ${r.max}`);
    assert.ok(r.rating > 1000, `seed ${seed}: ${r.rating}`);
  }
});

test('long run: a 98 % scorer on 100 question mixed exams gets above Grandmaster', () => {
  for (const seed of [1, 2, 3]) {
    const r = career(60, 100, 10, 0.98, seed);
    sane(r, 60);
    assert.ok(r.rating > 2400, `seed ${seed}: ${r.rating}`);
  }
});

test('retaking the same exam gives little: 50 perfect retakes pay less than the first time', () => {
  for (const [n, topics] of [[5, 1], [20, 1], [100, 10]]) {
    const r = rate(Array.from({ length: 51 }, (_, i) => mcq(`r${String(i).padStart(2, '0')}.json`, i, { n, right: n, topics, ids: 'same' })));
    const first = r.entries[0].delta;
    assert.ok(r.rating - first < first, `${n} questions: first ${first}, retakes ${r.rating - first}`);
  }
});

test('20,000 results of 50 answers are rated in well under 2 seconds', () => {
  const rs = Array.from({ length: 20_000 }, (_, i) => mcq(`r${i}.json`, i / 10, { n: 50, right: i % 51, topics: 6, ids: `s${i % 160}` }));
  const t = performance.now();
  const r = rate(rs);
  const ms = performance.now() - t;
  assert.equal(r.entries.length, 20_000);
  assert.ok(ms < 2000, `${Math.round(ms)} ms`);
});

/* ---- memorized marks ---- */

/* `n` marks a second apart, from noon of the day; ids `<prefix>-0`, `<prefix>-1`, ... like the answers of mcq() */
const marks = (day: number, n: number, prefix = `m${day}`, sec = 0): Memo =>
  Object.fromEntries(Array.from({ length: n }, (_, i) => [`${prefix}-${i}`, T0 / 1000 + day * DAY / 1000 + sec + i]));
const unmark = (m: Memo, ...ids: string[]): Memo => ({ ...m, ...Object.fromEntries(ids.map(id => [id, -(Math.abs(m[id]) + 60)])) });
const rateMemo = (memo: Memo | null | undefined, rs: Result[] = [], day = 0, ws: WrittenResult[] = []) => computeRating(rs, ws, CUT, new Date(at(day, 3_600_000)), memo);

/* what must hold for any marks and exams: the steps are in order and add up to the rating, and the limits are kept */
function saneMemo(r: Rating) {
  let rating = 0, max = 0, time = -Infinity, since = 0, paid = 0;
  const perDay = new Map<string, number>();
  for (const s of r.steps) {
    assert.ok(Date.parse(s.at) >= time, `${s.at} is out of order`);
    time = Date.parse(s.at);
    rating += s.delta;
    max = Math.max(max, rating);
    assert.equal(s.after, rating);
    if (s.kind === 'exam') { since = 0; assert.equal(s.marks, 0); continue; }
    assert.ok(s.marks > 0 && s.delta === s.marks && s.title === '');
    const day = new Date(s.at).toDateString();
    perDay.set(day, (perDay.get(day) ?? 0) + s.marks);
    since += s.marks;
    paid += s.marks;
    assert.ok(since <= MEMO_BETWEEN && (perDay.get(day) ?? 0) <= MEMO_DAY);
  }
  assert.deepEqual([r.rating, r.max, r.memo.points], [rating, max, paid]);
  assert.deepEqual([r.rank, r.maxRank], [rankOf(rating), rankOf(max)]);
  const rated = r.entries.filter(e => e.rated);
  assert.deepEqual(r.steps.filter(s => s.kind === 'exam').map(s => [s.at, s.title, s.delta, s.after]), rated.map(e => [e.at, e.title, e.delta, e.after]));
  assert.equal(r.exams, rated.length);
  assert.equal(r.started, r.steps.length > 0);
  assert.ok(r.memo.left >= 0 && r.memo.left <= MEMO_DAY);
  assert.equal(r.memo.limit === null, r.memo.left > 0);
}

test('marks: 1 point each, with no exam needed', () => {
  const r = rateMemo(marks(0, 7));
  saneMemo(r);
  assert.deepEqual([r.rating, r.max, r.started, r.exams, r.entries.length], [7, 7, true, 0, 0]);
  assert.deepEqual(r.memo, { points: 7, today: 7, left: 13, limit: null });
  assert.deepEqual(r.steps, [{ kind: 'memo', at: at(0, 6000), title: '', marks: 7, delta: 7, after: 7 }]);
});

test('marks: 20 a day, and the next day opens again; marks over the limit are not paid later', () => {
  const today = rateMemo(marks(0, 50));
  saneMemo(today);
  assert.deepEqual(today.memo, { points: 20, today: 20, left: 0, limit: 'day' });
  assert.deepEqual(rateMemo(marks(0, 50), [], 1).memo, { points: 20, today: 0, left: 20, limit: null });
  const two = rateMemo({ ...marks(0, 50), ...marks(1, 3) }, [], 1);
  saneMemo(two);
  assert.deepEqual(two.memo, { points: 23, today: 3, left: 17, limit: null });
  assert.deepEqual(two.steps.map(s => s.marks), [20, 3]);
});

test('marks: a day is a day of the user\'s own time zone', () => {
  /* the same times as in the streak test: 23:30 is one Dhaka day; 00:30 and 23:30 are the next, though two UTC days */
  const from = (iso: string, p: string): Memo => Object.fromEntries(Array.from({ length: 15 }, (_, i) => [`${p}-${i}`, Date.parse(iso) / 1000 + i]));
  const memo = { ...from('2026-01-10T17:30:00.000Z', 'a'), ...from('2026-01-10T18:30:00.000Z', 'b'), ...from('2026-01-11T17:30:00.000Z', 'c') };
  const on = (iso: string) => computeRating([], [], CUT, new Date(iso), memo);
  const r = on('2026-01-11T17:59:00.000Z');
  saneMemo(r);
  assert.deepEqual(r.steps.map(s => s.marks), [15, 20]);
  assert.deepEqual(r.memo, { points: 35, today: 20, left: 0, limit: 'day' });
  assert.deepEqual(on('2026-01-11T18:00:00.000Z').memo, { points: 35, today: 0, left: 20, limit: null });
});

test('marks: 100 between two rated exams; a rated exam opens the next 100, an unrated one does not', () => {
  const memo = Object.assign({}, ...Array.from({ length: 8 }, (_, d) => marks(d, 20))) as Memo;
  const none = rateMemo(memo, [], 7);
  saneMemo(none);
  assert.deepEqual(none.memo, { points: 100, today: 0, left: 0, limit: 'exam' });
  const blank = rateMemo(memo, [mcq('blank.json', 5, { right: 0, wrong: 0, at: at(5, -1000) })], 7);
  saneMemo(blank);
  assert.deepEqual(blank.memo, none.memo);
  assert.equal(blank.steps.length, 5);
  const exam = rateMemo(memo, [mcq('a.json', 6, { right: 10, at: at(6, -1000) })], 7);
  saneMemo(exam);
  assert.deepEqual(exam.memo, { points: 140, today: 20, left: 0, limit: 'day' });
  assert.deepEqual(exam.steps.map(s => s.kind), ['memo', 'memo', 'memo', 'memo', 'memo', 'exam', 'memo', 'memo']);
  /* a written exam opens it too, and a mark made at the time of an exam counts after it */
  const same = rateMemo(memo, [], 7, [written('w.json', 7, [10, 5])]);
  saneMemo(same);
  /* the first mark of day 7 has the exam's own time and comes after it */
  assert.deepEqual([same.memo.points, same.steps.at(-2)?.kind], [120, 'exam']);
});

test('marks: the limit of 100 can leave less than a day, and wins when both are met', () => {
  const days = (last: number) => rateMemo({ ...marks(0, 20), ...marks(1, 20), ...marks(2, 20), ...marks(3, 20), ...marks(4, 15), ...marks(5, last) }, [], 5).memo;
  assert.deepEqual(days(0), { points: 95, today: 0, left: 5, limit: null });
  assert.deepEqual(days(4), { points: 99, today: 4, left: 1, limit: null });
  assert.deepEqual(days(20), { points: 100, today: 5, left: 0, limit: 'exam' });
  const both = rateMemo(Object.assign({}, ...[0, 1, 2, 3, 4].map(d => marks(d, 20))) as Memo, [], 4).memo;
  assert.deepEqual(both, { points: 100, today: 20, left: 0, limit: 'exam' });
});

test('marks: an exam does not give the day a second 20, and splits the day into two steps', () => {
  const memo = { ...marks(0, 12, 'a'), ...marks(0, 12, 'b', 1800) };
  const r = rateMemo(memo, [mcq('x.json', 0, { right: 12, at: at(0, 600_000) })]);
  saneMemo(r);
  assert.deepEqual(r.steps.map(s => [s.kind, s.marks]), [['memo', 12], ['exam', 0], ['memo', 8]]);
  assert.deepEqual(r.memo, { points: 20, today: 20, left: 0, limit: 'day' });
  assert.equal(r.entries[0].before, 12);
  /* an unrated exam does not split it */
  assert.deepEqual(rateMemo(memo, [mcq('x.json', 0, { right: 0, wrong: 0, at: at(0, 600_000) })]).steps.map(s => s.marks), [20]);
});

test('marks: a question already answered right in an exam pays nothing and uses up no limit; a wrong or skipped one pays', () => {
  const exam = mcq('a.json', 0, { n: 30, right: 25, wrong: 3 }), alone = rateMemo(null, [exam], 1);
  const known = rateMemo(marks(1, 25, 'a.json'), [exam], 1);
  saneMemo(known);
  assert.deepEqual([known.rating, known.steps.length, known.memo], [alone.rating, 1, { points: 0, today: 0, left: 20, limit: null }]);
  const all = rateMemo({ ...marks(1, 30, 'a.json'), ...marks(1, 2, 'new', 60) }, [exam], 1);
  saneMemo(all);
  assert.deepEqual(all.memo, { points: 7, today: 7, left: 13, limit: null });
  /* written: only full marks make a question known */
  const w = rateMemo(marks(1, 3, 'w.json'), [], 1, [written('w.json', 0, [10, 5, 0])]);
  assert.equal(w.memo.points, 2);
});

test('marks: a question marked first and answered right later keeps its point, and is still fresh in that exam', () => {
  const r = rateMemo(marks(0, 5, 'a.json'), [mcq('a.json', 1, { right: 20 })], 1);
  saneMemo(r);
  assert.equal(r.memo.points, 5);
  assert.equal(r.entries[0].fresh, 1);
  assert.deepEqual([...r.known].length, 20);
});

test('marks: unmarking takes the point back, marking again counts once at the new time', () => {
  const memo = marks(0, 5), off = unmark(memo, 'm0-2');
  assert.equal(rateMemo(off).rating, 4);
  saneMemo(rateMemo(off));
  const again = { ...off, 'm0-2': T0 / 1000 + DAY / 1000 };
  const r = rateMemo(again, [], 1);
  saneMemo(r);
  assert.deepEqual([r.rating, r.memo.today, r.steps.map(s => s.marks)], [5, 1, [4, 1]]);
  /* all off is as if nothing had happened */
  assert.deepEqual(rateMemo(unmark(memo, ...Object.keys(memo))), rateMemo(null));
  /* over the day's limit another mark of that day takes the free place */
  assert.equal(rateMemo(unmark(marks(0, 21), 'm0-0')).rating, 20);
  assert.equal(rateMemo(unmark(marks(0, 21), 'm0-0', 'm0-1')).rating, 19);
});

test('marks: they are no exam: not in entries, the streak, today or the placement', () => {
  const memo = { ...marks(0, 20), ...marks(1, 20), ...marks(2, 20) };
  const only = rateMemo(memo, [], 2);
  assert.deepEqual([only.exams, only.streak, only.today, only.entries.length, only.byFile.size, only.known.size], [0, 0, false, 0, 0, 0]);
  /* exams on day 0 and 3, marks on the days between: no streak across the gap, and the second exam is the second */
  const rs = [mcq('a.json', 0, { right: 15, at: at(0, 1_800_000) }), mcq('b.json', 3, { right: 15 })];
  const r = rateMemo(memo, rs, 3), plain = rateMemo(null, rs, 3);
  saneMemo(r);
  assert.deepEqual(r.entries.map(e => [e.streak, e.fresh, e.exam]), plain.entries.map(e => [e.streak, e.fresh, e.exam]));
  assert.deepEqual([r.streak, r.today, r.exams], [1, true, 2]);
  r.entries.forEach((e, before) => assert.equal(e.delta, pointsFor(e.before, { questions: 20, topics: 1, fresh: 1 }, 0.75, { before, streak: 1, cut: CUT })));
  assert.equal(r.entries[1].before, r.entries[0].after + 40);
});

test('marks: they raise the best rating, and a rank first reached with them is not given again to an exam', () => {
  /* the second exam ends less than 20 points below a rank */
  const start = mcq('0.json', 0, { n: 100, right: 100, at: at(0, -1000) });
  const n = Array.from({ length: 200 }, (_, i) => i + 5).find(k => {
    const x = rate([start, mcq('a.json', 0, { n: k, right: k })]);
    return x.next && x.next.from - x.rating <= 20 && x.next.from - x.rating > 1;
  });
  assert.ok(n);
  const a = mcq('a.json', 0, { n, right: n }), first = rate([start, a]), up = first.next, need = (up?.from ?? 0) - first.rating;
  const reached = rateMemo(marks(1, need), [start, a], 1);
  saneMemo(reached);
  assert.deepEqual([reached.rating, reached.max, reached.rank, reached.maxRank, reached.progress], [up?.from, up?.from, up, up, 0]);
  assert.equal(rateMemo(marks(1, need - 1), [start, a], 1).maxRank, first.rank);
  const b = mcq('b.json', 2, { n: 20, right: 20 });
  const after = rateMemo(marks(1, need), [start, a, b], 2), plain = rate([start, a, b]);
  saneMemo(after);
  assert.ok(after.entries[2].delta > 0);
  assert.deepEqual([after.entries[2].promoted, after.maxRank], [null, up]);
  assert.equal(plain.entries[2].promoted, up, 'without the marks the exam reaches it');
  /* one mark short: the exam is what reaches the rank */
  assert.equal(rateMemo(marks(1, need - 1), [start, a, b], 2).entries[2].promoted, up);
});

test('marks: no marks give exactly the result from before marks paid', () => {
  const rs = [mcq('a.json', 0, { right: 18 }), mcq('b.json', 1, { right: 4 }), mcq('c.json', 1, { right: 15, ids: 'a.json' }), mcq('d.json', 3, { n: 50, right: 30, topics: 5 })];
  const ws = [written('w.json', 1, [10, 5, 0]), written('v.json', 4, [8, 8])];
  const want = rate(rs, ws);
  for (const memo of [null, undefined, {}, { x: -5 }, unmark(marks(0, 30), ...Object.keys(marks(0, 30)))]) assert.deepEqual(computeRating(rs, ws, CUT, NOW, memo), want);
  saneMemo(want);
  assert.deepEqual(want.memo, { points: 0, today: 0, left: 20, limit: null });
  /* the numbers of the version before */
  assert.deepEqual(want.entries.map(e => e.after), [137, 158, 166, 204, 283, 316]);
  assert.equal(rateMemo(null).started, false);
  assert.equal(rateMemo(null, [mcq('blank.json', 0, { right: 0, wrong: 0 })]).started, false);
});

test('marks: the order of the saved marks does not matter, and the marks given are not changed', () => {
  const memo = { ...marks(0, 30), ...marks(1, 30), ...marks(0, 10, 'a.json', 5) }, copy = structuredClone(memo);
  const rs = [mcq('a.json', 0, { right: 9, at: at(0, 12_000) })], want = rateMemo(memo, rs, 1);
  saneMemo(want);
  assert.deepEqual(memo, copy);
  assert.deepEqual(rateMemo(Object.fromEntries(Object.entries(memo).reverse()), rs, 1), want);
});

test('marks: any mix of marks and exams keeps the steps and the limits right, and unmarking never raises the rating by itself', () => {
  for (let seed = 1; seed <= 40; seed++) {
    const rnd = random(seed), int = (n: number) => Math.floor(rnd() * n);
    const memo: Memo = {};
    for (let i = 0; i < 400; i++) memo[`s${int(4)}-${int(200)}`] = (rnd() < 0.8 ? 1 : -1) * (T0 / 1000 + int(20 * DAY / 1000));
    const rs = Array.from({ length: int(12) }, (_, i) => {
      const n = 5 + int(60), right = int(n + 1);
      return mcq(`r${i}.json`, 0, { n, right, wrong: rnd() < 0.3 ? 0 : n - right, ids: `s${int(4)}`, at: at(0, int(20 * DAY)) });
    });
    const r = rateMemo(memo, rs, 20);
    saneMemo(r);
    assert.equal(r.entries.length, rs.length);
    for (const id of Object.keys(memo).filter(k => memo[k] > 0).slice(0, 25)) {
      const x = rateMemo({ ...memo, [id]: -memo[id] }, rs, 20).rating;
      assert.ok(x <= r.rating, `seed ${seed}: ${id} off: ${r.rating} -> ${x}`);
    }
  }
});

test('marks: the largest times cleanProgress lets through do not throw', () => {
  const memo = cleanProgress({ memo: { aaaaaaaaaaaa: 1, bbbbbbbbbbbb: 1e11 - 1, cccccccccccc: -(1e11 - 1) } })?.memo;
  const r = rateMemo(memo);
  saneMemo(r);
  assert.equal(r.memo.points, 2);
});

test('50,000 marks over 2,000 exams are rated in well under a second', () => {
  const memo = Object.assign({}, ...Array.from({ length: 1000 }, (_, d) => marks(d, 50))) as Memo;
  const rs = Array.from({ length: 2000 }, (_, i) => mcq(`r${i}.json`, i / 2, { right: i % 21, ids: `s${i % 90}` }));
  const t = performance.now();
  const r = rateMemo(memo, rs, 999);
  const ms = performance.now() - t;
  saneMemo(r);
  assert.equal(r.memo.points, 20_000);
  assert.ok(ms < 1000, `${Math.round(ms)} ms`);
});

test('marks: a retake of solved questions only does not reopen the 100, and a mark dated tomorrow does not hide today', () => {
  const memo: Record<string, number> = {};
  const sec = (day: number, i: number) => Math.floor((T0 + day * DAY) / 1000) + i;
  for (let d = 1; d <= 7; d++) for (let i = 0; i < 20; i++) memo[`m${d}-${i}`] = sec(d, i);
  const first = mcq('a.json', 0, { right: 20, ids: 'q' }), later = new Date(T0 + 7 * DAY + 3_600_000);
  const run = (rs: Result[], m = memo) => computeRating(rs, [], CUT, later, m);
  assert.equal(run([first]).memo.points, 100);
  assert.equal(run([first, mcq('b.json', 5.5, { right: 20, ids: 'q' })]).memo.points, 100);
  assert.equal(run([first, mcq('b.json', 5.5, { right: 20 })]).memo.points, 140);
  const ahead = computeRating([], [], CUT, new Date(T0 + DAY + 3_600_000), Object.fromEntries([...Object.entries(memo).slice(0, 20), ['z', sec(2, 0)]]));
  assert.deepEqual([ahead.memo.today, ahead.memo.left, ahead.memo.limit], [20, 0, 'day']);
});
