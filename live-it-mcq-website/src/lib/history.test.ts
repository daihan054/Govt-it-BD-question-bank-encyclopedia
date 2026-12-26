/// <reference types="node" />
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { ymd } from './dates';
import { dueToday, pending, progress, qStat, weakTopics } from './history';
import { legacy } from './legacyApp.testutil';
import { isVisible, withDefaults } from './settings';
import { testBank } from './testBank.testutil';

process.env.TZ = 'Asia/Dhaka';

const bank = testBank(200);
const BY_ID = new Map(bank.map(q => [q.id, q]));
const iso = (day: number, h = 10) => new Date(Date.UTC(2026, 11, day, h)).toISOString();
const results = [
  { submitted_at: iso(1), answers: [{ id: 'q1', status: 'wrong' }, { id: 'q2', status: 'correct' }, { id: 'q3', status: 'skipped' }] },
  { submitted_at: iso(3), answers: [{ id: 'q1', status: 'correct' }, { id: 'q3', status: 'correct' }] },
  { submitted_at: iso(6), answers: [{ id: 'q1', status: 'correct' }, { id: 'zz', status: 'wrong' }] },
];
const practice = [
  { id: 'q1', status: 'correct', at: iso(13) }, { id: 'q4', status: 'wrong', at: iso(20, 19) }, { id: 'q2', status: 'wrong', at: iso(2) },
  { id: 'q5', status: 'correct', at: iso(2) }, { id: 'q1', status: 'correct', at: iso(13) },
];

test('progress (spaced revision) matches app.js', () => {
  const STATE = { results, practice, settings: {} };
  const L = legacy(['ymd', 'addDays', 'GAPS', 'progress'], { STATE });
  const ours = progress(results as never, practice as never);
  assert.deepEqual([...ours], [...L.progress()]);
  assert.deepEqual(ours.get('q4'), { seen: 1, wrong: 1, step: 0, due: '2026-12-22' });
});

test('pending, dueToday and qStat match app.js', () => {
  const STATE = { results, practice, settings: { questionSource: 'previous' } };
  const L = legacy(['ymd', 'addDays', 'GAPS', 'progress', 'settings', 'isVisible', 'pending', 'dueToday', 'qStat'], { STATE, BY_ID });
  const s = withDefaults(STATE.settings as never), vis = (q: unknown) => isVisible(q as never, s);
  const hist = progress(results as never, practice as never);
  assert.deepEqual(pending(hist, BY_ID, vis), L.pending());
  assert.deepEqual(dueToday(hist, BY_ID, vis, ymd()), L.dueToday());
  assert.deepEqual(dueToday(hist, BY_ID, () => true, '2026-12-04').map(q => q.id).sort(), ['q2']);
  for (const id of ['q1', 'q2', 'q3', 'q4', 'nope']) assert.deepEqual(qStat(id, results as never, practice as never), L.qStat(id));
});

test('weakTopics: accuracy per topic, weakest first', () => {
  const hist = progress(results as never, practice as never);
  const w = weakTopics(hist, BY_ID);
  assert.ok(w.every((x, i) => i === 0 || w[i - 1][1] <= x[1]));
  const seen = w.reduce((a, x) => a + x[2], 0);
  assert.equal(seen, [...hist].filter(([id]) => BY_ID.has(id)).reduce((a, [, h]) => a + h.seen, 0));
});
