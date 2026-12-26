/// <reference types="node" />
import assert from 'node:assert/strict';
import { test } from 'node:test';
import type { Progress } from '../state/types';
import { addDays, ymd } from './dates';
import { progress } from './history';
import { legacy } from './legacyApp.testutil';
import { visibleBank, withDefaults } from './settings';
import { activityDays, answeredCount, awards, bestScore, compassStats, heatCls, homeCounts, profileStats, streakDays, topicMastery } from './stats';
import { testBank } from './testBank.testutil';

process.env.TZ = 'Asia/Dhaka';

const BANK = testBank(400);
const BY_ID = new Map(BANK.map(q => [q.id, q]));
const today = ymd();
const at = (daysAgo: number) => new Date(Date.parse(addDays(today, -daysAgo) + 'T06:00:00.000Z')).toISOString();
const ids = BANK.map(q => q.id);
const state: Progress = {
  results: [
    { exam_id: 'daily-x', submitted_at: at(0), score: 3, max_score: 4, answers: ids.slice(0, 30).map((id, i) => ({ id, status: i % 3 ? 'correct' : 'wrong' })) },
    { exam_id: 'custom', submitted_at: at(2), score: 1, max_score: 10, answers: ids.slice(20, 40).map(id => ({ id, status: 'correct' })) },
  ] as never,
  practice: [{ id: ids[50], status: 'wrong', at: at(1) }, { id: ids[51], status: 'correct', at: at(5) }, { id: 'gone', status: 'correct', at: at(1) }],
  written: [{ id: 'w', grade: 'ok', at: at(3) }],
  writtenResults: [{ submitted_at: at(9) }] as never,
  drafts: {}, bookmarks: ['a', 'b'], settings: {}, course: {},
};

test('topicMastery matches app.js', () => {
  const STATE = { ...state, settings: { questionSource: 'previous' } };
  const L = legacy(['ymd', 'addDays', 'GAPS', 'progress', 'settings', 'gradable', 'isVisible', 'visibleBank', 'topicMastery'], { STATE, BANK, BY_ID });
  const vis = visibleBank(BANK, withDefaults(STATE.settings as never));
  assert.deepEqual(topicMastery(vis, BY_ID, progress(state.results, state.practice)), L.topicMastery());
});

test('activity days and streak match app.js', () => {
  const L = legacy(['ymd', 'addDays', 'activityDays', 'streakDays'], { STATE: state });
  assert.deepEqual([...activityDays(state)].sort(), [...L.activityDays()].sort());
  assert.equal(streakDays(activityDays(state)), L.streakDays());
  assert.equal(streakDays(activityDays(state)), 4);
  assert.equal(streakDays(new Set([addDays(today, -1), addDays(today, -2)])), 2);
  assert.equal(streakDays(new Set([addDays(today, -2)])), 0);
});

test('heat classes', () => {
  assert.deepEqual([null, 0.2, 0.5, 0.74, 0.75, 1].map(heatCls), ['h0', 'h1', 'h2', 'h2', 'h3', 'h3']);
});

test('awards and profile numbers', () => {
  const m = topicMastery(BANK, BY_ID, progress(state.results, state.practice));
  const a = awards(state, m);
  assert.equal(a.answered, 53);
  assert.equal(answeredCount(state), 53);
  assert.equal(a.exams, 2);
  assert.equal(a.streak, 4);
  assert.equal(a.badges.find(b => b.ic === '🏆')?.val, 75);
  assert.equal(bestScore(state), 0.75);
  assert.equal(a.badges.find(b => b.ic === '🔥')?.done, true);
  assert.equal(a.badges.find(b => b.ic === '🎯')?.pct, 5);
  const p = profileStats(state, m, progress(state.results, state.practice), BY_ID);
  assert.equal(p.exams, 3);
  assert.equal(p.bookmarks, 2);
  assert.equal(p.since, addDays(today, -9));
  assert.equal(p.wgraded, 1);
  const h = homeCounts(state);
  assert.equal(h.examsToday, 1);
  assert.ok(h.done.has('daily-x'));
});

test('compass accuracy is the share of correct answers over the topics (app.js showed NaN%)', () => {
  const hist = progress(state.results, state.practice);
  const m = topicMastery(BANK, BY_ID, hist);
  const c = compassStats(m, 0);
  const counted = new Set(m.map(t => t.topic));
  let seen = 0, correct = 0;
  for (const [id, v] of hist) {
    const q = BY_ID.get(id);
    if (!q || !counted.has(q.topic)) continue;
    seen += v.seen;
    correct += Math.max(0, v.seen - v.wrong);
  }
  assert.ok(seen > 0);
  assert.equal(c.acc, Math.round((correct / seen) * 100));
  assert.ok(!Number.isNaN(c.acc));
  assert.equal(compassStats(topicMastery(BANK, BY_ID, new Map()), 0).acc, 0);
  assert.ok(c.weak.length <= 5);
  assert.equal(c.it.length + c.general.length, m.length);
});
