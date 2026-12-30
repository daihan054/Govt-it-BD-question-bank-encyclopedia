/// <reference types="node" />
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { CLOUD_PUSH_DELAY_MS } from './cloudDocs';
import { createFirebaseProvider, firebaseAiHandles, firebaseHandles } from './firebase';

test('the firebase provider loads the SDK lazily and reports a signed-out user without touching Firestore', async () => {
  const p = createFirebaseProvider();
  assert.equal(p.kind, 'firebase');
  assert.deepEqual(p.account, { signedIn: false });
  const account = await new Promise(resolve => p.onAuthChange(resolve));
  assert.deepEqual(account, { signedIn: false });
  await p.flush({} as never);
  await p.save(null, {} as never);
});

test('AI handles share the sync app and do not start App Check without a site key', async () => {
  const h = await firebaseHandles();
  const a = await firebaseAiHandles('');
  assert.equal(a.app, h.app);
  assert.equal(a.db, h.db);
  assert.equal(a.auth, h.auth);
  assert.equal(a.appCheck, false);
  assert.equal(typeof a.ai.getTemplateGenerativeModel, 'function');
  const container = (a.app as unknown as { container: { getProvider(n: string): { isInitialized(): boolean } } }).container;
  assert.equal(container.getProvider('app-check').isInitialized(), false);
  assert.equal(await firebaseAiHandles(''), a);
  const model = a.ai.getTemplateGenerativeModel(a.ai.getAI(a.app, { backend: new a.ai.GoogleAIBackend(), useLimitedUseAppCheckTokens: true }));
  assert.equal(typeof model.generateContent, 'function');
});

/* a Firestore and Auth stand-in: documents by path, every setDoc logged */
function fakeSdk(docs: Record<string, string>, failReads = false) {
  const store = new Map(Object.entries(docs));
  const writes: string[] = [];
  let authCb: ((u: unknown) => void) | null = null;
  const F = {
    doc: (_db: unknown, ...p: string[]) => p.join('/'),
    collection: (_db: unknown, ...p: string[]) => p.join('/'),
    serverTimestamp: () => 'now',
    setDoc: async (path: string, v: { json: string }) => { writes.push(path); store.set(path, v.json); },
    deleteDoc: async (path: string) => { store.delete(path); },
    getDoc: async (path: string) => {
      if (failReads) throw new Error('offline');
      return { exists: () => store.has(path), data: () => ({ json: store.get(path) }) };
    },
    getDocs: async (path: string) => {
      if (failReads) throw new Error('offline');
      const hits = [...store].filter(([k]) => k.startsWith(path + '/') && !k.slice(path.length + 1).includes('/'));
      return { forEach: (f: (d: { data(): unknown }) => void) => hits.forEach(([, json]) => f({ data: () => ({ json }) })) };
    },
  };
  const A = { onAuthStateChanged: (_a: unknown, cb: (u: unknown) => void) => { authCb = cb; } };
  const sdk = { app: {}, A, F, auth: {}, db: {} } as never;
  return { store, writes, handles: async () => sdk, login: (uid: string) => (authCb as (u: unknown) => void)({ uid, displayName: '', email: '', photoURL: '' }) };
}

const local = (bookmarks: string[]) => ({ results: [], practice: [], written: [], writtenResults: [], drafts: {}, bookmarks, settings: {}, course: {} }) as never;

test('nothing is uploaded for an account before its cloud copy is read: a save made during the download does not overwrite it', async () => {
  const cloud = fakeSdk({ 'users/u1': JSON.stringify({ bookmarks: ['from-phone'], settings: {}, drafts: {}, course: {}, deleted: [] }) });
  const p = createFirebaseProvider({}, cloud.handles);
  await new Promise<void>(resolve => p.onAuthChange(a => a.signedIn && resolve()) && setTimeout(() => cloud.login('u1'), 0));
  await p.save(null, local(['laptop']));
  await new Promise(r => setTimeout(r, CLOUD_PUSH_DELAY_MS + 100));
  assert.deepEqual(cloud.writes, []);
  const got = await p.load();
  assert.deepEqual(got.bookmarks, ['from-phone']);
  await p.flush(local(['laptop', 'from-phone']));
  assert.deepEqual(JSON.parse(cloud.store.get('users/u1') as string).bookmarks, ['laptop', 'from-phone']);
  await p.save(null, local(['laptop', 'from-phone', 'more']));
  await new Promise(r => setTimeout(r, CLOUD_PUSH_DELAY_MS + 100));
  assert.deepEqual(JSON.parse(cloud.store.get('users/u1') as string).bookmarks, ['laptop', 'from-phone', 'more']);
});

test('after a failed download nothing is uploaded, and a save queued before the merge never uploads the unmerged copy', async () => {
  const down = fakeSdk({ 'users/u1': JSON.stringify({ bookmarks: ['from-phone'] }) }, true);
  const p = createFirebaseProvider({}, down.handles);
  await new Promise<void>(resolve => p.onAuthChange(a => a.signedIn && resolve()) && setTimeout(() => down.login('u1'), 0));
  await assert.rejects(p.load());
  await p.save(null, local(['laptop']));
  await p.flush(local(['laptop']));
  await new Promise(r => setTimeout(r, CLOUD_PUSH_DELAY_MS + 100));
  assert.deepEqual(down.writes, []);

  const up = fakeSdk({ 'users/u1': JSON.stringify({ bookmarks: ['from-phone'] }) });
  const q = createFirebaseProvider({}, up.handles);
  await new Promise<void>(resolve => q.onAuthChange(a => a.signedIn && resolve()) && setTimeout(() => up.login('u1'), 0));
  await q.save(null, local(['laptop']));
  await q.load();
  await q.flush(local(['laptop', 'from-phone']));
  await new Promise(r => setTimeout(r, CLOUD_PUSH_DELAY_MS + 100));
  assert.deepEqual(JSON.parse(up.store.get('users/u1') as string).bookmarks, ['laptop', 'from-phone']);
});
