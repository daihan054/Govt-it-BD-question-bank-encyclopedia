/// <reference types="node" />
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { barHeight, dateOf, nextDue, preview, weekday, weekLabels } from './model';

/* 2026-01-01 (a Thursday) as a day number */
const D = Date.UTC(2026, 0, 1) / 86_400_000;

test('dates of day numbers', () => {
  assert.equal(weekday(0), 'Thu');
  assert.equal(weekday(D), 'Thu');
  assert.equal(dateOf(D + 1), 'Fri, 2 Jan');
  assert.deepEqual(weekLabels(D), ['Today', 'Fri', 'Sat', 'Sun', 'Mon', 'Tue', 'Wed']);
});

test('nextDue: the nearest later card, none when every card is due, mastered or hidden', () => {
  const later = (due: number) => ({ status: 'later' as const, due });
  assert.deepEqual(nextDue([later(D + 7), later(D + 3), { status: 'due', due: D }], D), { day: D + 3, days: 3 });
  assert.equal(nextDue([{ status: 'mastered', due: D + 2 }, { status: 'hidden', due: D }, { status: 'new', due: D }], D), null);
  assert.equal(nextDue([], D), null);
});

test('barHeight: empty days have no bar, small counts stay visible', () => {
  assert.equal(barHeight(0, 10, 80), 0);
  assert.equal(barHeight(10, 10, 80), 80);
  assert.equal(barHeight(1, 100, 80), 6);
  assert.equal(barHeight(3, 0, 80), 0);
});

test('preview: the first line as plain text', () => {
  assert.equal(preview('\n  **What is** a [key](https://x.y)?\nA. one'), 'What is a key?');
  assert.equal(preview('![fig](a.png) Find $x^2$'), '[image] Find x^2');
  assert.equal(preview('<b>Bold</b> text'), 'Bold text');
  assert.equal(preview('x'.repeat(200), 10), `${'x'.repeat(9)}…`);
  assert.equal(preview(''), '');
});
