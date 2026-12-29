/// <reference types="node" />
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { rng } from './exam';
import { examableCount, pickForExam } from './v3pick';

const q = (id: string, extra: { answer?: number | null; options?: string[]; conflict?: true } = {}) =>
  ({ id, topic: 't', sub: 's', options: extra.options ?? ['a', 'b', 'c', 'd'], answer: extra.answer === undefined ? 0 : extra.answer, ...(extra.conflict ? { conflict: true as const } : {}) });

const list = [q('a'), q('b'), q('c'), q('d'), q('e'), q('f'), q('x', { answer: null }), q('y', { options: ['only'] })];

test('pickForExam: only gradable questions, all of them for n >= count', () => {
  const all = pickForExam(list, [], 99, rng('1'));
  assert.deepEqual(all.map(x => x.id).sort(), ['a', 'b', 'c', 'd', 'e', 'f']);
  assert.equal(examableCount(list), 6);
  assert.equal(pickForExam(list, [], 6, rng('2')).length, 6);
});

test('pickForExam: the still-left ones come first, then the rest', () => {
  for (const seed of ['1', '2', '3', '4', '5']) {
    const got = pickForExam(list, ['e', 'b', 'x'], 4, rng(seed)).map(x => x.id);
    assert.equal(got.length, 4);
    assert.deepEqual(got.slice(0, 2).sort(), ['b', 'e']);
    assert.ok(got.slice(2).every(id => !['b', 'e', 'x', 'y'].includes(id)));
  }
  const few = pickForExam(list, ['a', 'b', 'c', 'd'], 2, rng('9')).map(x => x.id);
  assert.ok(few.every(id => ['a', 'b', 'c', 'd'].includes(id)) && few.length === 2);
});

test('pickForExam: shuffled, no duplicates, bad n is clamped', () => {
  const orders = new Set(['1', '2', '3', '4', '5', '6'].map(s => pickForExam(list, null, 6, rng(s)).map(x => x.id).join('')));
  assert.ok(orders.size > 1);
  const one = pickForExam(list, ['a'], 6, rng('7')).map(x => x.id);
  assert.equal(new Set(one).size, 6);
  assert.equal(one[0], 'a');
  assert.deepEqual(pickForExam(list, [], 0), []);
  assert.deepEqual(pickForExam(list, [], -3), []);
  assert.equal(pickForExam(list, [], 2.7, rng('8')).length, 2);
  assert.deepEqual(pickForExam([], ['a'], 5), []);
});

test('pickForExam: a conflict question with an answer stays in, as the coverage tick counts it', () => {
  const got = pickForExam([q('k', { conflict: true }), q('m')], [], 5, rng('1')).map(x => x.id).sort();
  assert.deepEqual(got, ['k', 'm']);
});
