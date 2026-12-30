/// <reference types="node" />
import { test } from 'node:test';
import assert from 'node:assert/strict';
import type { IdIndex } from '../../../data/types';
import { answeredByTopic, coverage, subKey } from '../../../lib/exam';
import { badge, examinedScopes, leafTick, parentTick, startedShare, subjectTallies, subTallies } from './readTicks';

const ids: IdIndex = {
  topics: ['a', 'b', 'c'],
  mcq: [
    ['000000000001', 0, 0],
    ['000000000002', 0, 1],
    ['000000000003', 1, 0],
    ['000000000004', 1, 0],
    ['000000000005', 2, 1],
  ],
  written: [],
};

test('subjectTallies counts the shown questions per subject and the memorized ones', () => {
  const memo = new Set(['000000000001', '000000000003', '000000000005']);
  assert.deepEqual(Object.fromEntries(subjectTallies(ids, 'both', memo)),
    { a: { done: 1, total: 2 }, b: { done: 1, total: 2 }, c: { done: 1, total: 1 } });
  assert.deepEqual(Object.fromEntries(subjectTallies(ids, 'previous', memo)), { a: { done: 1, total: 1 }, b: { done: 1, total: 2 } });
  assert.deepEqual(Object.fromEntries(subjectTallies(ids, 'practice', memo)), { a: { done: 0, total: 1 }, c: { done: 1, total: 1 } });
});

test('subTallies: per subtopic and the whole subject under the empty key, hidden sources skipped', () => {
  const list = [
    { id: 'x1', sub: 'S1', source: 'previous' as const },
    { id: 'x2', sub: 'S1', source: 'practice' as const },
    { id: 'x3', sub: 'S2', source: 'previous' as const },
  ];
  const m = subTallies(list, 'previous', new Set(['x1', 'x2']));
  assert.deepEqual(Object.fromEntries(m), { '': { done: 1, total: 2 }, S1: { done: 1, total: 1 }, S2: { done: 0, total: 1 } });
  assert.deepEqual(subTallies([], 'both', new Set()).get(''), { done: 0, total: 0 });
});

test('leafTick: done when all memorized, a share while partly, nothing before the first', () => {
  assert.deepEqual(leafTick({ done: 3, total: 3 }), { done: true, progress: null });
  assert.deepEqual(leafTick({ done: 1, total: 4 }), { done: false, progress: 0.25 });
  assert.deepEqual(leafTick({ done: 0, total: 4 }), { done: false, progress: null });
  assert.deepEqual(leafTick(undefined), { done: false, progress: null });
  assert.deepEqual(leafTick({ done: 0, total: 0 }), { done: false, progress: null });
});

test('parentTick: every child with questions done; empty children skipped; no child with work is not done', () => {
  assert.deepEqual(parentTick([{ done: 2, total: 2 }, { done: 1, total: 1 }, { done: 0, total: 0 }]), { done: true, progress: null });
  assert.deepEqual(parentTick([{ done: 2, total: 2 }, { done: 0, total: 2 }]), { done: false, progress: 0.5 });
  assert.deepEqual(parentTick([{ done: 0, total: 0 }]), { done: false, progress: null });
  assert.deepEqual(parentTick([]), { done: false, progress: null });
});

test('badge: a started tally reads at least 1%, never 0%', () => {
  assert.equal(badge({ done: 1, total: 1000 }), 0.01);
  assert.equal(badge({ done: 0, total: 1000 }), null);
  assert.equal(badge({ done: 1000, total: 1000 }), null);
  assert.deepEqual(parentTick([{ done: 1, total: 500 }, { done: 0, total: 500 }]), { done: false, progress: 0.01 });
});

test('a subject is ticked exactly when every one of its subtopics is ticked (the tree rule), for any marks', () => {
  const subs = ['A', 'B', 'C'];
  const list: { id: string; sub: string; source: 'previous' | 'practice' }[] = [];
  for (let i = 0; i < 12; i++) list.push({ id: i.toString(16).padStart(12, '0'), sub: subs[i % 3], source: i % 4 ? 'previous' : 'practice' });
  for (let mask = 0; mask < 1 << list.length; mask += 37) {
    const memo = new Set(list.filter((_, i) => mask & (1 << i)).map(q => q.id));
    for (const src of ['previous', 'practice', 'both'] as const) {
      const m = subTallies(list, src, memo);
      const kids = [...m].filter(([k]) => k !== '').map(([, t]) => t);
      assert.equal(leafTick(m.get('')).done, parentTick(kids).done, `mask ${mask} ${src}`);
    }
  }
});

test('examinedScopes: only subject exams that asked a question of the shown pool mark their scope started', () => {
  const pool = new Map([[subKey('a', 'S1'), ['p1', 'p2']], [subKey('b', 'S2'), ['p3']]]);
  const res = [
    { exam_id: 'custom', exam_title: '', scope: { topic: 'a', sub: 'S1' }, answers: [{ id: 'p1' }, { id: 'x9' }] },
    { exam_id: 'custom', exam_title: '', scope: { topic: 'c', sub: 'S3' }, answers: [{ id: 'x8' }] },
    { exam_id: 'custom', exam_title: '', scope: { topic: 'b', sub: '' }, answers: [{ id: 'p3' }] },
    { exam_id: 'custom', exam_title: '', scope: { topic: 'd', sub: '' }, answers: [] },
    { exam_id: 'x', exam_title: '', answers: [{ id: 'p2' }] },
  ];
  assert.deepEqual([...examinedScopes(res, pool)].sort(), [subKey('a', 'S1'), subKey('b', ''), 'a', 'b'].sort());
  assert.equal(examinedScopes(res, new Map()).size, 0);
});

test('startedShare: 0% once started with only wrong answers, at least 1% after a right one, null before and when done', () => {
  assert.equal(startedShare({ done: 0, total: 3 }, false), null);
  assert.equal(startedShare({ done: 0, total: 3 }, true), 0);
  assert.equal(startedShare({ done: 1, total: 1000 }, false), 0.01);
  assert.equal(startedShare({ done: 1, total: 4 }, true), 0.25);
  assert.equal(startedShare({ done: 3, total: 3 }, true), null);
  assert.equal(startedShare({ done: 0, total: 0 }, true), null);
});

test('a subtopic whose questions were all answered wrong in the subject\'s "All questions" exam reads started (0%)', () => {
  const pool = new Map([[subKey('a', 'S1'), ['p1', 'p2']], [subKey('a', 'S2'), ['p3']]]);
  const res = [{
    exam_id: 'custom', exam_title: '', submitted_at: '2026-01-01T00:00:00Z', scope: { topic: 'a', sub: '' },
    answers: [{ id: 'p1', chosen: 0, correct_idx: 1, status: 'wrong' }, { id: 'p3', chosen: 0, correct_idx: 0, status: 'correct' }],
  }];
  const c = coverage('a', 'S1', answeredByTopic(res), pool);
  const examined = examinedScopes(res, pool);
  assert.equal(examined.has(subKey('a', 'S1')), false);
  assert.equal(startedShare(c, c.wrong > 0 || examined.has(subKey('a', 'S1'))), 0);
  const untouched = coverage('a', 'S1', new Map(), pool);
  assert.equal(startedShare(untouched, untouched.wrong > 0), null);
});
