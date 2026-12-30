import assert from 'node:assert/strict';
import { test } from 'node:test';
import { askedOf, normName, promote, splitNote, subCounts } from './sections';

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

test('normName: case, Markdown marks, "&" vs "and", punctuation and spacing do not count', () => {
  assert.equal(normName('Percentage, Profit & Loss'), normName('percentage profit and loss'));
  assert.equal(normName('**Binary Search Tree (BST)**'), normName('Binary  Search Tree BST'));
  assert.equal(normName('বাগধারা ও প্রবাদ'), 'বাগধারা ও প্রবাদ');
  assert.notEqual(normName('Sorting'), normName('Searching'));
});

test('subCounts: names that normalise alike add up', () => {
  const c = subCounts([{ sub: 'A & B', n: 2 }, { sub: 'a and b', n: 3 }, { sub: 'C', n: 0 }]);
  assert.equal(c.get(normName('A & B')), 5);
  assert.equal(c.get('c'), 0);
});

test('askedOf: a part named like a bank subtopic shows the live counts, typed counts only as a fallback', () => {
  const s = splitNote('## Percentage, Profit & Loss (18, 9)\nx\n## Graphs (3, 4)\ny\n## Trees (2, 2)\nz\n## Heaps\nh\n## Misc (1, 0)\nm');
  const mcq = subCounts([{ sub: 'Percentage, Profit and Loss', n: 45 }, { sub: 'Trees', n: 0 }, { sub: 'Heaps', n: 6 }]);
  const written = subCounts([{ sub: 'Graphs', n: 7 }, { sub: 'Trees', n: 1 }]);
  assert.deepEqual(s.parts.map(p => askedOf(p, mcq, written)), [
    { mcq: 45, written: 9, live: true },   /* MCQ from the bank, written has no same-named subtopic: the typed 9 */
    { mcq: 3, written: 7, live: true },
    { mcq: 0, written: 1, live: true },    /* a match with 0 is 0, not the typed number */
    { mcq: 6, written: 0, live: true },    /* no typed counts: the bank gives them */
    { mcq: 1, written: 0, live: false },   /* no match: the typed counts */
  ]);
  assert.equal(askedOf({ title: 'X', counts: null, body: '' }, mcq, written), null);
  assert.deepEqual(askedOf(s.parts[0], undefined, undefined), { mcq: 18, written: 9, live: false });
});
