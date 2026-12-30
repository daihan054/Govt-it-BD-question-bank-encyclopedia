/// <reference types="node" />
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { test } from 'node:test';
import { GENERAL, IT_TOPIC, LETTERS, NAMES, NOT_IT, titleCase, tn } from './bn';
import { legacy } from './legacyApp.testutil';

const APP = fileURLToPath(new URL('../..', import.meta.url));

test('topics and general topics match app.js; names and letters are in English', () => {
  const L = legacy<{ NAMES: object; LETTERS: string[]; GENERAL: string[]; tn(t: string): string }>(['GENERAL', 'NAMES', 'tn', 'LETTERS']);
  for (const t of Object.keys(L.NAMES)) assert.ok(t in NAMES, t);
  assert.equal(LETTERS.length, L.LETTERS.length);
  assert.deepEqual(LETTERS, ['A', 'B', 'C', 'D', 'E']);
  assert.deepEqual(GENERAL, L.GENERAL);
  assert.equal(tn('gk'), 'General Knowledge');
  assert.equal(tn('bangla'), 'Bangla');
  assert.equal(tn('math'), 'Math & IQ');
  for (const name of Object.values(NAMES)) assert.doesNotMatch(name, /[\u0980-\u09FF]/);
  assert.equal(tn('image-processing'), 'Image Processing');
  assert.equal(IT_TOPIC('math'), false);
  assert.equal(IT_TOPIC('mechanical-engineering'), false);
  assert.equal(IT_TOPIC('database'), true);
  assert.equal(IT_TOPIC('image-processing'), true);
  for (const t of [...GENERAL, ...NOT_IT]) assert.ok(t in NAMES, t);
});

test('a topic without a name shows its slug title-cased, never the raw slug', () => {
  assert.equal(titleCase('image-processing'), 'Image Processing');
  assert.equal(tn('new-subject-file'), 'New Subject File');
  assert.equal(tn('dsp'), 'Dsp');
  assert.equal(tn(''), '');
});

test('the data build reads the same names and general topics as the app', () => {
  const script = 'import json, sys; sys.argv = [sys.argv[0]]; sys.path.insert(0, "scripts"); import build_next_data as b; '
    + 'print(json.dumps({"general": b.GENERAL, "names": b.NAMES, "fallback": b.topic_name("new-subject-file")}))';
  const out = JSON.parse(execFileSync('python3', ['-c', script], { cwd: APP, encoding: 'utf8' }));
  assert.deepEqual(out.general, GENERAL);
  assert.deepEqual(out.names, NAMES);
  assert.equal(out.fallback, tn('new-subject-file'));
});
