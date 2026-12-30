/// <reference types="node" />
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { rng } from './exam';
import { allocate, answeredRight, clampCount, cleanDraft, countsOf, CUSTOM_DEFAULT, CUSTOM_MAX, customTitle, fitPicks, inPicks, pickCustom } from './customExam';

const sum = (r: Record<string, number>) => Object.values(r).reduce((a, b) => a + b, 0);
const at = (r: Record<string, number>, k: string) => r[k] ?? 0;
const pool = (prefix: string, n: number) => Array.from({ length: n }, (_, i) => ({ id: `${prefix}${i}`, topic: prefix }));

test('clampCount: inside 1..max, whole numbers, NaN -> 1', () => {
  assert.equal(clampCount(25, 200), 25);
  assert.equal(clampCount(1, 200), 1);
  assert.equal(clampCount(200, 200), 200);
  assert.equal(clampCount(0, 200), 1);
  assert.equal(clampCount(-7, 200), 1);
  assert.equal(clampCount(500, 200), 200);
  assert.equal(clampCount(21, 20), 20);
  assert.equal(clampCount(Number.NaN, 200), 1);
  assert.equal(clampCount(Number.POSITIVE_INFINITY, 20), 20);
  assert.equal(clampCount(Number.NEGATIVE_INFINITY, 20), 1);
  const d = clampCount(7.6, 200);
  assert.ok(Number.isInteger(d) && (d === 7 || d === 8), `7.6 -> ${d}`);
  assert.ok(Number.isInteger(clampCount(0.4, 200)) && clampCount(0.4, 200) === 1);
  assert.equal(clampCount(199.9, 200) <= 200, true);
  assert.equal(clampCount(5, 1), 1);
});

test('allocate mixed: proportional by pool size, largest remainder, sums to n', () => {
  // exact shares 3.5, 2.1, 1.4 -> floors 3, 2, 1 (6), the one left goes to the largest remainder (a)
  assert.deepEqual(allocate({ a: 50, b: 30, c: 20 }, 7, 'mixed'), { a: 4, b: 2, c: 1 });
  assert.deepEqual(allocate({ a: 50, b: 30, c: 20 }, 10, 'mixed'), { a: 5, b: 3, c: 2 });
  for (const n of [1, 3, 11, 37, 99, 100]) {
    const r = allocate({ a: 50, b: 30, c: 20 }, n, 'mixed');
    assert.equal(sum(r), n, `n=${n}`);
    assert.ok(at(r, 'a') <= 50 && at(r, 'b') <= 30 && at(r, 'c') <= 20);
    assert.ok(at(r, 'a') >= at(r, 'b') && at(r, 'b') >= at(r, 'c'), `bigger pool never gets less (n=${n})`);
  }
});

test('allocate equal: the same share each, the remainder spread one by one', () => {
  assert.deepEqual(allocate({ a: 10, b: 10, c: 10 }, 9, 'equal'), { a: 3, b: 3, c: 3 });
  const r = allocate({ a: 10, b: 40, c: 100 }, 10, 'equal');
  assert.equal(sum(r), 10);
  for (const k of ['a', 'b', 'c']) assert.ok(at(r, k) === 3 || at(r, k) === 4, `${k}: ${at(r, k)}`);
  assert.deepEqual(allocate({ a: 10, b: 40, c: 100 }, 9, 'equal'), { a: 3, b: 3, c: 3 });
});

test('allocate: a small pool is capped and passes its remainder to the others', () => {
  assert.deepEqual(allocate({ a: 2, b: 10, c: 10 }, 12, 'equal'), { a: 2, b: 5, c: 5 });
  const r = allocate({ a: 1, b: 3, c: 100 }, 30, 'equal');
  assert.deepEqual(r, { a: 1, b: 3, c: 26 });
  const m = allocate({ a: 1, b: 100 }, 50, 'mixed');
  assert.equal(sum(m), 50);
  assert.ok(at(m, 'a') <= 1 && at(m, 'b') <= 100);
  const z = allocate({ a: 0, b: 5 }, 4, 'equal');
  assert.deepEqual([at(z, 'a'), at(z, 'b')], [0, 4]);
  const zm = allocate({ a: 0, b: 5 }, 4, 'mixed');
  assert.deepEqual([at(zm, 'a'), at(zm, 'b')], [0, 4]);
});

test('allocate: n above the total gives every pool in full', () => {
  for (const split of ['mixed', 'equal'] as const) {
    const r = allocate({ a: 3, b: 4, c: 0 }, 100, split);
    assert.deepEqual([at(r, 'a'), at(r, 'b'), at(r, 'c')], [3, 4, 0], split);
    const e = allocate({ a: 3, b: 4 }, 7, split);
    assert.deepEqual([at(e, 'a'), at(e, 'b')], [3, 4], split);
  }
});

test('allocate: n = 0 and an empty avail give nothing', () => {
  for (const split of ['mixed', 'equal'] as const) {
    const r = allocate({ a: 5, b: 5 }, 0, split);
    assert.equal(sum(r), 0);
    assert.ok(Object.keys(r).every(k => k === 'a' || k === 'b'));
    assert.equal(sum(allocate({}, 10, split)), 0);
    assert.deepEqual(Object.keys(allocate({}, 10, split)), []);
  }
});

test('pickCustom: exact count, no duplicates, only from the pools', () => {
  const pools = { a: pool('a', 10), b: pool('b', 5), c: pool('c', 3) };
  const all = new Set(Object.values(pools).flat().map(q => q.id));
  for (const split of ['mixed', 'equal'] as const) {
    for (const n of [1, 6, 12, 18]) {
      const got = pickCustom(pools, n, split, null, rng(`${split}${n}`));
      assert.equal(got.length, n, `${split} n=${n}`);
      assert.equal(new Set(got.map(q => q.id)).size, n);
      assert.ok(got.every(q => all.has(q.id)));
    }
    assert.equal(pickCustom(pools, 999, split, null, rng('big')).length, 18);
    assert.deepEqual(pickCustom({}, 5, split, null, rng('e')), []);
  }
});

test('pickCustom: each subject gives what allocate() says', () => {
  const pools = { a: pool('a', 50), b: pool('b', 30), c: pool('c', 20) };
  const got = pickCustom(pools, 7, 'mixed', null, rng('alloc'));
  const per = (p: string) => got.filter(q => q.topic === p).length;
  assert.deepEqual([per('a'), per('b'), per('c')], [4, 2, 1]);
  const eq = pickCustom({ a: pool('a', 2), b: pool('b', 10), c: pool('c', 10) }, 12, 'equal', null, rng('eq'));
  const per2 = (p: string) => eq.filter(q => q.topic === p).length;
  assert.deepEqual([per2('a'), per2('b'), per2('c')], [2, 5, 5]);
});

test('pickCustom: prefer ids come first inside a subject when its share is smaller than the pool', () => {
  const pools = { a: pool('a', 10), b: pool('b', 10) };
  const prefer = new Set(['a3', 'a7', 'b1', 'zz']);
  for (const seed of ['1', '2', '3', '4', '5', '6']) {
    const got = pickCustom(pools, 4, 'equal', prefer, rng(seed)).map(q => q.id);
    assert.equal(got.length, 4);
    const fromA = got.filter(id => id.startsWith('a')).sort();
    const fromB = got.filter(id => id.startsWith('b'));
    assert.deepEqual(fromA, ['a3', 'a7']);
    assert.equal(fromB.length, 2);
    assert.ok(fromB.includes('b1'));
    assert.ok(!got.includes('zz'));
  }
  // more preferred than the share: all drawn from the preferred ones
  const many = new Set(['a0', 'a1', 'a2', 'a3', 'a4']);
  for (const seed of ['7', '8', '9']) {
    const got = pickCustom({ a: pool('a', 10) }, 3, 'mixed', many, rng(seed)).map(q => q.id);
    assert.equal(got.length, 3);
    assert.ok(got.every(id => many.has(id)), got.join(','));
  }
});

test('pickCustom: deterministic with a seeded random, varied across seeds', () => {
  const pools = { a: pool('a', 20), b: pool('b', 20) };
  const one = pickCustom(pools, 10, 'mixed', null, rng('same')).map(q => q.id);
  const two = pickCustom(pools, 10, 'mixed', null, rng('same')).map(q => q.id);
  assert.deepEqual(one, two);
  const orders = new Set(['1', '2', '3', '4', '5', '6'].map(s => pickCustom(pools, 10, 'mixed', null, rng(s)).map(q => q.id).join(',')));
  assert.ok(orders.size > 1);
  // shuffled together: not all of one subject before the other in every seed
  const blocks = ['1', '2', '3', '4', '5', '6'].map(s => {
    const t = pickCustom(pools, 10, 'equal', null, rng(s)).map(q => q.topic).join('');
    return /^a+b+$|^b+a+$/.test(t);
  });
  assert.ok(blocks.some(b => !b));
});

test('inPicks: picked topic, subs null = whole subject, else only listed subs', () => {
  const picks = [{ topic: 'db', subs: null }, { topic: 'os', subs: ['Memory', 'Paging'] }];
  assert.equal(inPicks({ topic: 'db', sub: 'SQL' }, picks), true);
  assert.equal(inPicks({ topic: 'db', sub: null }, picks), true);
  assert.equal(inPicks({ topic: 'db' }, picks), true);
  assert.equal(inPicks({ topic: 'os', sub: 'Memory' }, picks), true);
  assert.equal(inPicks({ topic: 'os', sub: 'Paging' }, picks), true);
  assert.equal(inPicks({ topic: 'os', sub: 'Deadlock' }, picks), false);
  assert.equal(inPicks({ topic: 'os', sub: null }, picks), false);
  assert.equal(inPicks({ topic: 'net', sub: 'TCP' }, picks), false);
  assert.equal(inPicks({ sub: 'SQL' }, picks), false);
  assert.equal(inPicks({ topic: 'db', sub: 'SQL' }, []), false);
});

test('customTitle: at most two names, then +rest', () => {
  assert.equal(customTitle(['Database', 'Operating System', 'Networking', 'Math']), 'Custom exam \u00b7 Database, Operating System +2');
  assert.equal(customTitle(['Database', 'Operating System', 'Networking']), 'Custom exam \u00b7 Database, Operating System +1');
  assert.equal(customTitle(['Database', 'Operating System']), 'Custom exam \u00b7 Database, Operating System');
  assert.equal(customTitle(['Database']), 'Custom exam \u00b7 Database');
  assert.ok(customTitle([]).startsWith('Custom exam'));
});

test('cleanDraft: junk falls back to CUSTOM_DEFAULT[kind]', () => {
  for (const kind of ['mcq', 'written'] as const) {
    for (const raw of [null, undefined, 'x', 42, true, [], [1, 2], {}, { picks: 'no', count: 'many', split: 'random', prefer: 'yes' }]) {
      assert.deepEqual(cleanDraft(kind, raw), CUSTOM_DEFAULT[kind], `${kind} ${JSON.stringify(raw)}`);
    }
  }
});

test('cleanDraft: well-formed fields are kept, the rest defaulted', () => {
  assert.deepEqual(cleanDraft('mcq', { count: 40 }), { ...CUSTOM_DEFAULT.mcq, count: 40 });
  assert.deepEqual(cleanDraft('mcq', { split: 'equal', prefer: false }), { ...CUSTOM_DEFAULT.mcq, split: 'equal', prefer: false });
  assert.deepEqual(cleanDraft('written', { split: 'equal', count: 'x' }), { ...CUSTOM_DEFAULT.written, split: 'equal' });
  const ok = { picks: [{ topic: 'db', subs: null }, { topic: 'os', subs: ['Memory'] }], count: 50, split: 'equal', prefer: false };
  assert.deepEqual(cleanDraft('mcq', ok), ok);
  const mixed = cleanDraft('mcq', { picks: [{ topic: 'db', subs: null }, { nope: 1 }, 'x', null, { topic: 5, subs: null }], count: 30 });
  assert.ok(mixed.picks.some(p => p.topic === 'db' && p.subs === null));
  assert.ok(mixed.picks.every(p => typeof p.topic === 'string' && (p.subs === null || (Array.isArray(p.subs) && p.subs.every(s => typeof s === 'string')))));
  assert.equal(mixed.count, 30);
});

test('cleanDraft: count clamped to CUSTOM_MAX', () => {
  assert.equal(cleanDraft('mcq', { count: 9999 }).count, CUSTOM_MAX.mcq);
  assert.equal(cleanDraft('written', { count: 9999 }).count, CUSTOM_MAX.written);
  const low = cleanDraft('mcq', { count: 0 }).count;
  assert.ok(low >= 1 && low <= CUSTOM_MAX.mcq);
  const frac = cleanDraft('written', { count: 4.5 }).count;
  assert.ok(Number.isInteger(frac) && frac >= 1 && frac <= CUSTOM_MAX.written);
});

test('fitPicks: a saved pick the current source empties is cut, never left to break Start', () => {
  const subjects = [{ topic: 'db', subs: [{ key: 'SQL' }, { key: '' }] }, { topic: 'os', subs: [{ key: 'Memory' }] }];
  const whole = { topic: 'db', subs: null };
  assert.deepEqual(fitPicks([whole], subjects), [whole]);
  assert.equal(fitPicks([whole], subjects)[0], whole);
  assert.deepEqual(fitPicks([{ topic: 'net', subs: null }, whole], subjects), [whole]);
  assert.deepEqual(fitPicks([{ topic: 'db', subs: ['SQL', 'NoSQL', ''] }], subjects), [{ topic: 'db', subs: ['SQL', ''] }]);
  assert.deepEqual(fitPicks([{ topic: 'os', subs: ['Paging'] }, whole], subjects), [whole]);
  assert.deepEqual(fitPicks([{ topic: 'db', subs: null }], []), []);
});

test('countsOf: subject and subtopic counts of a source-cut list, most first, ties in bank order, empties left out', () => {
  const topics = [
    { topic: 'a', subs: [{ sub: 'x' }, { sub: 'y' }, { sub: '' }] },
    { topic: 'b', subs: [{ sub: 'p' }] },
    { topic: 'c', subs: [{ sub: 'q' }] },
    { topic: 'd', subs: [{ sub: 'r' }] },
  ];
  const list = [
    { topic: 'a', sub: 'y' }, { topic: 'a', sub: 'y' }, { topic: 'a', sub: '' },
    { topic: 'b', sub: 'p' }, { topic: 'b', sub: 'p' }, { topic: 'b', sub: 'p' },
    { topic: 'c', sub: 'q' }, { topic: 'zz', sub: 'q' },
  ];
  assert.deepEqual(countsOf(topics, list), [
    { topic: 'a', n: 3, subs: [{ key: 'y', n: 2 }, { key: '', n: 1 }] },
    { topic: 'b', n: 3, subs: [{ key: 'p', n: 3 }] },
    { topic: 'c', n: 1, subs: [{ key: 'q', n: 1 }] },
  ]);
  assert.deepEqual(countsOf(topics, []), []);
});

test('answeredRight: the latest answer of every exam counts, custom exams included; skips keep the answer before', () => {
  const ans = (id: string, chosen: number | null, correct = 0) => ({ id, chosen, correct_idx: correct, status: chosen === null ? 'skipped' : chosen === correct ? 'correct' : 'wrong' });
  const results = [
    { exam_id: 'custom', exam_title: 'Custom exam · MS Office', submitted_at: '2026-12-02T00:00:00.000Z', answers: [ans('a', 0), ans('b', 1), ans('c', null), ans('d', 0)] },
    { exam_id: 'model-1', exam_title: 'Model test 1', submitted_at: '2026-12-01T00:00:00.000Z', answers: [ans('b', 0), ans('c', 0), ans('d', 1)] },
    { exam_id: 'custom', exam_title: 'Custom exam', submitted_at: '2026-12-03T00:00:00.000Z', answers: [ans('d', null), { id: 'e', chosen: 2, correct_idx: 2 }] },
  ];
  assert.deepEqual([...answeredRight(results)].sort(), ['a', 'c', 'd', 'e']);
  assert.deepEqual([...answeredRight([])], []);
  assert.deepEqual([...answeredRight([{ answers: undefined }, { answers: [null as never, { id: 'x', chosen: 1, correct_idx: 1 }] }])], ['x']);
  const prefer = new Set(['f', 'g'].filter(id => !answeredRight(results).has(id)));
  const qs = pickCustom({ t: ['a', 'c', 'd', 'e', 'f', 'g'].map(id => ({ id })) }, 2, 'mixed', prefer, rng('right'));
  assert.deepEqual(qs.map(q => q.id).sort(), ['f', 'g']);
});
