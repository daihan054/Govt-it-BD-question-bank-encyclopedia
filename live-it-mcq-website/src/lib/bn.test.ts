/// <reference types="node" />
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { GENERAL, IT_TOPIC, LETTERS, NAMES, tn } from './bn';
import { legacy } from './legacyApp.testutil';

test('names, letters and general topics are copied from app.js', () => {
  const L = legacy<{ NAMES: object; LETTERS: string[]; GENERAL: string[]; tn(t: string): string }>(['GENERAL', 'NAMES', 'tn', 'LETTERS']);
  assert.deepEqual(NAMES, L.NAMES);
  assert.deepEqual(LETTERS, L.LETTERS);
  assert.deepEqual(GENERAL, L.GENERAL);
  assert.equal(tn('gk'), 'সাধারণ জ্ঞান');
  assert.equal(tn('image-processing'), 'image-processing');
  assert.equal(IT_TOPIC('math'), false);
  assert.equal(IT_TOPIC('mechanical-engineering'), false);
  assert.equal(IT_TOPIC('database'), true);
});
