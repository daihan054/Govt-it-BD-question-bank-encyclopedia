/// <reference types="node" />
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { mergeCourse, mergeProgress, removeResults } from './merge';
import type { Progress, Result } from './types';

const res = (file: string, extra: Partial<Result> = {}): Result =>
  ({ exam_id: 'custom', exam_title: 't', submitted_at: '2026-01-01T00:00:00.000Z', answers: [], file, ...extra }) as unknown as Result;

const empty = (): Progress => ({ results: [], practice: [], written: [], writtenResults: [], drafts: {}, bookmarks: [], settings: {}, course: {} });

test('results: union by file, local copy wins, order local then new', () => {
  const a = res('a.json', { score: 1 }), b = res('b.json'), a2 = res('a.json', { score: 9 }), c = res('c.json');
  const out = mergeProgress({ ...empty(), results: [a, b] }, { results: [a2, c] });
  assert.deepEqual(out.results.map(r => r.file), ['a.json', 'b.json', 'c.json']);
  assert.equal(out.results[0], a);
});

test('results without a file from the other copy are ignored', () => {
  const out = mergeProgress(empty(), { results: [res(undefined as unknown as string), null as unknown as Result] });
  assert.equal(out.results.length, 0);
});

test('deleted: union, and deleted files are filtered from both copies', () => {
  const out = mergeProgress(
    { ...empty(), results: [res('a.json'), res('b.json')], writtenResults: [res('w1.json') as never], deleted: ['a.json'] },
    { results: [res('c.json'), res('a.json')], writtenResults: [res('w2.json') as never], deleted: ['c.json', 'w1.json', 'a.json'] },
  );
  assert.deepEqual(out.deleted, ['a.json', 'c.json', 'w1.json']);
  assert.deepEqual(out.results.map(r => r.file), ['b.json']);
  assert.deepEqual(out.writtenResults.map(r => r.file), ['w2.json']);
});

test('deleted is always set after a merge, even when empty', () => {
  const out = mergeProgress(empty(), {});
  assert.deepEqual(out.deleted, []);
  assert.ok('deleted' in out);
});

test('a deleted file coming back from another copy stays deleted', () => {
  const out = mergeProgress({ ...empty(), deleted: ['x.json'] }, { results: [res('x.json')] });
  assert.equal(out.results.length, 0);
});

test('practice and written: union by id + at, first position kept, later copy value used', () => {
  const p1 = { id: 'q1', status: 'wrong' as const, at: '2026-01-01T00:00:00.000Z' };
  const p2 = { id: 'q2', status: 'correct' as const, at: '2026-01-02T00:00:00.000Z' };
  const p1b = { ...p1, status: 'correct' as const };
  const out = mergeProgress({ ...empty(), practice: [p1, p2] }, { practice: [p1b, { id: 'q1', status: 'wrong', at: '2026-01-03T00:00:00.000Z' }] });
  assert.deepEqual(out.practice.map(e => e.id + e.at.slice(8, 10)), ['q101', 'q202', 'q103']);
  assert.equal(out.practice[0], p1b);
  const w = mergeProgress({ ...empty(), written: [{ id: 'w', grade: 'no', at: '1' }] }, { written: [{ id: 'w', grade: 'ok', at: '2' }, null as never] });
  assert.equal(w.written.length, 2);
});

test('bookmarks: union, local order first', () => {
  const out = mergeProgress({ ...empty(), bookmarks: ['b', 'a'] }, { bookmarks: ['c', 'a'] });
  assert.deepEqual(out.bookmarks, ['b', 'a', 'c']);
});

test('drafts: local wins; settings: the other copy wins', () => {
  const out = mergeProgress(
    { ...empty(), drafts: { x: 'local' }, settings: { cut: 50, perQSec: 30 } },
    { drafts: { x: 'cloud', y: 'cloud' }, settings: { cut: 70 } },
  );
  assert.deepEqual(out.drafts, { x: 'local', y: 'cloud' });
  assert.deepEqual(out.settings, { cut: 70, perQSec: 30 });
});

test('course: furthest t and d, done sticks, latest at', () => {
  const out = mergeCourse(
    { 1: { t: 300, d: 1000, done: true, at: '2026-01-01' }, 2: { t: 50, d: 900, at: '2026-01-05' } },
    { 1: { t: 100, d: 1000, done: false, at: '2026-01-09' }, 2: { t: 400, at: '2026-01-02' }, 3: { t: 10 } },
  );
  assert.deepEqual(out[1], { t: 300, d: 1000, done: true, at: '2026-01-09' });
  assert.deepEqual(out[2], { t: 400, d: 900, at: '2026-01-05', done: false });
  assert.deepEqual(out[3], { t: 10 });
});

test('course: entry only on this side is kept as is; missing at on both stays undefined', () => {
  const out = mergeCourse({ 4: { done: true } }, { 4: { t: 5 } });
  assert.deepEqual(JSON.parse(JSON.stringify(out[4])), { done: true, t: 5, d: 0 });
  assert.deepEqual(mergeCourse(undefined, undefined), {});
});

test('mergeProgress does not mutate its inputs', () => {
  const s = { ...empty(), bookmarks: ['a'], course: { 1: { t: 1 } } };
  const copy = JSON.stringify(s);
  mergeProgress(s, { bookmarks: ['b'], course: { 1: { t: 9 } } });
  assert.equal(JSON.stringify(s), copy);
});

test('removeResults: both lists, tombstones unioned; nothing to delete gives null', () => {
  const s = { ...empty(), results: [res('a.json'), res('b.json')], writtenResults: [res('w.json') as never], deleted: ['old.json'] };
  const out = removeResults(s, ['a.json'], ['w.json']);
  assert.ok(out);
  assert.deepEqual(out!.results.map(r => r.file), ['b.json']);
  assert.deepEqual(out!.writtenResults, []);
  assert.deepEqual(out!.deleted, ['old.json', 'a.json', 'w.json']);
  assert.equal(removeResults(s, [], []), null);
});

test('same output as app.js mergeProgress / mergeCourse on real and synthetic copies', async () => {
  const { legacy } = await import('../lib/legacyApp.testutil');
  const { readFileSync } = await import('node:fs');
  const snap = JSON.parse(readFileSync(new URL('./fixtures/legacy-snapshot.json', import.meta.url), 'utf8'));
  const cases: [Record<string, unknown>, Record<string, unknown>][] = [
    [snap, {}],
    [{ ...snap, deleted: undefined }, snap],
    [snap, { results: [res('custom_1.json'), res(snap.results[0].file, { score: 99 })], deleted: [snap.results[1].file], bookmarks: ['zz', snap.bookmarks[0]],
      practice: [snap.practice[0], { id: 'n', status: 'correct', at: '2026-02-02T00:00:00.000Z' }], drafts: { k: 'v' }, settings: { cut: 1 },
      course: { 3: { t: 9999, d: 3600, at: '2030-01-01T00:00:00.000Z' }, 7: { done: true } }, written: snap.written.slice(0, 2), writtenResults: snap.writtenResults }],
    [{ results: [], practice: [], bookmarks: [], settings: {}, written: [], writtenResults: [], drafts: {}, course: {} }, snap],
  ];
  for (const [mine, other] of cases) {
    const STATE = JSON.parse(JSON.stringify(mine));
    const old = legacy<{ mergeProgress(o: unknown): void }>(['mergeProgress', 'mergeCourse'], { STATE });
    old.mergeProgress(JSON.parse(JSON.stringify(other)));
    const ours = mergeProgress(JSON.parse(JSON.stringify(mine)), JSON.parse(JSON.stringify(other)));
    const keys = ['results', 'practice', 'written', 'writtenResults', 'drafts', 'bookmarks', 'settings', 'course', 'deleted'];
    const pick = (s: Record<string, unknown>) => JSON.stringify(Object.fromEntries(keys.map(k => [k, s[k]])));
    assert.equal(pick(ours as unknown as Record<string, unknown>), pick(STATE));
  }
});

test('cards: two devices merged per card by the newest review', () => {
  const A = 'aaaaaaaaaaaa', B = 'bbbbbbbbbbbb', C = 'cccccccccccc';
  const mine: Progress = { ...empty(), cards: { [A]: [1, 100, 5000], [B]: [3, 107, 5000] } };
  const out = mergeProgress(mine, { cards: { [A]: [2, 103, 6000], [B]: [0, 100, 4000], [C]: [-1, 100, 1] } });
  assert.deepEqual(out.cards, { [A]: [2, 103, 6000], [B]: [3, 107, 5000], [C]: [-1, 100, 1] });
  assert.deepEqual(mergeProgress(empty(), { cards: { [A]: [1, 1, 1] } }).cards, { [A]: [1, 1, 1] });
  assert.deepEqual(mergeProgress(mine, {}).cards, mine.cards);
  assert.deepEqual(mergeProgress(mine, { cards: null }).cards, mine.cards);
  assert.equal('cards' in mergeProgress(empty(), {}), false);
  assert.equal('cards' in mergeProgress(empty(), { cards: null }), false);
});
