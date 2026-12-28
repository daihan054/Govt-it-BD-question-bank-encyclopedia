/// <reference types="node" />
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { GENERAL, IT_TOPIC, LETTERS, NAMES, tn } from './bn';
import { legacy } from './legacyApp.testutil';

test('topics and general topics match app.js; names and letters are in English', () => {
  const L = legacy<{ NAMES: object; LETTERS: string[]; GENERAL: string[]; tn(t: string): string }>(['GENERAL', 'NAMES', 'tn', 'LETTERS']);
  assert.deepEqual(Object.keys(NAMES), Object.keys(L.NAMES));
  assert.equal(LETTERS.length, L.LETTERS.length);
  assert.deepEqual(LETTERS, ['A', 'B', 'C', 'D', 'E']);
  assert.deepEqual(GENERAL, L.GENERAL);
  assert.equal(tn('gk'), 'General Knowledge');
  assert.equal(tn('bangla'), 'Bangla');
  for (const name of Object.values(NAMES)) assert.doesNotMatch(name, /[\u0980-\u09FF]/);
  assert.equal(tn('image-processing'), 'image-processing');
  assert.equal(IT_TOPIC('math'), false);
  assert.equal(IT_TOPIC('mechanical-engineering'), false);
  assert.equal(IT_TOPIC('database'), true);
});
