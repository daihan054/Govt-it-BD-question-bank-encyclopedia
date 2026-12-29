/// <reference types="node" />
import assert from 'node:assert/strict';
import { test } from 'node:test';
import type { WrittenGrade } from '../state/types';
import {
  wDone, wLastOpen, wLeftNote, wNextLabel, wNextPick, wProgress, writtenCoverage, wScopeId, wScopeOf, wScopeTitle, wSubCovers,
  wSubFromParam, wSubName, wSubParam, wTopicTally,
} from './wcover';
import { writtenProgress } from './written';

const q = (id: string, topic: string, sub: string, asked = 1) => ({ id, topic, sub, q: id, asked });
const LIST = [
  q('a1', 'database', 'SQL', 3), q('a2', 'database', 'SQL', 2), q('a3', 'database', 'SQL'), q('a4', 'database', 'SQL'),
  q('b1', 'database', 'Normalization'), q('b2', 'database', 'Normalization'),
  q('c1', 'database', ''), q('x1', 'dld', 'Gates'),
];
const ev = (id: string, grade: WrittenGrade['grade'], day: number): WrittenGrade => ({ id, grade, at: new Date(Date.UTC(2026, 11, day)).toISOString() });

test('coverage: done = latest grade Got it, weak = latest Partly/Didn\'t know, unread = never graded; unread come first', () => {
  const prog = writtenProgress([ev('a1', 'ok', 1), ev('a2', 'ok', 1), ev('a2', 'part', 2), ev('a3', 'no', 1), ev('a3', 'ok', 3), ev('x1', 'ok', 1)]);
  const c = writtenCoverage({ topic: 'database', sub: 'SQL' }, LIST, prog);
  assert.deepEqual(c, { total: 4, done: 2, weak: ['a2'], unread: ['a4'], left: ['a4', 'a2'] });
  assert.equal(wDone(c), false);
  assert.equal(wProgress(c), 0.5);
  assert.equal(wLeftNote(c), '1 weak · 1 not read yet');
  const all = writtenCoverage({ topic: 'database', sub: null }, LIST, prog);
  assert.equal(all.total, 7);
  assert.deepEqual(all.left, ['a4', 'b1', 'b2', 'c1', 'a2']);
  assert.equal(writtenCoverage({ topic: 'database', sub: '' }, LIST, prog).total, 1);
});

test('a scope with nothing graded has no progress badge; a fully got-right scope is done', () => {
  const none = writtenCoverage({ topic: 'database', sub: 'Normalization' }, LIST, new Map());
  assert.equal(wProgress(none), null);
  assert.equal(wDone(none), false);
  const prog = writtenProgress([ev('b1', 'ok', 1), ev('b2', 'part', 1), ev('b2', 'ok', 2)]);
  const full = writtenCoverage({ topic: 'database', sub: 'Normalization' }, LIST, prog);
  assert.equal(wDone(full), true);
  assert.equal(wProgress(full), null);
  assert.equal(wDone(writtenCoverage({ topic: 'none', sub: null }, LIST, prog)), false);
});

test('next exam: the first n left, unread before weak, with its label', () => {
  const prog = writtenProgress([ev('a1', 'no', 1), ev('a2', 'part', 1)]);
  const c = writtenCoverage({ topic: 'database', sub: 'SQL' }, LIST, prog);
  const p = wNextPick(c, 3);
  assert.deepEqual(p, { ids: ['a3', 'a4', 'a1'], unread: 2, weak: 1 });
  assert.equal(wNextLabel(p), 'Next exam: 1 weak + 2 unread');
  assert.equal(wNextLabel(wNextPick(c, 1)), 'Next exam: 1 unread');
  assert.deepEqual(wNextPick(c, 0).ids, ['a3']);
});

test('scope id round trip, including odd subtopic names; other exam ids have no scope', () => {
  for (const s of [{ topic: 'database', sub: 'SQL' }, { topic: 'database', sub: null }, { topic: 'database', sub: '' },
    { topic: 'oop', sub: 'Class: object / 100% ok?' }]) {
    assert.deepEqual(wScopeOf(wScopeId(s)), s);
  }
  for (const id of ['w-daily', 'w-custom', 'ws:', 'ws:database', 'ws:a:b:c', 'ws:%E0%A4:x', '', null, undefined]) assert.equal(wScopeOf(id), null, String(id));
  assert.equal(wScopeTitle({ topic: 'zzz', sub: null }), 'Written: zzz › All questions');
  assert.equal(wSubName(''), 'Others');
});

test('subtopic route params: empty subtopic has its own segment', () => {
  assert.equal(wSubParam(''), '-');
  assert.equal(wSubFromParam(wSubParam('')), '');
  assert.equal(wSubParam('A/B'), 'A%2FB');
  assert.equal(wSubFromParam('SQL'), 'SQL');
});

test('subtopic covers are biggest first; subject tally counts got right and weak from ids alone', () => {
  const prog = writtenProgress([ev('a1', 'ok', 1), ev('b1', 'no', 1), ev('x1', 'ok', 1), ev('gone', 'ok', 1)]);
  assert.deepEqual(wSubCovers('database', LIST, prog).map(r => [r.sub, r.cover.total, r.cover.done]), [['SQL', 4, 1], ['Normalization', 2, 0], ['', 1, 0]]);
  const topicOf = new Map(LIST.map(x => [x.id, x.topic]));
  assert.deepEqual([...wTopicTally(topicOf, prog)], [['database', { done: 1, weak: 1 }], ['dld', { done: 1, weak: 0 }]]);
});

test('last open scopes: newest first, each scope once, non-scope exams skipped', () => {
  const r = (exam_id: string, d: number) => ({ exam_id, submitted_at: new Date(Date.UTC(2026, 11, d)).toISOString() });
  const a = wScopeId({ topic: 'database', sub: 'SQL' }), b = wScopeId({ topic: 'dld', sub: null });
  assert.deepEqual(wLastOpen([r(a, 1), r('w-daily', 9), r(b, 3), r(a, 5)]), [{ topic: 'database', sub: 'SQL' }, { topic: 'dld', sub: null }]);
});
