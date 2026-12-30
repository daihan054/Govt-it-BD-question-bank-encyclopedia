/// <reference types="node" />
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { examInSource, scopedPick } from './pool';

const Q = [
  { id: 'p1' },
  { id: 'x1', source: 'practice' as const },
  { id: 'p2' },
  { id: 'x2', source: 'practice' as const },
];
const exam = { id: 'w-daily', title: 'Daily Written', minutes: 45, marks: 10, questions: Q };
const ids = (list: { id: string }[]) => list.map(q => q.id);

test('examInSource: both keeps the exam as it is', () => {
  assert.equal(examInSource(exam, 'both'), exam);
});

test('examInSource: previous drops practice questions, practice keeps only them', () => {
  assert.deepEqual(ids(examInSource(exam, 'previous').questions), ['p1', 'p2']);
  assert.deepEqual(ids(examInSource(exam, 'practice').questions), ['x1', 'x2']);
  const cut = examInSource(exam, 'practice');
  assert.deepEqual({ ...cut, questions: [] }, { ...exam, questions: [] });
  assert.equal(exam.questions.length, 4);
});

test('examInSource: a pool of the other source leaves no question', () => {
  assert.deepEqual(examInSource({ ...exam, questions: [Q[0], Q[2]] }, 'practice').questions, []);
});

test('scopedPick: ids in their order, unknown ids dropped, cut to the source', () => {
  const want = ['x2', 'p2', 'gone', 'x1', 'p1'];
  assert.deepEqual(ids(scopedPick(want, Q, 'both')), ['x2', 'p2', 'x1', 'p1']);
  assert.deepEqual(ids(scopedPick(want, Q, 'previous')), ['p2', 'p1']);
  assert.deepEqual(ids(scopedPick(want, Q, 'practice')), ['x2', 'x1']);
  assert.deepEqual(scopedPick([], Q, 'practice'), []);
});
