/// <reference types="node" />
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { createProgressStore, serialize } from '../progressStore';
import { LS_KEY, type Change, type KVStorage, type Progress } from '../types';
import { connectSync } from './connect';
import type { Account, LoadedProgress, SyncProvider, SyncStatus } from './types';

const snapText = readFileSync(new URL('../fixtures/legacy-snapshot.json', import.meta.url), 'utf8');

const mem = (init: Record<string, string> = {}): KVStorage & { data: Map<string, string> } => {
  const data = new Map(Object.entries(init));
  return { data, getItem: k => data.get(k) ?? null, setItem: (k, v) => void data.set(k, v), removeItem: k => void data.delete(k) };
};

function fakeCloud(remote: LoadedProgress, fail = false) {
  let cb: ((a: Account) => void) | null = null;
  const flushed: Progress[] = [], pushed: Progress[] = [];
  const p: SyncProvider = {
    kind: 'firebase', account: { signedIn: false },
    load: async () => { if (fail) throw new Error('rules'); return JSON.parse(JSON.stringify(remote)); },
    save: async (_c, full) => void pushed.push(full),
    flush: async full => void flushed.push(full),
    deleteResults: async () => {},
    onAuthChange: f => { cb = f; f({ signedIn: false }); return () => {}; },
    signIn: async () => {}, signOut: async () => {},
  };
  return { p, flushed, pushed, login: (a: Account) => (cb as (a: Account) => void)(a) };
}

const noLocal = (): SyncProvider => ({ load: async () => { throw new Error('html'); } }) as unknown as SyncProvider;

test('static: sign-in merges the cloud copy into the browser copy, then uploads the merged copy', async () => {
  const storage = mem();
  const store = createProgressStore({ storage, hydrated: false });
  await store.getState().toggleBookmark('local-only');
  const status: Partial<SyncStatus>[] = [];
  const cloud = fakeCloud(JSON.parse(snapText));
  await connectSync({ store, setStatus: s => status.push(s), tryLocal: true, local: noLocal, firebase: () => cloud.p, saveError: () => () => {} });
  assert.equal(store.getState().mode, 'static');
  assert.equal(store.getState().hydrated, true);
  assert.deepEqual(status.slice(0, 2), [{ mode: 'static', ready: true }, { account: { signedIn: false } }]);
  cloud.login({ signedIn: true, name: 'N', email: 'e@x', photo: '' });
  await new Promise(r => setTimeout(r, 10));
  const st = store.getState();
  assert.deepEqual(st.bookmarks, ['local-only', ...JSON.parse(snapText).bookmarks]);
  assert.equal(st.results.length, JSON.parse(snapText).results.length);
  assert.equal(storage.getItem(LS_KEY), serialize(st));
  assert.equal(cloud.flushed.length, 1);
  assert.equal(serialize(cloud.flushed[0]), serialize(st));
  assert.deepEqual(status.slice(-2), [
    { account: { signedIn: true, name: 'N', email: 'e@x', photo: '', syncing: true } },
    { account: { signedIn: true, name: 'N', email: 'e@x', photo: '', syncing: false, ok: true } },
  ]);
  await store.getState().toggleBookmark('after');
  assert.equal(cloud.pushed.length, 1);
});

test('static: a failed cloud load is reported on the account', async () => {
  const store = createProgressStore({ storage: mem() });
  const status: Partial<SyncStatus>[] = [];
  const cloud = fakeCloud({}, true);
  await connectSync({ store, setStatus: s => status.push(s), tryLocal: false, local: noLocal, firebase: () => cloud.p, saveError: () => () => {}, logError: () => {} });
  cloud.login({ signedIn: true, name: '', email: '', photo: '' });
  await new Promise(r => setTimeout(r, 10));
  assert.deepEqual(status.at(-1), { account: { signedIn: true, name: '', email: '', photo: '', syncing: false, ok: false } });
});

test('static: a failed cloud load is tried again when the browser is back online', async () => {
  const g = globalThis as unknown as { window?: EventTarget };
  const had = g.window;
  g.window = new EventTarget();
  try {
    const store = createProgressStore({ storage: mem() });
    const status: Partial<SyncStatus>[] = [];
    let fail = true;
    const cloud = fakeCloud(JSON.parse(snapText));
    const load = cloud.p.load;
    cloud.p.load = async () => { if (fail) throw new Error('offline'); return load(); };
    await connectSync({ store, setStatus: s => status.push(s), tryLocal: false, local: noLocal, firebase: () => cloud.p, saveError: () => () => {}, logError: () => {} });
    cloud.login({ signedIn: true, name: '', email: '', photo: '' });
    await new Promise(r => setTimeout(r, 10));
    assert.equal(status.at(-1)?.account?.ok, false);
    fail = false;
    g.window.dispatchEvent(new Event('online'));
    await new Promise(r => setTimeout(r, 10));
    assert.equal(status.at(-1)?.account?.ok, true);
    assert.equal(store.getState().results.length, JSON.parse(snapText).results.length);
    assert.equal(cloud.flushed.length, 1);
  } finally {
    if (had === undefined) delete g.window;
    else g.window = had;
  }
});

test('local: the server state replaces the store and every change goes to the server', async () => {
  const storage = mem({ [LS_KEY]: snapText });
  const store = createProgressStore({ storage, hydrated: false });
  const calls: Change[] = [];
  const local = {
    kind: 'local', account: { signedIn: false },
    load: async () => ({ results: [], bookmarks: ['srv'], settings: {}, practice: [], exams: [{ id: 'e', title: 'E', minutes: 5, ids: ['a'] }], deleted: [] }),
    save: async (c: Change) => { calls.push(c); return {}; },
  } as unknown as SyncProvider;
  const status: Partial<SyncStatus>[] = [];
  let cloudMade = false;
  await connectSync({ store, setStatus: s => status.push(s), tryLocal: true, local: () => local, firebase: () => { cloudMade = true; return null as never; }, saveError: () => () => {} });
  assert.equal(cloudMade, false);
  assert.equal(store.getState().mode, 'local');
  assert.deepEqual(store.getState().bookmarks, ['srv']);
  assert.deepEqual(status, [{ mode: 'local', ready: true, exams: [{ id: 'e', title: 'E', minutes: 5, ids: ['a'] }] }]);
  await store.getState().toggleBookmark('x');
  assert.deepEqual(calls, [{ url: '/api/bookmarks', data: ['srv', 'x'] }]);
  assert.equal(storage.getItem(LS_KEY), snapText);
});
