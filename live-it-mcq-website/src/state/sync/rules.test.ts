/// <reference types="node" />
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { cloudDocs } from './cloudDocs';

/* firestore.rules is published by hand in the Firebase console; these checks keep the file in the repository from
   being loosened and keep the documents the client writes inside what it accepts. */

const RULES = readFileSync(new URL('../../../firestore.rules', import.meta.url), 'utf8');
const snap = JSON.parse(readFileSync(new URL('../fixtures/legacy-snapshot.json', import.meta.url), 'utf8'));

function fn(name: string): string {
  const i = RULES.indexOf(`function ${name}(`);
  assert.ok(i >= 0, `firestore.rules has no ${name}()`);
  return RULES.slice(i, RULES.indexOf('\n    }\n', i));
}

const DOC_CAP = Number((fn('validDoc').match(/d\.json\.size\(\) <= (\d+)/) || [])[1]);
const ID_RULES = [...fn('validId').matchAll(/id\.matches\('([^']+)'\)/g)].map(m => new RegExp(m[1]));

const fits = (list: string, id: string) =>
  id.length <= 200 && (['results', 'writtenResults'].includes(list) ? ID_RULES[0].test(id)
    : list === 'drafts' ? ID_RULES[2].test(id)
    : list === 'cards' ? ID_RULES[3].test(id)
    : ['practice', 'written'].includes(list) && (ID_RULES[1].test(id) || id === 'unknown'));

test('the rules keep their guards', () => {
  assert.ok(!/\bif\s+true\b/.test(RULES), 'no rule may be open to everyone');
  for (const name of ['isOwner', 'isAdmin', 'hasCourse']) assert.match(fn(name), /sign_in_provider == 'google\.com'/);
  assert.match(fn('isOwner'), /request\.auth\.uid == uid/);
  assert.match(fn('validDoc'), /hasOnly\(\['json', 'at'\]\)/);
  assert.ok(DOC_CAP > 0 && DOC_CAP <= 1_000_000, 'validDoc caps the json size below Firestore\'s 1 MiB');
  assert.match(fn('validRequest'), /request\.auth\.token\.email_verified == true/);
  assert.match(fn('validRequest'), /d\.email == request\.auth\.token\.email/);
  assert.match(RULES, /isList\(list\) && validId\(list, id\) && validDoc\(\)/);
  assert.equal(ID_RULES.length, 4);
  assert.match(RULES, /list in \['results', 'writtenResults', 'practice', 'written', 'drafts', 'cards'\]/);
});

test('every document the client writes fits the rules', () => {
  const odd = {
    ...snap, practice: [...snap.practice, { id: 'x', status: 'wrong', at: 'Mon Dec 29' }, { id: 'y', status: 'ok' }],
    drafts: { ...(snap.drafts || {}), c048d41b613e: 'a draft', 'odd key/with slash': 'kept in users/<uid>' },
  };
  for (const [path, value] of cloudDocs(odd)) {
    assert.ok(JSON.stringify(value).length <= DOC_CAP, path);
    if (!path) continue;
    const [list, id] = path.split('/');
    assert.ok(fits(list, id), path);
  }
  assert.ok(cloudDocs(odd).has('practice/unknown'));
  assert.ok(cloudDocs(odd).has('drafts/c048d41b613e'));
  assert.equal((cloudDocs(odd).get('') as { drafts: Record<string, string> }).drafts['odd key/with slash'], 'kept in users/<uid>');
});

test('the size cap leaves room for the reading-mode marks of a bank twice as large as today', () => {
  const memo: Record<string, number> = {};
  for (let i = 0; i < 25_000; i++) memo[i.toString(16).padStart(12, '0')] = -1_767_000_000 - i;
  const root = JSON.stringify(cloudDocs({ ...snap, memo }).get(''));
  assert.ok(root.length < DOC_CAP * 0.8, `${root.length}`);
});

test('the id rules refuse names the app never writes', () => {
  assert.ok(!fits('results', '../x.json'));
  assert.ok(!fits('results', 'a b.json'));
  assert.ok(!fits('results', 'x.txt'));
  assert.ok(!fits('practice', '2026-12-29x'));
  assert.ok(!fits('practice', 'anything'));
  assert.ok(fits('results', 'exam-1_20261229T101010123.json'));
  assert.ok(fits('written', '2026-12-29'));
  assert.ok(fits('drafts', 'c048d41b613e'));
  assert.ok(!fits('drafts', '../x'));
  assert.ok(!fits('drafts', 'a'.repeat(65)));
  assert.ok(!fits('drafts', 'a b'));
  for (const h of '0123456789abcdef') assert.ok(fits('cards', h));
  for (const id of ['g', 'A', '00', '', '../0']) assert.ok(!fits('cards', id));
});

test('a full Flashcards deck stays out of users/<uid> and each shard fits the size cap', () => {
  const cards: Record<string, [number, number, number]> = {};
  for (let i = 0; i < 50_000; i++) cards[(i % 16).toString(16) + i.toString(16).padStart(11, '0')] = [5, 20_818, 29_480_000 + i];
  const docs = cloudDocs({ ...snap, cards });
  assert.ok(!('cards' in (docs.get('') as object)));
  const shards = [...docs.keys()].filter(p => p.startsWith('cards/'));
  assert.equal(shards.length, 16);
  for (const p of shards) {
    assert.ok(fits('cards', p.slice(6)), p);
    assert.ok(JSON.stringify(docs.get(p)).length < DOC_CAP * 0.5, p);
  }
});
