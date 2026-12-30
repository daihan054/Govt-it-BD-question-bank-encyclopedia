/// <reference types="node" />
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { dropRunning, isDark, keepRunning, keepWRunning, running, setDark, wRunning } from './session';
import type { KVStorage, RunningExam } from './types';

const mem = (): KVStorage & { data: Map<string, string> } => {
  const data = new Map<string, string>();
  return { data, getItem: k => data.get(k) ?? null, setItem: (k, v) => void data.set(k, v), removeItem: k => void data.delete(k) };
};

test('running exams and the dark flag use the old keys and formats', () => {
  const s = mem();
  const S: RunningExam = { id: 'custom', title: 't', minutes: 1, ids: ['a'], marks: { correct: 1, wrong: -0.25 }, startedAt: 1, answers: { a: 0 }, scope: null };
  assert.equal(running(s), null);
  keepRunning(S, s);
  assert.equal(s.data.get('livemcq-running'), JSON.stringify(S));
  assert.deepEqual(running(s), S);
  dropRunning(s);
  assert.equal(running(s), null);
  keepWRunning({ id: 'w-daily', title: 'w', minutes: 45, marks: 10, ids: [], startedAt: 2 }, s);
  assert.equal(wRunning(s)?.id, 'w-daily');
  s.data.set('livemcq-running', '{bad');
  assert.equal(running(s), null);
  setDark(true, s);
  assert.equal(s.data.get('livemcq-dark'), '1');
  assert.equal(isDark(s), true);
  setDark(false, s);
  assert.equal(s.data.get('livemcq-dark'), '');
  assert.equal(isDark(s), false);
  assert.equal(running(null), null);
});

test('a running exam the screens cannot run is no running exam', () => {
  const s = mem();
  const S = { id: 'custom', title: 't', minutes: 1, ids: ['a'], marks: { correct: 1, wrong: -0.25 }, startedAt: 1, answers: {}, scope: null };
  for (const bad of [5, 'x', [], null, {}, { ...S, ids: 'a' }, { ...S, ids: undefined }, { ...S, answers: null }, { ...S, answers: [1] }, { ...S, minutes: '1' }, { ...S, minutes: null }]) {
    s.data.set('livemcq-running', JSON.stringify(bad));
    assert.equal(running(s), null, JSON.stringify(bad));
  }
  s.data.set('livemcq-running', JSON.stringify(S));
  assert.deepEqual(running(s), S);
});
