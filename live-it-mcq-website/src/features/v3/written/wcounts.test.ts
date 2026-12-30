import assert from 'node:assert/strict';
import { test } from 'node:test';
import type { DataIndex } from '@/data/types';
import { writtenTopicCountsOf } from './wcounts';

const index = { written: { topics: ['a', 'b', 'c'].map(topic => ({ topic, name: topic, general: false, n: 9, subs: [] })) } } as unknown as DataIndex;

test('writtenTopicCountsOf: only subjects with shown questions, most first, ties in bank order', () => {
  const pairs = [['1', 'c'], ['2', 'b'], ['3', 'c'], ['4', 'a']] as const;
  assert.deepEqual(writtenTopicCountsOf(index, pairs), [{ key: 'c', n: 2 }, { key: 'a', n: 1 }, { key: 'b', n: 1 }]);
  assert.deepEqual(writtenTopicCountsOf(index, []), []);
});
