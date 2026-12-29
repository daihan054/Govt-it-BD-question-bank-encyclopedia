import assert from 'node:assert/strict';
import { test } from 'node:test';
import { promote, splitNote } from './sections';

const NOTE = [
  'Source: `x.md`. Counts are written as **(MCQ count, Written count)**.',
  '',
  '# TOPIC which has previous year questions',
  '',
  '1. [Binary Search (11, 12)](#binary-search-11-12)',
  '2. [Sorting (0, 3)](#sorting-0-3)',
  '',
  '# TOPIC which may come in future exam',
  '',
  '1. [Tries](#tries-0-0)',
  '',
  '---',
  '',
  '## Binary Search (11, 12)',
  '',
  '### What is it?',
  'Halve the range.',
  '```c',
  '## not a heading',
  '```',
  '',
  '---',
  '',
  '## Sorting (0, 3)',
  'Sort text.',
  '## Tries (0, 0)',
  'Trie text.',
].join('\n');

test('splitNote: one part per ## outside fences, counts split off, the TOC dropped from the intro', () => {
  const s = splitNote(NOTE);
  assert.equal(s.intro, 'Source: `x.md`. Counts are written as **(MCQ count, Written count)**.');
  assert.deepEqual(s.parts.map(p => p.title), ['Binary Search', 'Sorting', 'Tries']);
  assert.deepEqual(s.parts.map(p => p.counts), [{ mcq: 11, written: 12 }, { mcq: 0, written: 3 }, { mcq: 0, written: 0 }]);
  assert.ok(s.parts[0].body.startsWith('### What is it?'));
  assert.ok(s.parts[0].body.includes('## not a heading'));
  assert.ok(!s.parts[0].body.endsWith('---'));
  assert.equal(s.parts[2].body, 'Trie text.');
});

test('splitNote: a "Table of Contents" part is dropped, headings without counts keep their text', () => {
  const s = splitNote('> **Revision note**\n\n## Table of Contents\n\n- [A](#a)\n\n## A & B\nbody');
  assert.equal(s.intro, '> **Revision note**');
  assert.deepEqual(s.parts, [{ title: 'A & B', counts: null, body: 'body' }]);
});

test('splitNote: a note with no ## has no parts', () => {
  const s = splitNote('Just text\n\n### small');
  assert.equal(s.parts.length, 0);
  assert.equal(s.intro, 'Just text');
});

test('promote: ### and deeper go up one level, not inside code', () => {
  assert.equal(promote('### a\n#### b\n```\n### c\n```\n## d'), '## a\n### b\n```\n### c\n```\n## d');
});
