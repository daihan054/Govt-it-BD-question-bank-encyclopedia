/// <reference types="node" />
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createFirebaseProvider } from './firebase';

test('the firebase provider loads the SDK lazily and reports a signed-out user without touching Firestore', async () => {
  const p = createFirebaseProvider();
  assert.equal(p.kind, 'firebase');
  assert.deepEqual(p.account, { signedIn: false });
  const account = await new Promise(resolve => p.onAuthChange(resolve));
  assert.deepEqual(account, { signedIn: false });
  await p.flush({} as never);
  await p.save(null, {} as never);
});
