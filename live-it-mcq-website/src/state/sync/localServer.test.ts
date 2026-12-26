/// <reference types="node" />
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createLocalServerProvider } from './localServer';

const reply = (body: unknown, ok = true, type = 'application/json; charset=utf-8') => ({
  ok, status: ok ? 200 : 500, headers: { get: (n: string) => (n.toLowerCase() === 'content-type' ? type : null) }, json: async () => body,
});

test('posts every change to the serve.py endpoint app.js used', async () => {
  const calls: [string, unknown][] = [];
  const p = createLocalServerProvider(async (url, init) => {
    calls.push([url, init?.body ? JSON.parse(init.body) : init?.method]);
    return reply(url === '/api/results' ? { saved: 'custom_x.json' } : { ok: true });
  });
  assert.deepEqual(await p.save({ url: '/api/results', data: { exam_id: 'custom' } as never }, {} as never), { saved: 'custom_x.json' });
  await p.save({ url: '/api/practice', data: [{ id: 'q', status: 'correct', at: 'now' }] }, {} as never);
  await p.save(null, {} as never);
  await p.deleteResults(['a.json'], ['w.json', 'a.json'], {} as never);
  assert.deepEqual(calls, [
    ['/api/results', { exam_id: 'custom' }],
    ['/api/practice', [{ id: 'q', status: 'correct', at: 'now' }]],
    ['/api/delete-results', { files: ['a.json', 'w.json'] }],
  ]);
});

test('load reads /api/state and refuses anything that is not JSON (the static host answers HTML)', async () => {
  const state = { results: [], exams: [{ id: 'e', title: 'E', minutes: 10, ids: [] }] };
  assert.deepEqual(await createLocalServerProvider(async () => reply(state)).load(), state);
  await assert.rejects(createLocalServerProvider(async () => reply('<html>', true, 'text/html')).load());
  await assert.rejects(createLocalServerProvider(async () => reply({}, false)).load());
  await assert.rejects(createLocalServerProvider(async () => reply({}, false)).save({ url: '/api/bookmarks', data: [] }, {} as never));
});

test('the local app has no sign-in', async () => {
  const p = createLocalServerProvider(async () => reply({}));
  let seen = null;
  p.onAuthChange(a => (seen = a));
  assert.deepEqual(seen, { signedIn: false });
  await assert.rejects(p.signIn());
});
