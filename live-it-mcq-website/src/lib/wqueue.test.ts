/// <reference types="node" />
import assert from 'node:assert/strict';
import { test } from 'node:test';
import type { AiErrorCode } from './aiTypes';
import type { AiSummary, KVStorage } from '../state/types';
import {
  backToAi, cleanRun, dropRun, enqueue, errorAction, finalRows, isFlagged, loadRun, markedCount, newRun, nextQueued, runKeyOf, saveRun,
  unmarked, unqueue, WEXAM_KEY, withAi, withPages, withSelf, withStatus, type WRun,
} from './wqueue';

const IDS = ['q1', 'q2', 'q3', 'q4'];
const sum = (got: number, flags?: string[]): AiSummary => ({ v: 1, m: 'fake', got, of: 10, conf: 0.7, at: '2026-12-29T00:00:00.000Z', ...(flags ? { flags } : {}) });

function mem(): KVStorage & { data: Map<string, string> } {
  const data = new Map<string, string>();
  return { data, getItem: k => data.get(k) ?? null, setItem: (k, v) => void data.set(k, v), removeItem: k => void data.delete(k) } as KVStorage & { data: Map<string, string> };
}

test('runKeyOf: exam id and start time', () => {
  assert.equal(runKeyOf({ id: 'ws:database:NoSQL', startedAt: 123 }), 'ws:database:NoSQL@123');
});

test('queue: only questions with photos go in, in paper order, one at a time', () => {
  let run: WRun = newRun('k');
  run = withPages(run, 'q3', 2);
  run = withPages(run, 'q1', 1);
  run = enqueue(run, IDS);
  assert.equal(run.items.q2, undefined);
  assert.equal(run.items.q1.status, 'queued');
  assert.equal(run.items.q3.status, 'queued');
  assert.equal(nextQueued(IDS, run.items), 'q1');
  run = withAi(run, 'q1', sum(7), 'part');
  assert.equal(nextQueued(IDS, run.items), 'q3');
  run = withStatus(run, 'q3', 'flagged');
  assert.equal(nextQueued(IDS, run.items), null);
});

test('queue: enqueue leaves marked ones alone; only= re-sends just that one', () => {
  let run = withPages(withPages(newRun('k'), 'q1', 1), 'q2', 1);
  run = withAi(run, 'q1', sum(7), 'part');
  run = withStatus(run, 'q2', 'failed');
  run = enqueue(run, IDS);
  assert.equal(run.items.q1.status, 'done');
  assert.equal(run.items.q2.status, 'queued');
  run = withStatus(run, 'q2', 'flagged');
  run = enqueue(run, IDS, ['q2']);
  assert.equal(run.items.q2.status, 'queued');
  assert.equal(run.items.q1.status, 'done');
  run = unqueue(run, IDS);
  assert.equal(run.items.q2.status, 'none');
});

test('queue: a question without photos is never sent', () => {
  const run = enqueue(withPages(newRun('k'), 'q1', 0), IDS, ['q1']);
  assert.equal(nextQueued(IDS, run.items), null);
});

test('errors map to actions', () => {
  const want: Record<AiErrorCode, string> = {
    unreadable: 'flag', daily_quota: 'later', busy: 'cool', quota: 'cool', off: 'self', local: 'self', signed_out: 'self',
    cancelled: 'stop', network: 'retry', bad_reply: 'retry', appcheck: 'retry',
  };
  for (const [code, action] of Object.entries(want)) assert.equal(errorAction(code as AiErrorCode), action, code);
});

test('AI result: blank, illegible, off-topic and not-a-sheet are flagged', () => {
  assert.equal(isFlagged(['injection_attempt']), false);
  assert.equal(isFlagged(['illegible']), true);
  const run = withAi(withPages(newRun('k'), 'q1', 1), 'q1', sum(0, ['blank']), 'no');
  assert.equal(run.items.q1.status, 'flagged');
});

test('own marks override AI marks and keep the AI summary; backToAi restores them', () => {
  let run = withAi(withPages(newRun('k'), 'q1', 1), 'q1', sum(7), 'part');
  run = withSelf(run, 'q1', 9, 'ok');
  assert.deepEqual([run.items.q1.status, run.items.q1.got, run.items.q1.grade, run.items.q1.summary?.got], ['self', 9, 'ok', 7]);
  run = backToAi(run, 'q1');
  assert.deepEqual([run.items.q1.status, run.items.q1.got, run.items.q1.grade], ['done', 7, 'part']);
});

test('progress and final rows: an untouched question gets no grade event', () => {
  let run = withPages(withPages(newRun('k'), 'q1', 1), 'q3', 1);
  run = withAi(run, 'q1', sum(7), 'part');
  run = withSelf(run, 'q2', 5, 'part');
  assert.deepEqual(markedCount(IDS, run.items), { marked: 1, total: 2 });
  assert.equal(unmarked(IDS, run.items), 1);
  const rows = finalRows(IDS, run.items);
  assert.deepEqual(rows.graded, [true, true, true, false]);
  assert.deepEqual(rows.got, [7, 5, null, null]);
  assert.deepEqual(rows.grades, ['part', 'part', 'no', null]);
  assert.deepEqual(rows.summaries.map(s => s?.got ?? null), [7, null, null, null]);
});

test('storage: save, load, other runs and junk are ignored', () => {
  const st = mem();
  let run = withAi(withPages(newRun('k1'), 'q1', 2), 'q1', sum(7), 'part');
  run = { ...run, phase: 'mark', submittedAt: 5 };
  saveRun(run, st);
  const back = loadRun('k1', IDS, 10, st);
  assert.deepEqual(back, run);
  assert.deepEqual(loadRun('k2', IDS, 10, st), newRun('k2'));
  st.setItem(WEXAM_KEY, '{bad');
  assert.deepEqual(loadRun('k1', IDS, 10, st), newRun('k1'));
  dropRun(st);
  assert.equal(st.getItem(WEXAM_KEY), null);
});

test('cleanRun: clamps numbers, drops unknown questions, statuses and bad summaries', () => {
  const raw = {
    key: 'k', phase: 'nope', items: {
      q1: { pages: 99, status: 'weird', got: 50, grade: 'great', summary: { v: 1, got: 30, of: 10, at: 'x', miss: ['a', 3, 'b'], m: 'm', conf: 9 } },
      q2: { pages: -3, status: 'self', got: -1, summary: { v: 2 } },
      evil: { pages: 1, status: 'queued' },
      __proto__: { pages: 1 },
    },
  };
  const run = cleanRun(raw, 'k', IDS, 10);
  assert.equal(run.phase, 'paper');
  assert.deepEqual(Object.keys(run.items).sort(), ['q1', 'q2']);
  assert.deepEqual(run.items.q1, {
    pages: 10, status: 'none', got: 10, summary: { v: 1, m: 'm', got: 10, of: 10, conf: 1, at: 'x', miss: ['a', 'b'] },
  });
  assert.deepEqual(run.items.q2, { pages: 0, status: 'self', got: 0 });
});
