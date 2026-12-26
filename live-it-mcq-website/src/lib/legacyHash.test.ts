/// <reference types="node" />
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { pathFromLegacyHash } from './legacyHash';

test('old hash links become real paths', () => {
  assert.equal(pathFromLegacyHash('#/'), '/');
  assert.equal(pathFromLegacyHash('#/subjects'), '/subjects');
  assert.equal(pathFromLegacyHash('#/topic/database'), '/topic/database');
  assert.equal(pathFromLegacyHash('#/topic/database/SQL%20Commands'), '/topic/database/SQL%20Commands');
  assert.equal(pathFromLegacyHash('#/topic/database/'), '/topic/database/all');
  assert.equal(pathFromLegacyHash(''), null);
  assert.equal(pathFromLegacyHash('#section'), null);
});
