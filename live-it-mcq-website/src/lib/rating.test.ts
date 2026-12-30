/// <reference types="node" />
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { cleanProgress } from '../state/clean';
import type { Result, WrittenResult } from '../state/types';
import { computeRating, examRating, expectedScore, maxPoints, nextRank, pointsFor, rankIndex, rankOf, RANKS, streakBonus, type Rating } from './rating';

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
