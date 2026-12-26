/// <reference types="node" />
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { LESSONS as homeLessons } from './lessons';
import { LESSONS as courseLessons } from '../course/lessons';

test('the home page copy of the lesson list equals the course one', () => {
  assert.deepEqual(homeLessons, courseLessons);
});
