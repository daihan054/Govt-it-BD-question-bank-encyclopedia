/// <reference types="node" />
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { analysePaper, normMiss, rowsOfResult, type PaperRow } from './wanalysis';

const row = (topic: string, got: number, miss: string[] = [], o: Partial<PaperRow> = {}): PaperRow =>
  ({ topic, marks: 10, got, answered: true, flagged: false, miss, ...o });

test('normMiss: case, spaces and edge punctuation do not matter', () => {
  assert.equal(normMiss('  Comparison   Table. '), 'comparison table');
  assert.equal(normMiss('• comparison table;'), 'comparison table');
  assert.equal(normMiss('উদাহরণ দাও।'), 'উদাহরণ দাও');
  assert.equal(normMiss(''), '');
});

test('analysePaper: totals, answered, unanswered and flagged', () => {
  const s = analysePaper([
    row('database', 7), row('database', 0, [], { answered: false }), row('network', 2.5, [], { flagged: true }), row('os', 10),
  ]);
  assert.equal(s.total, 19.5);
  assert.equal(s.max, 40);
  assert.equal(s.pct, 49);
  assert.equal(s.answered, 3);
  assert.equal(s.unanswered, 1);
  assert.equal(s.flagged, 1);
});

test('analysePaper: weakest topics first, full-marks topics left out, at most 3', () => {
  const s = analysePaper([row('a', 9), row('b', 2), row('c', 5), row('c', 5), row('d', 10), row('e', 0)]);
  assert.deepEqual(s.weakest.map(t => [t.topic, t.got, t.max, t.pct]), [['e', 0, 10, 0], ['b', 2, 10, 20], ['c', 10, 20, 50]]);
});

test('analysePaper: missing points seen in two or more answers, most seen first, top 5, once per answer', () => {
  const s = analysePaper([
    row('a', 5, ['Comparison table', 'Example', 'comparison table.']),
    row('a', 5, ['comparison  TABLE', 'Example', 'Diagram']),
    row('b', 5, ['Example', 'Diagram', 'Conclusion']),
    row('b', 5, ['Only once']),
  ]);
  assert.deepEqual(s.repeated, [{ text: 'Example', n: 3 }, { text: 'Comparison table', n: 2 }, { text: 'Diagram', n: 2 }]);
  const many = analysePaper([row('a', 1, ['p1', 'p2', 'p3', 'p4', 'p5', 'p6']), row('a', 1, ['p1', 'p2', 'p3', 'p4', 'p5', 'p6'])]);
  assert.equal(many.repeated.length, 5);
});

test('analysePaper: an empty paper', () => {
  assert.deepEqual(analysePaper([]), { total: 0, max: 0, pct: 0, answered: 0, unanswered: 0, flagged: 0, weakest: [], repeated: [] });
});

test('rowsOfResult: from a saved result', () => {
  const rows = rowsOfResult([
    { topic: 'a', marks: 10, got: 7, ai: { miss: ['x'] } },
    { topic: 'a', marks: 10, got: 0 },
    { topic: 'b', marks: 10, got: 0, ai: { flags: ['illegible'] } },
  ]);
  assert.deepEqual(rows.map(r => [r.answered, r.flagged, r.miss]), [[true, false, ['x']], [false, false, undefined], [true, true, undefined]]);
});
