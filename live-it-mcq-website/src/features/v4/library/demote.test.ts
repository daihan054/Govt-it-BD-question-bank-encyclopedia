/// <reference types="node" />
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { demoteH1 } from './demote';

test('demoteH1 turns # headings into ## outside code fences only', () => {
  assert.equal(demoteH1('# A\ntext\n## B\n```\n# code\n```\n#  C'), '## A\ntext\n## B\n```\n# code\n```\n##  C');
  assert.equal(demoteH1('no heading #here'), 'no heading #here');
  assert.equal(demoteH1('#tag line'), '#tag line');
});
