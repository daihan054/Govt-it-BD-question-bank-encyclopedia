/// <reference types="node" />
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import type { Handnote } from '../../data/types';
import { splitMarkdown, stripComments, withoutTitle } from './split';

const DATA = fileURLToPath(new URL('../../../public/data/', import.meta.url));
const read = <T,>(p: string): T => JSON.parse(readFileSync(DATA + p, 'utf8')) as T;
const built = existsSync(DATA + 'index.json');

test('splitting a note keeps every line, cuts only at headings outside code fences', () => {
  const text = ['# A', 'x'.repeat(50), '```', '# not a heading', 'y'.repeat(50), '```', '## B', 'z', '$$', '# in math', '$$', '### C', 'w'].join('\n');
  const parts = splitMarkdown(text, 10);
  assert.equal(parts.join('\n'), text);
  assert.deepEqual(parts.map(p => p.split('\n')[0]), ['# A', '## B', '### C']);
});

test('real hand notes split into whole pieces', { skip: !built && 'run scripts/build_next_data.py first' }, () => {
  for (const f of readdirSync(DATA + 'handnotes')) {
    const body = read<Handnote>('handnotes/' + f).body;
    const parts = splitMarkdown(body);
    assert.equal(parts.join('\n'), body);
    parts.forEach(p => assert.equal(((p.match(/^\s*```/gm) || []).length) % 2, 0, f));
  }
});

test('a document page drops the document\'s first heading only when it repeats the page title', () => {
  assert.equal(withoutTitle('# C Programming — Hand Note\n\nSource: x', 'C Programming — Hand Note'), '\nSource: x');
  assert.equal(withoutTitle('\n#  Title  \nbody', 'Title'), 'body');
  assert.equal(withoutTitle('# Other\nbody', 'Title'), '# Other\nbody');
  assert.equal(withoutTitle('## Title\nbody', 'Title'), '## Title\nbody');
  assert.equal(withoutTitle('# Title', 'Title'), '');
});

test('HTML comments are dropped outside code fences only', () => {
  assert.equal(stripComments('<!-- TOC START -->\n# A\nx <!-- a\nb --> y'), '\n# A\nx  y');
  assert.equal(stripComments('```html\n<!-- kept -->\n```\n<!-- gone -->z'), '```html\n<!-- kept -->\n```\nz');
  assert.equal(stripComments('no comment'), 'no comment');
});
