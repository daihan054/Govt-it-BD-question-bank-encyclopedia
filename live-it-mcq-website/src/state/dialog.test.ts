/// <reference types="node" />
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { answer, ask, dialogStore, registerHost, tell } from './dialog';

test('without a host, ask and tell fall back to the browser dialogs or answer yes', async () => {
  const g = globalThis as unknown as { confirm?: unknown; alert?: unknown };
  assert.equal(await ask('Delete?'), true);
  const seen: string[] = [];
  g.confirm = (m: string) => { seen.push('confirm:' + m); return false; };
  g.alert = (m: string) => { seen.push('alert:' + m); };
  assert.equal(await ask({ message: 'Go?' }), false);
  await tell('Saved');
  assert.deepEqual(seen, ['confirm:Go?', 'alert:Saved']);
  delete g.confirm;
  delete g.alert;
  assert.equal(dialogStore.getState().queue.length, 0);
});

test('with a host, dialogs queue in order and resolve with the answer; an alert always resolves', async () => {
  const off = registerHost();
  const a = ask({ title: 'Cancel this exam?', message: 'Nothing will be saved.', ok: 'Cancel exam', cancel: 'Keep going', danger: true });
  const b = tell('Pick a date after today.');
  const q = dialogStore.getState().queue;
  assert.deepEqual(q.map(d => [d.title, d.message, d.ok, d.cancel, d.danger]), [
    ['Cancel this exam?', 'Nothing will be saved.', 'Cancel exam', 'Keep going', true],
    [undefined, 'Pick a date after today.', 'OK', null, false],
  ]);
  answer(q[0].id, false);
  assert.equal(await a, false);
  answer(q[1].id, false);
  assert.equal(await b, undefined);
  assert.equal(dialogStore.getState().queue.length, 0);
  answer(999, true);
  const c = ask('Sure?');
  answer(dialogStore.getState().queue[0].id, true);
  assert.equal(await c, true);
  off();
  assert.equal(dialogStore.getState().hosts, 0);
});
