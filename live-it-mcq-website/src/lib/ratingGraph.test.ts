/// <reference types="node" />
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { graphSummary, keepInside, layoutGraph, nearestPoint, shortDate, type GraphPoint } from './ratingGraph';

const day = (i: number) => new Date(2026, 0, 1 + i, 12).toISOString();
const make = (ratings: number[]): GraphPoint[] => ratings.map((rating, i) => ({ rating, at: day(i) }));

test('one exam: a line from 0 at the left to the rating at the right', () => {
  const g = layoutGraph(make([90]), 360, 220);
  assert.equal(g.x.length, 2);
  assert.equal(g.x[0], g.plot.left);
  assert.equal(g.x[1], g.plot.right);
  assert.equal(g.y[0], g.plot.bottom);
  assert.ok(g.y[1] < g.y[0] && g.y[1] > g.plot.top);
  assert.deepEqual(g.dots, [1]);
  assert.equal(g.max, 1);
  assert.deepEqual(g.yLabels.map(l => l.value), [0]);
  assert.deepEqual(g.dates.map(d => d.text), ['1 Jan 2026']);
});

test('two exams are evenly spaced and the highest point is found', () => {
  const g = layoutGraph(make([500, 450]), 360, 220);
  assert.equal(g.x[1], (g.x[0] + g.x[2]) / 2);
  assert.equal(g.max, 1);
  assert.deepEqual(g.bands.map(b => b.key), ['newbie', 'pupil']);
  assert.deepEqual(g.yLabels.map(l => l.value), [0, 400]);
  assert.equal(g.dates.length, 2);
});

test('a rating that stays at 0 still draws', () => {
  const g = layoutGraph(make([0, 0]), 360, 220);
  assert.equal(g.max, 1);
  assert.doesNotMatch(g.path, /NaN|Infinity/);
});

test('2000 exams: dots, dates and rating labels never touch, everything stays inside', () => {
  const pts = make(Array.from({ length: 2000 }, (_, i) => Math.round(i * 1.75 + 60 * Math.sin(i / 9) + 60)));
  for (const width of [280, 358, 900]) {
    const g = layoutGraph(pts, width, 220);
    assert.equal(g.x.length, 2001);
    assert.ok(g.dots.includes(g.max));
    const xs = g.dots.map(i => g.x[i]).sort((a, b) => a - b);
    xs.slice(1).forEach((x, i) => assert.ok(x - xs[i] >= 10.8));
    g.yLabels.slice(1).forEach((l, i) => assert.ok(g.yLabels[i].y - l.y >= 14));
    assert.ok(g.dates.length >= 2);
    g.dates.forEach(d => assert.ok(d.x > 0 && d.x < width));
    assert.ok(g.y.every(y => y >= g.plot.top && y <= g.plot.bottom));
    assert.ok(Math.abs(g.bands.reduce((s, b) => s + b.height, 0) - (g.plot.bottom - g.plot.top)) < 1);
  }
});

test('the nearest exam is never the start point or past the end', () => {
  const g = layoutGraph(make([100, 200, 300]), 360, 220);
  assert.equal(nearestPoint(g, -50), 1);
  assert.equal(nearestPoint(g, g.x[2] + 3), 2);
  assert.equal(nearestPoint(g, 5000), 3);
});

test('exams on one day show the date once; a broken date is left out', () => {
  const at = day(0);
  assert.equal(layoutGraph([{ rating: 50, at }, { rating: 90, at }], 360, 220).dates.length, 1);
  assert.equal(shortDate('x'), '');
  assert.equal(layoutGraph([{ rating: 50, at: 'x' }], 360, 220).dates.length, 0);
});

test('a label is kept inside its box', () => {
  assert.ok(keepInside(0, 'Max 100', 0, 300) > 20);
  assert.ok(keepInside(300, 'Max 100', 0, 300) < 280);
});

test('the summary says the count, the dates, the rating now and the highest', () => {
  assert.equal(graphSummary(make([500, 390])), 'Rating graph: 2 rated exams, 1 Jan 2026 to 2 Jan 2026. Now 390, Newbie. Highest 500, Pupil.');
  assert.equal(graphSummary(make([90])), 'Rating graph: 1 rated exam, 1 Jan 2026. Now 90, Newbie. Highest 90, Newbie.');
  assert.equal(graphSummary([]), '');
});
