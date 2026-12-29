/// <reference types="node" />
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { goodMemo, isMemorized, markMemo, memoSet, mergeMemo } from './memo';
import { allDone, share, sumTally, tallyDone, tallyOf } from './tree';

const A = 'aaaaaaaaaaaa';
const B = 'bbbbbbbbbbbb';

test('memo: mark, unmark, and the set of memorized ids', () => {
  let m = markMemo(undefined, A, true, 100.7);
  assert.deepEqual(m, { [A]: 100 });
  m = markMemo(m, B, true, 101);
  m = markMemo(m, A, false, 102);
  assert.deepEqual(m, { [A]: -102, [B]: 101 });
  assert.equal(isMemorized(m, A), false);
  assert.equal(isMemorized(m, B), true);
  assert.equal(isMemorized(m, 'constructor'), false);
  assert.deepEqual([...memoSet(m)], [B]);
  assert.deepEqual(markMemo({}, A, true, 0), { [A]: 1 });
});

test('memo merge: the latest mark or unmark of each question wins', () => {
  assert.equal(mergeMemo(undefined, undefined), undefined);
  assert.deepEqual(mergeMemo({ [A]: 10, [B]: -20 }, { [A]: -15, [B]: 5 }), { [A]: -15, [B]: -20 });
  assert.deepEqual(mergeMemo(undefined, { [A]: 3 }), { [A]: 3 });
});

test('memo entries from outside: only 12-hex ids with a non-zero whole number of seconds', () => {
  assert.equal(goodMemo(5, A), true);
  assert.equal(goodMemo(-5, A), true);
  assert.equal(goodMemo(0, A), false);
  assert.equal(goodMemo(1.5, A), false);
  assert.equal(goodMemo('5', A), false);
  assert.equal(goodMemo(1e12, A), false);
  assert.equal(goodMemo(5, '__proto__'), false);
  assert.equal(goodMemo(5, 'AAAAAAAAAAAA'), false);
});

test('tree: a parent is done only when every child is done', () => {
  assert.equal(allDone([]), false);
  assert.equal(allDone([true, true]), true);
  assert.equal(allDone([true, false]), false);
  const leaf = tallyOf([A, B, 'c'], new Set([A, B]));
  assert.deepEqual(leaf, { done: 2, total: 3 });
  assert.equal(tallyDone(leaf), false);
  assert.equal(tallyDone({ done: 0, total: 0 }), false);
  assert.deepEqual(sumTally([leaf, { done: 4, total: 3 }]), { done: 5, total: 6 });
  assert.equal(share(leaf), 2 / 3);
  assert.equal(share({ done: 3, total: 3 }), null);
  assert.equal(share({ done: 0, total: 3 }), null);
});
