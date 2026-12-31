/// <reference types="node" />
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { cleanProgress } from './clean';
import { mergeProgress } from './merge';
import { createProgressStore } from './progressStore';
import { KEEP_REMOVED_MS, pruneStamps, stamp } from './stamps';
import { assembleDownload, cloudDocs, GONE, planUpload } from './sync/cloudDocs';
import type { Progress } from './types';

const empty = (): Progress => ({ results: [], practice: [], written: [], writtenResults: [], drafts: {}, bookmarks: [], settings: {}, course: {} });
const both = (a: Progress, b: Progress) => [mergeProgress(a, b), mergeProgress(b, a)];

test('a bookmark removed on one device stays removed after a merge, either way round', () => {
  const phone = { ...empty(), bookmarks: [], stamps: { 'b:q1': -2000 } };
  const laptop = { ...empty(), bookmarks: ['q1', 'q2'], stamps: { 'b:q1': 1000 } };
  for (const out of both(phone, laptop)) assert.deepEqual(out.bookmarks.sort(), ['q2']);
});

test('a bookmark added again after the removal stays', () => {
  const phone = { ...empty(), bookmarks: [], stamps: { 'b:q1': -2000 } };
  const laptop = { ...empty(), bookmarks: ['q1'], stamps: { 'b:q1': 3000 } };
  for (const out of both(phone, laptop)) assert.deepEqual(out.bookmarks, ['q1']);
});

test('progress without stamps merges as before: the union of bookmarks', () => {
  const out = mergeProgress({ ...empty(), bookmarks: ['a'] }, { bookmarks: ['b', 'a'] });
  assert.deepEqual(out.bookmarks, ['a', 'b']);
});

test('a draft cleared on one device stays cleared; a newer edit wins', () => {
  const cleared = { ...empty(), drafts: {}, stamps: { 'd:w1': -5000 } };
  const old = { ...empty(), drafts: { w1: 'old text', w2: 'keep' }, stamps: { 'd:w1': 4000 } };
  for (const out of both(cleared, old)) assert.deepEqual(out.drafts, { w2: 'keep' });
  const newer = { ...empty(), drafts: { w1: 'new text' }, stamps: { 'd:w1': 6000 } };
  for (const out of both(cleared, newer)) assert.deepEqual(out.drafts, { w1: 'new text' });
  const local = { ...empty(), drafts: { w1: 'local' }, stamps: { 'd:w1': 1000 } };
  const cloud = { ...empty(), drafts: { w1: 'cloud' }, stamps: { 'd:w1': 9000 } };
  assert.deepEqual(mergeProgress(local, cloud).drafts, { w1: 'cloud' });
  assert.deepEqual(mergeProgress(cloud, local).drafts, { w1: 'cloud' });
});

test('without stamps a draft keeps the old rule: the local text wins', () => {
  assert.deepEqual(mergeProgress({ ...empty(), drafts: { x: 'local' } }, { drafts: { x: 'cloud', y: 'cloud' } }).drafts, { y: 'cloud', x: 'local' });
});

test('a setting changed later wins, whichever copy is merged into which', () => {
  const fresh = { ...empty(), settings: { cut: 60, perQSec: 30 }, stamps: { 's:cut': 9000 } };
  const stale = { ...empty(), settings: { cut: 40, perQSec: 45 }, stamps: { 's:cut': 1000, 's:perQSec': 1000 } };
  for (const out of both(fresh, stale)) assert.deepEqual({ cut: out.settings.cut, perQSec: out.settings.perQSec }, { cut: 60, perQSec: 45 });
});

test('a setting no copy stamped keeps the old rule: the incoming copy wins', () => {
  assert.deepEqual(mergeProgress({ ...empty(), settings: { cut: 50, perQSec: 30 } }, { settings: { cut: 70 } }).settings, { cut: 70, perQSec: 30 });
});

test('old removals are forgotten, sets are kept', () => {
  const now = 10 * KEEP_REMOVED_MS;
  const s = { 'b:old': -(now - KEEP_REMOVED_MS - 1), 'b:recent': -(now - 1000), 'b:on': 5 };
  assert.deepEqual(pruneStamps(s, now), { 'b:recent': -(now - 1000), 'b:on': 5 });
  assert.equal(stamp(undefined, 'b:x', false, 0)['b:x'], -1);
});

test('the store stamps bookmarks, drafts and settings', async () => {
  const store = createProgressStore({ now: () => new Date(1_800_000_000_000) });
  await store.getState().toggleBookmark('q1');
  await store.getState().toggleBookmark('q1');
  store.getState().saveDraft('w1', 'text');
  store.getState().saveDraft('w1', '  ');
  await store.getState().saveSettings({ cut: 70 });
  assert.deepEqual(store.getState().stamps, { 'b:q1': -1_800_000_000_000, 'd:w1': -1_800_000_000_000, 's:cut': 1_800_000_000_000 });
  await store.getState().flushPending();
});

test('cleanProgress keeps good stamps only', () => {
  const out = cleanProgress({ stamps: { 'b:q1': 5, 'd:w1': -7, 's:cut': 9, 'x:y': 1, 'b:z': 0, 'b:s': 'nope', 'b:big': 1e20, __proto__: 1 } });
  assert.deepEqual(out?.stamps, { 'b:q1': 5, 'd:w1': -7, 's:cut': 9 });
});

test('a cleared draft deletes its cloud document once per session', () => {
  const sent = new Map<string, unknown>();
  const data = { ...empty(), stamps: { 'd:c048d41b613e': -5, 'd:bad id': -5 } };
  const plan = planUpload(data, sent);
  assert.deepEqual(plan.drop, ['drafts/c048d41b613e']);
  sent.set('drafts/c048d41b613e', GONE);
  assert.deepEqual(planUpload(data, sent).drop, []);
  assert.ok(cloudDocs({ ...empty(), drafts: { c048d41b613e: 'x' } }).has('drafts/c048d41b613e'));
});

test('the download puts the draft documents back with the drafts in users/<uid>', () => {
  const out = assembleDownload({ drafts: { 'odd key': 'a' } }, { results: [], writtenResults: [], practice: [], written: [] }, [['w1', 'b'], ['w2', null]]);
  assert.deepEqual(out.drafts, { 'odd key': 'a', w1: 'b' });
});
