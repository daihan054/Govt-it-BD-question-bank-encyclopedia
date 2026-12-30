/// <reference types="node" />
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { nextSize, nextSizes, ownMarks, selfShown } from './marks';

test('ownMarks: Bengali digits and a decimal comma count as the number typed', () => {
  assert.deepEqual(ownMarks('7', 10), { got: 7, grade: 'part' });
  assert.deepEqual(ownMarks('৭', 10), { got: 7, grade: 'part' });
  assert.deepEqual(ownMarks('৮.৫', 10), { got: 8.5, grade: 'ok' });
  assert.deepEqual(ownMarks('7,5', 10), { got: 7.5, grade: 'part' });
  assert.deepEqual(ownMarks(' ১০ ', 10), { got: 10, grade: 'ok' });
  assert.deepEqual(ownMarks('15', 10), { got: 10, grade: 'ok' });
  assert.deepEqual(ownMarks('x', 10), { got: 0, grade: 'no' });
});

test('selfShown: a preset button only when the marks are its own, else the number', () => {
  assert.deepEqual(selfShown(true, 5, 'part', 10), { picked: 'part', own: '' });
  assert.deepEqual(selfShown(true, 10, 'ok', 10), { picked: 'ok', own: '' });
  assert.deepEqual(selfShown(true, 0, 'no', 10), { picked: 'no', own: '' });
  assert.deepEqual(selfShown(true, 7, 'part', 10), { picked: '', own: '7' });
  assert.deepEqual(selfShown(true, 8, 'ok', 10), { picked: '', own: '8' });
  assert.deepEqual(selfShown(true, 7.5, 'part', 15), { picked: 'part', own: '' });
  assert.deepEqual(selfShown(false, 7, 'part', 10), { picked: '', own: '' });
  assert.deepEqual(selfShown(true, undefined, undefined, 10), { picked: '', own: '' });
});

test('nextSizes: the exam\'s own size is offered and every size is cut to the questions left', () => {
  assert.deepEqual(nextSizes(1, 211), [1, 3, 5, 8, 10]);
  assert.deepEqual(nextSizes(5, 211), [3, 5, 8, 10]);
  assert.deepEqual(nextSizes(10, 4), [3, 4]);
  assert.deepEqual(nextSizes(1, 5), [1, 3, 5]);
  assert.deepEqual(nextSizes(2, 2), [2]);
  assert.equal(nextSize(10, 4), 4);
  assert.equal(nextSize(1, 5), 1);
  assert.ok(nextSizes(10, 4).includes(nextSize(10, 4)));
  assert.ok(nextSizes(1, 5).includes(nextSize(1, 5)));
});
