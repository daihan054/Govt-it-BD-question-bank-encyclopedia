/// <reference types="node" />
import assert from 'node:assert/strict';
import { test } from 'node:test';
import type { AnswerStatus, Grade, Result, Scope, WrittenGrade } from '../state/types';
import {
  fmtWrong, mcqAttempts, poolSubs, shownAttempts, weakLine, weakness, weakScore, writtenAttempts, writtenTopicsOf, type Attempt,
} from './weakness';

const C = 'c-programming', OPS = 'Operators & Expressions';
const day = (d: number) => new Date(Date.UTC(2026, 11, d)).toISOString();

const result = (answers: [string, AnswerStatus][], at: number, scope: Scope | null, examId = 'custom'): Result => ({
  exam_id: examId, exam_title: 'x', submitted_at: day(at), time_used_sec: 0, time_limit_sec: 0, auto_submitted: false,
  marks: { correct: 1, wrong: 0 }, score: 0, max_score: 0, correct: 0, wrong: 0, skipped: 0, file: `f${at}.json`,
  answers: answers.map(([id, status], i) => ({ id, n: i + 1, topic: C, chosen: status === 'skipped' ? null : 0, correct_idx: 0, status })),
  ...(scope ? { scope } : {}),
});

const ids = Array.from({ length: 17 }, (_, i) => `op${i + 1}`);
const SUBS = poolSubs({ [C]: { [OPS]: [ids.slice(0, 12), ids.slice(12)], Pointers: [['p1', 'p2', 'p3', 'p4', 'p5', 'p6'], []] } });

test('the user\'s example: 17 questions, two exams -> 8 wrong of 19 answered (42%), still wrong 3, fixed 5', () => {
  /* exam 1: 10 answered (5 wrong, 5 right), 7 untouched */
  const e1 = result(ids.map((id, i): [string, AnswerStatus] => [id, i < 5 ? 'wrong' : i < 10 ? 'correct' : 'skipped']), 1, { topic: C, sub: OPS });
  /* exam 2 on the 12 left (5 wrong + 7 untouched): the 5 wrong now right, 4 untouched answered (1 right, 3 wrong), 3 untouched */
  const left = [...ids.slice(0, 5), ...ids.slice(10)];
  const e2 = result(left.map((id, i): [string, AnswerStatus] => [id, i < 5 ? 'correct' : i < 6 ? 'correct' : i < 9 ? 'wrong' : 'skipped']), 2, { topic: C, sub: OPS });
  const rep = weakness(mcqAttempts([e2, e1], SUBS));
  assert.equal(rep.rows.length, 1);
  const r = rep.rows[0];
  assert.equal(r.topic, C);
  assert.equal(r.sub, OPS);
  assert.equal(r.answered, 19);
  assert.equal(r.wrong, 8);
  assert.equal(r.pct, 42);
  assert.equal(r.score, (8 + 1) / (19 + 3));
  assert.deepEqual(r.stillWrong, ['op12', 'op13', 'op14']);
  assert.deepEqual(r.fixed, ['op1', 'op2', 'op3', 'op4', 'op5']);
  assert.equal(weakLine(r), '8 wrong of 19 answered (42%) · still wrong 3 · fixed 5');
});

test('skipped answers are ignored entirely; a subtopic with only skips does not appear', () => {
  const rep = weakness(mcqAttempts([result([['p1', 'skipped'], ['p2', 'skipped'], ['op1', 'wrong']], 1, { topic: C, sub: OPS })], SUBS));
  assert.equal(rep.rows.length + rep.few.length, 1);
  assert.equal(rep.few[0].answered, 1);
  assert.equal(rep.few[0].sub, OPS);
});

test('only Subject Care exams count: job/preset exams without a scope are ignored; whole-subject exams map through the pool', () => {
  const job = result([['p1', 'wrong'], ['p2', 'wrong']], 1, null, 'job-xyz');
  const whole = result([['p1', 'wrong'], ['op1', 'correct']], 2, { topic: C, sub: '' });
  const att = mcqAttempts([job, whole], SUBS);
  assert.deepEqual(att.map(a => [a.id, a.sub, a.wrong]), [['p1', 'Pointers', 1], ['op1', OPS, 0]]);
});

test('an id missing from the pool falls back to the exam\'s subtopic, and is skipped in a whole-subject exam', () => {
  const att = mcqAttempts([result([['gone', 'wrong']], 1, { topic: C, sub: OPS }), result([['gone2', 'wrong']], 2, { topic: C, sub: '' })], SUBS);
  assert.deepEqual(att.map(a => [a.id, a.topic, a.sub]), [['gone', C, OPS]]);
});

test('stillWrong and fixed follow the latest attempt by time, not the input order', () => {
  const a = result([['p1', 'correct'], ['p2', 'wrong'], ['p3', 'wrong'], ['p4', 'correct'], ['p5', 'correct']], 3, { topic: C, sub: 'Pointers' });
  const b = result([['p1', 'wrong'], ['p2', 'correct'], ['p3', 'wrong']], 1, { topic: C, sub: 'Pointers' });
  const r = weakness(mcqAttempts([a, b], SUBS)).rows[0];
  assert.deepEqual(r.stillWrong.sort(), ['p2', 'p3']);
  assert.deepEqual(r.fixed, ['p1']);
  assert.equal(r.answered, 8);
  assert.equal(r.wrong, 4);
});

const att = (topic: string, sub: string, n: number, wrong: number): Attempt[] =>
  Array.from({ length: n }, (_, i) => ({ id: `${sub}${i}`, topic, sub, wrong: i < wrong ? 1 : 0, at: day(1) }));

test('smoothing: 1 wrong of 1 ranks below 6 wrong of 12; a bigger sample beats a slightly higher rate; ties by still-wrong then name', () => {
  const one = weakness([...att('t', 'One', 1, 1), ...att('t', 'Big', 12, 6)]);
  assert.deepEqual(one.rows.map(r => r.sub), ['Big']);
  assert.deepEqual(one.few.map(r => r.sub), ['One']);
  assert.ok(weakScore(3, 5) < weakScore(11, 20));
  const rep = weakness([...att('t', 'Small', 5, 3), ...att('t', 'Large', 20, 11), ...att('t', 'Mid', 10, 4)]);
  assert.deepEqual(rep.rows.map(r => [r.sub, r.pct]), [['Large', 55], ['Small', 60], ['Mid', 40]]);
  const tie = weakness([...att('t', 'B', 6, 3), ...att('t', 'A', 6, 3)]);
  assert.deepEqual(tie.rows.map(r => r.sub), ['A', 'B']);
  const tie2 = weakness([...att('t', 'Z', 7, 3), ...att('t', 'A', 6, 3), { id: 'A0', topic: 't', sub: 'A', wrong: 0, at: day(2) }]);
  assert.deepEqual(tie2.rows.map(r => [r.sub, r.stillWrong.length]), [['Z', 3], ['A', 2]]);
});

test('fewer than 5 answered go to the "not enough data" group; no mistakes go only to the footer count', () => {
  const rep = weakness([...att('t', 'Few', 4, 2), ...att('t', 'Enough', 5, 1), ...att('t', 'Clean', 9, 0), ...att('t', 'Clean2', 2, 0)]);
  assert.deepEqual(rep.rows.map(r => r.sub), ['Enough']);
  assert.deepEqual(rep.few.map(r => r.sub), ['Few']);
  assert.equal(rep.clean, 2);
});

const g = (id: string, grade: Grade, d: number, exam?: string): WrittenGrade => ({ id, grade, at: day(d), ...(exam ? { exam } : {}) });

test('written: weights ok 0, part 0.5, no 1; only ws: exams; latest grade decides still wrong / fixed', () => {
  const subs = new Map<string, Scope>([['w1', { topic: 'database', sub: 'SQL' }], ['w2', { topic: 'database', sub: 'SQL' }], ['w3', { topic: 'database', sub: 'SQL' }]]);
  const WS = 'ws:database:SQL', WALL = 'ws:database:*';
  const grades = [
    g('w1', 'no', 1, WS), g('w1', 'ok', 2, WS), g('w2', 'part', 1, WALL), g('w3', 'ok', 1, WS), g('w3', 'part', 3, WS),
    g('w2', 'no', 1, 'wexam-1'), g('w3', 'no', 1), g('w4', 'no', 1, WS), g('w5', 'no', 1, WALL),
  ];
  const a = writtenAttempts(grades, subs);
  assert.deepEqual(a.map(x => [x.id, x.wrong]), [['w1', 1], ['w1', 0], ['w2', 0.5], ['w3', 0], ['w3', 0.5], ['w4', 1]]);
  const r = weakness(a).rows[0];
  assert.equal(r.sub, 'SQL');
  assert.equal(r.answered, 6);
  assert.equal(r.wrong, 3);
  assert.equal(r.pct, 50);
  assert.deepEqual(r.stillWrong.sort(), ['w2', 'w3', 'w4']);
  assert.deepEqual(r.fixed, ['w1']);
  assert.equal(fmtWrong(2.5), '2.5');
  assert.equal(fmtWrong(3), '3');
  assert.equal(writtenTopicsOf(grades, new Map([['w1', 'database'], ['w3', 'dld']])).join(), 'database,dld');
});

test('the question-source setting: only the shown source counts; an id with no known source counts only under both', () => {
  const at = (id: string, wrong: number): Attempt => ({ id, topic: C, sub: OPS, wrong, at: day(1) });
  const all = [at('a', 1), at('b', 0), at('p', 1), at('gone', 1)];
  const src = (id: string) => (id === 'p' ? 'practice' as const : id === 'gone' ? undefined : 'previous' as const);
  assert.deepEqual(shownAttempts(all, src, 'both'), all);
  assert.deepEqual(shownAttempts(all, src, 'previous').map(a => a.id), ['a', 'b']);
  assert.deepEqual(shownAttempts(all, src, 'practice').map(a => a.id), ['p']);
  const prev = weakness(shownAttempts(all, src, 'previous')).few[0];
  assert.equal(prev.answered, 2);
  assert.equal(prev.wrong, 1);
  assert.equal(prev.pct, 50);
  assert.deepEqual(prev.stillWrong, ['a']);
});
