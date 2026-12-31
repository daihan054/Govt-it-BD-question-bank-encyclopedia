/// <reference types="node" />
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { createProgressStore, normalize, serialize, type ProgressStoreOptions } from './progressStore';
import { LS_KEY, type Change, type KVStorage, type NewResult, type NewWrittenResult } from './types';

const fixture = (name: string) => readFileSync(new URL(`./fixtures/${name}`, import.meta.url), 'utf8');

class MemStorage implements KVStorage {
  data = new Map<string, string>();
  fail = false;
  writes = 0;
  constructor(init?: Record<string, string>) {
    Object.entries(init || {}).forEach(([k, v]) => this.data.set(k, v));
  }
  getItem(k: string) {
    return this.data.has(k) ? (this.data.get(k) as string) : null;
  }
  setItem(k: string, v: string) {
    if (this.fail) throw new Error('QuotaExceededError');
    this.writes++;
    this.data.set(k, v);
  }
  removeItem(k: string) {
    this.data.delete(k);
  }
}

const NOW = new Date('2026-12-26T09:21:35.786Z');
const make = (storage: MemStorage, extra: ProgressStoreOptions = {}) => createProgressStore({ storage, now: () => NOW, ...extra });

const newResult = (extra: Partial<NewResult> = {}): NewResult => ({
  exam_id: 'custom', exam_title: 'Cloud Computing — Cloud Service Models', submitted_at: NOW.toISOString(), time_used_sec: 3, time_limit_sec: 36,
  auto_submitted: false, marks: { correct: 1, wrong: -0.25 }, score: 1, max_score: 1, correct: 1, wrong: 0, skipped: 0, answers: [],
  scope: { topic: 'cloud-computing', sub: 'Cloud Service Models' }, ...extra,
});

for (const name of ['legacy-snapshot.json', 'legacy-snapshot-nodelete.json']) {
  test(`old snapshot ${name} loads and saves back byte-identical`, async () => {
    const raw = fixture(name);
    const storage = new MemStorage({ [LS_KEY]: raw });
    const store = make(storage);
    assert.equal(serialize(store.getState()), raw);
    await store.getState().saveSettings({});
    assert.equal(storage.getItem(LS_KEY), raw);
    store.getState().markClass(3, {});
    store.getState().deleteResults([], []);
    assert.equal(store.getState().results.length, JSON.parse(raw).results.length);
  });
}

test('an empty or broken key starts with the old defaults and no deleted key', async () => {
  for (const init of [{}, { [LS_KEY]: '{not json' }, { [LS_KEY]: 'null' }] as Record<string, string>[]) {
    const storage = new MemStorage(init);
    const store = make(storage);
    await store.getState().toggleBookmark('q1');
    const saved = JSON.parse(storage.getItem(LS_KEY) as string);
    assert.ok(saved.stamps['b:q1'] > 0, 'the bookmark is stamped');
    delete saved.stamps;
    assert.equal(JSON.stringify(saved), '{"results":[],"practice":[],"written":[],"writtenResults":[],"drafts":{},"bookmarks":["q1"],"settings":{},"course":{}}');
  }
});

test('a partial old snapshot gains the defaults the old init adds; unknown keys are dropped', () => {
  const s = normalize({ results: [], settings: { cut: 5 }, exams: [1] } as never);
  assert.equal(serialize(s), '{"results":[],"practice":[],"written":[],"writtenResults":[],"drafts":{},"bookmarks":[],"settings":{"cut":5},"course":{}}');
});

test('saveResult (static): names the file like the old Store.save, persists and pushes to the cloud', async () => {
  const storage = new MemStorage();
  const pushed: unknown[] = [];
  const store = make(storage, { cloud: full => pushed.push(full) });
  const file = await store.getState().saveResult(newResult({ exam_id: 'daily-2026-12-26' }));
  assert.equal(file, 'daily-2026-12-26_20261226092135786.json');
  const saved = JSON.parse(storage.getItem(LS_KEY) as string).results[0];
  assert.equal(saved.file, file);
  assert.deepEqual(Object.keys(saved).slice(-2), ['scope', 'file']);
  assert.equal(pushed.length, 1);
  const odd = await store.getState().saveResult(newResult({ exam_id: 'a b/ç!' }));
  assert.equal(odd, 'ab_20261226092135786.json');
  const blank = await store.getState().saveResult(newResult({ exam_id: '***' }));
  assert.equal(blank, 'exam_20261226092135786.json');
});

test('saveResult (static): a failed write is rolled back, reported and rethrown', async () => {
  const storage = new MemStorage();
  const errors: unknown[] = [];
  const store = make(storage, { onSaveError: e => errors.push(e) });
  storage.fail = true;
  await assert.rejects(store.getState().saveResult(newResult()));
  assert.equal(store.getState().results.length, 0);
  assert.equal(errors.length, 1);
});

test('saveWrittenResult (static): written_<stamp>.json', async () => {
  const storage = new MemStorage();
  const store = make(storage);
  const res: NewWrittenResult = { exam_id: 'w-daily', exam_title: 'দৈনিক Written', submitted_at: NOW.toISOString(), time_used_sec: 1, time_limit_sec: 2700, per_question: 10, max_score: 10, score: 5, answers: [] };
  assert.equal(await store.getState().saveWrittenResult(res), 'written_20261226092135786.json');
  assert.equal(JSON.parse(storage.getItem(LS_KEY) as string).writtenResults[0].file, 'written_20261226092135786.json');
});

test('practice, bookmarks, settings, written grades: same shapes as app.js', async () => {
  const storage = new MemStorage();
  const store = make(storage);
  const s = store.getState();
  assert.equal(await s.answerPractice('q1', 'wrong'), true);
  await s.toggleBookmark('a');
  await s.toggleBookmark('b');
  await s.toggleBookmark('a');
  await s.saveSettings({ cut: 60 });
  await s.saveSettings({ profileName: 'x' });
  await s.gradeWritten('w1', 'part');
  await s.gradeWritten('w2', 'no', 'w-daily');
  const saved = JSON.parse(storage.getItem(LS_KEY) as string);
  assert.equal(JSON.stringify(saved.practice), '[{"id":"q1","status":"wrong","at":"2026-12-26T09:21:35.786Z"}]');
  assert.deepEqual(saved.bookmarks, ['b']);
  assert.equal(JSON.stringify(saved.settings), '{"cut":60,"profileName":"x"}');
  assert.equal(JSON.stringify(saved.written), '[{"id":"w1","grade":"part","at":"2026-12-26T09:21:35.786Z"},{"id":"w2","grade":"no","at":"2026-12-26T09:21:35.786Z","exam":"w-daily"}]');
});

test('gradeWritten: without ai the event is byte-identical to before; with ai the field is added last', async () => {
  const storage = new MemStorage();
  const store = make(storage);
  const ai = { v: 1 as const, m: 'gemini-3.8-flash', got: 6.5, of: 10, conf: 0.7, flags: ['illegible'], miss: ['x'], note: 'n', at: NOW.toISOString() };
  await store.getState().gradeWritten('w1', 'part');
  await store.getState().gradeWritten('w2', 'no', 'w-daily');
  await store.getState().gradeWritten('w3', 'part', undefined, ai);
  await store.getState().gradeWritten('w4', 'ok', 'w-daily', ai);
  const saved = JSON.parse(storage.getItem(LS_KEY) as string).written;
  assert.equal(JSON.stringify(saved.slice(0, 2)), '[{"id":"w1","grade":"part","at":"2026-12-26T09:21:35.786Z"},{"id":"w2","grade":"no","at":"2026-12-26T09:21:35.786Z","exam":"w-daily"}]');
  assert.deepEqual(Object.keys(saved[2]), ['id', 'grade', 'at', 'ai']);
  assert.deepEqual(Object.keys(saved[3]), ['id', 'grade', 'at', 'exam', 'ai']);
  assert.deepEqual(saved[3].ai, ai);
});

test('soft saves report failures and resolve false', async () => {
  const storage = new MemStorage();
  const errors: unknown[] = [];
  const store = make(storage, { onSaveError: e => errors.push(e) });
  storage.fail = true;
  assert.equal(await store.getState().toggleBookmark('a'), false);
  assert.deepEqual(store.getState().bookmarks, ['a']);
  assert.equal(errors.length, 1);
});

test('drafts are saved 600 ms later, empty text removes the draft', async () => {
  const storage = new MemStorage();
  const store = make(storage);
  store.getState().saveDraft('w1', 'abc');
  store.getState().saveDraft('w2', 'x');
  assert.equal(storage.writes, 0);
  await new Promise(r => setTimeout(r, 650));
  assert.equal(storage.writes, 1);
  assert.deepEqual(JSON.parse(storage.getItem(LS_KEY) as string).drafts, { w1: 'abc', w2: 'x' });
  store.getState().saveDraft('w1', '   ');
  await store.getState().flushPending();
  assert.deepEqual(JSON.parse(storage.getItem(LS_KEY) as string).drafts, { w2: 'x' });
});

test('course: markClass stamps at, saveCourse debounces, saveCourse(true) saves at once', async () => {
  const storage = new MemStorage();
  const store = make(storage);
  store.getState().markClass(3, { t: 120, d: 3600 });
  store.getState().markClass(3, { done: true });
  store.getState().saveCourse();
  assert.equal(storage.writes, 0);
  await store.getState().saveCourse(true);
  assert.equal(storage.writes, 1);
  assert.equal(JSON.stringify(JSON.parse(storage.getItem(LS_KEY) as string).course), '{"3":{"t":120,"d":3600,"at":"2026-12-26T09:21:35.786Z","done":true}}');
  await store.getState().flushPending();
  assert.equal(storage.writes, 1);
});

test('deleteResults: removes from both lists, keeps tombstones, rolls back on failure', async () => {
  const storage = new MemStorage({ [LS_KEY]: fixture('legacy-snapshot.json') });
  const store = make(storage);
  const before = store.getState();
  const file = before.results[0].file, wfile = before.writtenResults[0].file;
  await store.getState().deleteResults([file], [wfile]);
  const saved = JSON.parse(storage.getItem(LS_KEY) as string);
  assert.equal(saved.results.some((r: { file: string }) => r.file === file), false);
  assert.equal(saved.writtenResults.length, 0);
  assert.deepEqual(saved.deleted, [...before.deleted!, file, wfile]);
  storage.fail = true;
  const keep = store.getState().results;
  await assert.rejects(store.getState().deleteResults([keep[0].file]));
  assert.equal(store.getState().results, keep);
});

test('mergeIn writes the browser copy but does not push to the cloud', () => {
  const storage = new MemStorage();
  let pushes = 0;
  const store = make(storage, { cloud: () => pushes++ });
  store.getState().mergeIn({ bookmarks: ['x'] });
  assert.equal(storage.getItem(LS_KEY), '{"results":[],"practice":[],"written":[],"writtenResults":[],"drafts":{},"bookmarks":["x"],"settings":{},"course":{},"deleted":[]}');
  assert.equal(pushes, 0);
});

test('export / import (static): the old file format and messages', async () => {
  const storage = new MemStorage({ [LS_KEY]: fixture('legacy-snapshot.json') });
  const store = make(storage);
  const { fileName, text } = store.getState().exportProgress();
  assert.match(fileName, /^livemcq-progress-\d{4}-\d\d-\d\d\.json$/);
  assert.equal(text, JSON.stringify(JSON.parse(fixture('legacy-snapshot.json')), null, 1));
  const other = createProgressStore({ storage: new MemStorage(), now: () => NOW });
  assert.equal(await other.getState().importProgress('nope'), 'bad-file');
  let pushed = 0;
  other.configure({ cloud: () => pushed++ });
  assert.equal(await other.getState().importProgress(text), 'ok');
  assert.equal(pushed, 1);
  assert.equal(serialize(other.getState()), fixture('legacy-snapshot.json'));
});

const localStore = (calls: Change[], extra: ProgressStoreOptions = {}) =>
  createProgressStore({
    mode: 'local',
    now: () => NOW,
    remote: async change => {
      calls.push(JSON.parse(JSON.stringify(change)));
      if (change.url === '/api/results') return { saved: 'custom_2026-12-26T152135786000.json' };
      if (change.url === '/api/written-results') return { saved: 'written_2026-12-26T152135786000.json' };
      return {};
    },
    ...extra,
  });

test('local mode: the server names the file; nothing is written to the browser', async () => {
  const calls: Change[] = [];
  const storage = new MemStorage();
  const store = localStore(calls, { storage: null });
  const file = await store.getState().saveResult(newResult());
  assert.equal(file, 'custom_2026-12-26T152135786000.json');
  assert.equal(store.getState().results[0].file, file);
  assert.equal(calls[0].url, '/api/results');
  assert.equal('file' in (calls[0].data as object), false);
  await store.getState().answerPractice('q', 'correct');
  await store.getState().deleteResults([file]);
  assert.deepEqual(calls.map(c => c.url), ['/api/results', '/api/practice', '/api/delete-results']);
  assert.deepEqual(calls[2].data, { files: [file] });
  assert.equal(storage.writes, 0);
});

test('local mode: a failed POST rolls the result back', async () => {
  const errors: unknown[] = [];
  const store = createProgressStore({ mode: 'local', remote: async () => { throw new Error('500'); }, onSaveError: e => errors.push(e) });
  await assert.rejects(store.getState().saveResult(newResult()));
  assert.equal(store.getState().results.length, 0);
  assert.equal(errors.length, 1);
});

test('local mode import: the same POST sequence as app.js', async () => {
  const calls: Change[] = [];
  const store = localStore(calls);
  store.getState().replaceAll({ results: [{ ...newResult(), file: 'a.json' }], deleted: [] });
  const data = {
    results: [{ ...newResult(), file: 'a.json' }, { ...newResult(), file: 'b.json' }, { ...newResult(), file: 'gone.json' }],
    writtenResults: [{ file: 'w.json', submitted_at: NOW.toISOString(), answers: [] }],
    practice: [{ id: 'p', status: 'wrong', at: '1' }],
    written: [],
    deleted: ['gone.json'],
  };
  assert.equal(await store.getState().importProgress(JSON.stringify(data)), 'ok');
  assert.deepEqual(calls.map(c => c.url), [
    '/api/results', '/api/written-results', '/api/delete-results', '/api/practice', '/api/bookmarks', '/api/drafts', '/api/settings', '/api/course',
  ]);
  assert.equal((calls[0].data as { file: string }).file, 'b.json');
  assert.deepEqual(calls[2].data, { files: ['gone.json'] });
});

test('replaceAll and configure', () => {
  const store = createProgressStore({ hydrated: false });
  assert.equal(store.getState().hydrated, false);
  store.getState().replaceAll({ bookmarks: ['z'] });
  assert.equal(store.getState().hydrated, true);
  assert.deepEqual(store.getState().bookmarks, ['z']);
  store.configure({ mode: 'local' });
  assert.equal(store.getState().mode, 'local');
});

test('toggleMemo: marks, unmarks with the time, saves the whole map; a snapshot without memo keeps no memo key', async () => {
  const storage = new MemStorage({ [LS_KEY]: fixture('legacy-snapshot.json') });
  const store = make(storage);
  assert.equal(serialize(store.getState()).includes('"memo"'), false);
  const id = 'abcdef012345';
  await store.getState().toggleMemo(id);
  assert.ok((store.getState().memo as Record<string, number>)[id] > 0);
  await store.getState().toggleMemo(id);
  assert.ok((store.getState().memo as Record<string, number>)[id] < 0);
  await store.getState().toggleMemo(id, true);
  assert.ok(JSON.parse(storage.getItem(LS_KEY) as string).memo[id] > 0);
});

test('clearLocal (sign-out): a pending draft or course save, the pagehide flush or a later change never writes the progress back', async () => {
  const storage = new MemStorage({ [LS_KEY]: fixture('legacy-snapshot.json') });
  const store = make(storage);
  store.getState().saveDraft('w1', 'my answer');
  store.getState().markClass(3, { t: 10 });
  store.getState().saveCourse();
  store.getState().clearLocal();
  assert.equal(storage.getItem(LS_KEY), null);
  await store.getState().flushPending();
  store.getState().markClass(3, { t: 20 });
  store.getState().saveCourse();
  await store.getState().toggleBookmark('x');
  await new Promise(r => setTimeout(r, 650));
  await store.getState().flushPending();
  assert.equal(storage.getItem(LS_KEY), null);
});

test('a full browser storage still sends every change to the cloud, and a merge from the cloud still happens', async () => {
  const storage = new MemStorage();
  const errors: unknown[] = [];
  const pushed: string[][] = [];
  const store = make(storage, { onSaveError: e => errors.push(e), cloud: full => pushed.push(full.bookmarks) });
  storage.fail = true;
  assert.equal(await store.getState().toggleBookmark('a'), false);
  assert.deepEqual(pushed, [['a']]);
  await assert.rejects(store.getState().saveResult(newResult()));
  assert.equal(pushed.length, 2);
  assert.equal(errors.length, 2);
  store.getState().mergeIn({ bookmarks: ['cloud'] });
  assert.deepEqual(store.getState().bookmarks, ['a', 'cloud']);
  assert.equal(errors.length, 3);
  assert.equal(await store.getState().importProgress(JSON.stringify({ bookmarks: ['file'] })), 'failed');
  assert.deepEqual(pushed.at(-1), ['a', 'cloud', 'file']);
});

test('local mode import: written results and practice / written events the server already has are not sent again', async () => {
  const calls: Change[] = [];
  const store = localStore(calls);
  const w = { exam_id: 'w', exam_title: 'W', submitted_at: NOW.toISOString(), time_used_sec: 1, time_limit_sec: 2, per_question: 10, max_score: 10, score: 5, answers: [], file: 'w.json' };
  const p = { id: 'p', status: 'wrong' as const, at: '2026-12-26T09:21:35.786Z' };
  const g = { id: 'g', grade: 'ok' as const, at: '2026-12-26T09:21:35.786Z' };
  store.getState().replaceAll({ writtenResults: [w], practice: [p], written: [g] });
  const text = JSON.stringify({ writtenResults: [w, { ...w, file: 'new.json' }], practice: [p, { ...p, at: '2026-12-27T00:00:00.000Z' }], written: [g] });
  assert.equal(await store.getState().importProgress(text), 'ok');
  assert.deepEqual(calls.map(c => c.url), ['/api/written-results', '/api/practice', '/api/bookmarks', '/api/drafts', '/api/settings', '/api/course']);
  assert.equal((calls[0].data as { file: string }).file, 'new.json');
  assert.deepEqual(calls[1].data, [{ ...p, at: '2026-12-27T00:00:00.000Z' }]);
  assert.equal(await store.getState().importProgress(text), 'ok');
  assert.deepEqual(calls.slice(6).map(c => c.url), ['/api/bookmarks', '/api/drafts', '/api/settings', '/api/course']);
});
