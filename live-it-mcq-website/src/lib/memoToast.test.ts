/// <reference types="node" />
import assert from 'node:assert/strict';
import { test } from 'node:test';
import type { Memo, Result } from '../state/types';
import { markMemo } from './memo';
import { memoToast } from './memoToast';
import { computeRating } from './rating';

process.env.TZ = 'Asia/Dhaka';

const DAY = 86_400;
/* noon in Dhaka */
const NOW = Date.UTC(2026, 0, 20, 6) / 1000;
/* n marks, one a second, ending just before `end` */
const marks = (n: number, end = NOW, name = 'm'): Memo => Object.fromEntries(Array.from({ length: n }, (_, i) => [`${name}${i}`, end - n + i]));

/* one exam an hour ago (or at `sec`) with these ids right */
const exam = (ids: string[], score = ids.length, sec = NOW - 3600): Result => ({
  exam_id: 'e', exam_title: 'Exam', submitted_at: new Date(sec * 1000).toISOString(), time_used_sec: 1, time_limit_sec: 1, auto_submitted: false,
  marks: { correct: 1, wrong: 0 }, score, max_score: ids.length, correct: ids.length, wrong: 0, skipped: 0, file: 'e.json',
  answers: ids.map((id, i) => ({ id, n: i + 1, topic: 't', chosen: 0, correct_idx: 0, status: 'correct' as const })),
});

function press(id: string, on: boolean, memo: Memo, results: Result[] = []): string {
  const rate = (m: Memo) => computeRating(results, [], 50, new Date(NOW * 1000), m);
  return memoToast(id, on, rate(memo), rate(markMemo(memo, id, on, NOW)));
}

test('before the progress has loaded: the plain texts', () => {
  assert.equal(memoToast('q', true, null, null), 'Marked as memorized');
  assert.equal(memoToast('q', false, null, null), 'Memorized mark removed');
});

test('a paying mark says the point and the count of today', () => {
  assert.equal(press('q', true, {}), 'Marked as memorized · +1 point (1 of 20 today)');
  assert.equal(press('q', true, marks(6)), 'Marked as memorized · +1 point (7 of 20 today)');
  assert.equal(press('q', true, marks(19)), 'Marked as memorized · +1 point (20 of 20 today)');
});

test('the limits: the day, then the exam', () => {
  assert.equal(press('q', true, marks(20)), "Marked as memorized · today's 20 points are earned");
  const five = Object.assign({}, ...[1, 2, 3, 4, 5].map(d => marks(20, NOW - d * DAY, `d${d}-`)));
  assert.equal(press('q', true, five), 'Marked as memorized · take an exam to earn more points');
});

test('a question answered right in an exam: the plain text, also at a limit', () => {
  assert.equal(press('q', true, {}, [exam(['q'])]), 'Marked as memorized');
  assert.equal(press('q', true, marks(20), [exam(['q'])]), 'Marked as memorized');
});

test('unmarking says the point only when the rating fell', () => {
  assert.equal(press('m0', false, marks(3)), 'Memorized mark removed · −1 point');
  /* the 21st mark of the day takes the freed place */
  assert.equal(press('m0', false, marks(21)), 'Memorized mark removed');
  assert.equal(press('q', false, { q: NOW - 60 }, [exam(['q'])]), 'Memorized mark removed');
});

test('a mark that reaches a rank for the first time names the rank', () => {
  const at = (max: number, rating = max) => ({ ...computeRating([], [], 50), rating, max });
  assert.equal(memoToast('q', true, at(399), at(400)), '+1 point · You are now a Pupil!');
  assert.equal(memoToast('q', true, at(1199), at(1200)), '+1 point · You are now an Expert!');
  /* the rank was held before */
  assert.match(memoToast('q', true, at(500, 399), at(500, 400)), /^Marked as memorized · \+1 point/);
});
