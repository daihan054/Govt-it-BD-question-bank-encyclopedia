/// <reference types="node" />
import assert from 'node:assert/strict';
import { test } from 'node:test';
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
