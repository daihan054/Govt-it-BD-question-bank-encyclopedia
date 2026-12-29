/// <reference types="node" />
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import type { DataIndex, Handnote, Suggestion } from '../../data/types';
import { inAppTarget, matchHeading, repoLinkTarget, rewriteDocLinks, sha1hex, slugify } from './links';
import { studyTiles } from './study';
import { setCurrentMode } from '../../lib/uiMode';

const DATA = fileURLToPath(new URL('../../../public/data/', import.meta.url));
const read = <T,>(p: string): T => JSON.parse(readFileSync(DATA + p, 'utf8')) as T;
const built = existsSync(DATA + 'index.json');

const INDEX = {
  handnotes: [
    { id: 'topic', title: 'Topic notes', docs: [{ id: 'h1', topic: 'algorithm', title: 'Algorithm' }, { id: 'h2', topic: 'dld', title: 'DLD' }] },
    { id: 'petrobangla', title: 'Short notes', docs: [{ id: 'p1', topic: 'algorithm', title: 'Algorithms short' }] },
    { id: 'empty', title: 'Nothing', docs: [] },
  ],
  suggestions: [{ id: 's1', title: 'BUET AP', docCount: 2, imageCount: 0 }],
  viva: { intro: '', items: [{ id: sha1hex('vv|officer-it-16-dec-2026').slice(0, 12), title: 'Officer IT' }] },
  written: { count: 1, repeat: 0, topics: [{ topic: 'database', name: 'Database', general: false, n: 1, subs: [] }] },
  mcq: { count: 1, order: [], topics: [{ topic: 'oop', name: 'OOP', general: false, subs: [] }] },
} as unknown as DataIndex;

const HERE = { site: 'https://x.test/base', path: '/hn/topic/h1' };

test('sha1 matches notes.py doc_id (hashlib.sha1)', () => {
  assert.equal(sha1hex('abc'), 'a9993e364706816aba3e25717850c26c9cd0d89d');
  assert.equal(sha1hex('vv|ভাইভা-x'), 'e4ad334c437a311ec5a93f47f6ce7a4d98ed26a1');
  assert.equal(sha1hex('a'.repeat(1000)), '291e9a6c66994949b57ba5e650361e98fc36b1ba');
});

test('a repo link goes to the page that shows that file, or to plain text when the site does not serve it', () => {
  assert.equal(repoLinkTarget('/repo/hand-note/algorithm.md', INDEX), '/hn/topic/h1');
  assert.equal(repoLinkTarget('/repo/hand-note/Petrobangla-short-suggestion-hand-note/algorithm.md', INDEX), '/hn/petrobangla/p1');
  assert.equal(repoLinkTarget('/repo/hand-note/sub/dld.md', INDEX), '/hn/topic/h2');
  assert.equal(repoLinkTarget('/repo/hand-note/nope.md', INDEX), null);
  assert.equal(repoLinkTarget('/repo/Suggestion/BUET%20AP/written.md', INDEX), '/sg/s1');
  assert.equal(repoLinkTarget('/repo/Suggestion/BUET%2520AP/written.md%23L5', INDEX), '/sg/s1');
  assert.equal(repoLinkTarget('/repo/viva-experience/officer-it-16-dec-2026.md', INDEX), '/vv/' + INDEX.viva.items[0].id);
  assert.equal(repoLinkTarget('/repo/viva-experience/other.md', INDEX), null);
  assert.equal(repoLinkTarget('/repo/1.%2520All-previous-year-answer/written-answers/database.md%23L955-L960', INDEX), '/v3/written/read/database');
  assert.equal(repoLinkTarget('/repo/1.%2520All-previous-year-answer/written-answers', INDEX), '/v3/written/read');
  assert.equal(repoLinkTarget('/repo/2. All-previous-year-question/mcq/oop.md', INDEX), '/v3/mcq/read/oop');
  assert.equal(repoLinkTarget('/repo/1. All-previous-year-answer/written-answers/suggestion/written-question-count.md', INDEX), null);
  assert.equal(repoLinkTarget('/repo/2.%2520All-previous-year-question', INDEX), null);
  assert.equal(repoLinkTarget('/repo/Suggestion/BUET%20AP/scan.jpg', INDEX), undefined);
  assert.equal(repoLinkTarget('https://example.com/a.md', INDEX), undefined);
});

test('heading anchors: GitHub slugs, repeats numbered, Bengali kept, doubled dashes forgiven', () => {
  assert.equal(slugify('SDLC Phases & Models'), 'sdlc-phases--models');
  const heads = ['Intro', 'SDLC Phases & Models', 'Intro', 'সমার্থক, বিপরীত শব্দ ও শব্দার্থ (24, 10)', '1. C Programming — Output Tracing'];
  assert.equal(matchHeading('#intro', heads), 0);
  assert.equal(matchHeading('intro-1', heads), 2);
  assert.equal(matchHeading('sdlc-phases--models', heads), 1);
  assert.equal(matchHeading('sdlc-phases-models', heads), 1);
  assert.equal(matchHeading('সমার্থক-বিপরীত-শব্দ-ও-শব্দার্থ-24-10', heads), 3);
  assert.equal(matchHeading(encodeURIComponent('সমার্থক-বিপরীত-শব্দ-ও-শব্দার্থ-24-10'), heads), 3);
  assert.equal(matchHeading('1-c-programming--output-tracing', heads), 4);
  assert.equal(matchHeading('missing', heads), -1);
  assert.equal(matchHeading('', heads), -1);
});

test('rewriting a document: in-site links become absolute, dead ones plain text; images, code and web links stay', () => {
  const text = [
    '- [Algorithm](#algorithm) and [Viva](/repo/viva-experience/officer-it-16-dec-2026.md "t")',
    '![pic](/repo/hand-note/images/a.webp) [scan](/repo/Suggestion/BUET%20AP/s.jpg) [web](https://e.com)',
    '[`2. All-previous-year-question/`](/repo/2.%2520All-previous-year-question)',
    '```',
    '[x](#in-code)',
    '```',
  ].join('\n');
  /* v4 is the main site: a document's links open their /v4 twin; the v3 branch is kept for the classic pages */
  const v4 = rewriteDocLinks(text, INDEX, HERE).split('\n');
  assert.equal(v4[0], `- [Algorithm](https://x.test/base/hn/topic/h1#algorithm) and [Viva](https://x.test/base/v4/vv/${INDEX.viva.items[0].id})`);
  setCurrentMode('v3');
  const out = rewriteDocLinks(text, INDEX, HERE).split('\n');
  setCurrentMode('v4');
  assert.equal(out[0], `- [Algorithm](https://x.test/base/hn/topic/h1#algorithm) and [Viva](https://x.test/base/vv/${INDEX.viva.items[0].id})`);
  assert.equal(out[1], '![pic](/repo/hand-note/images/a.webp) [scan](/repo/Suggestion/BUET%20AP/s.jpg) [web](https://e.com)');
  assert.equal(out[2], '`2. All-previous-year-question/`');
  assert.deepEqual(out.slice(3), ['```', '[x](#in-code)', '```']);
  assert.equal(rewriteDocLinks('[a](#b) [c](/repo/hand-note/dld.md)', INDEX, null), 'a c');
  assert.equal(rewriteDocLinks('[a](#b)', undefined, HERE), '[a](#b)');
  assert.equal(rewriteDocLinks('no links', INDEX, HERE), 'no links');
});

test('a click on a rewritten link: another page of the app, an anchor on this page, or left to the browser', () => {
  assert.deepEqual(inAppTarget('https://x.test/base/sg/s1', HERE), { path: '/sg/s1' });
  assert.deepEqual(inAppTarget('https://x.test/base/hn/topic/h1#a-b', HERE), { anchor: 'a-b' });
  assert.deepEqual(inAppTarget('https://x.test/base/hn/topic/h2#a-b', HERE), { path: '/hn/topic/h2#a-b' });
  assert.equal(inAppTarget('https://x.test/base/repo/Suggestion/s.jpg', HERE), null);
  assert.equal(inAppTarget('https://e.com/base/sg/s1', HERE), null);
  assert.equal(inAppTarget('https://x.test/basement/sg/s1', HERE), null);
});

test('study tiles count from the index; a kind with nothing is left out once loaded', () => {
  const loading = studyTiles(undefined);
  assert.deepEqual(loading.map(t => t.key), ['hn', 'sg', 'vv']);
  assert.ok(loading.every(t => t.count === null));
  const tiles = studyTiles(INDEX);
  assert.deepEqual(tiles.map(t => [t.key, t.href, t.count, t.note]), [
    ['hn', '/handnotes', 3, '3 notes in 2 sets'], ['sg', '/suggestions', 1, '1 exam pack'], ['vv', '/viva', 1, '1 viva write-up'],
  ]);
  assert.deepEqual(studyTiles({ ...INDEX, suggestions: [] }).map(t => t.key), ['hn', 'vv']);
});

test('real documents: every repo link is resolved and most heading links find their heading', { skip: !built && 'run scripts/build_next_data.py first' }, () => {
  const index = read<DataIndex>('index.json');
  const bodies: string[] = [index.viva.intro, ...index.handnotes.map(g => g.intro || '')];
  for (const f of readdirSync(DATA + 'handnotes')) bodies.push(read<Handnote>('handnotes/' + f).body);
  for (const f of readdirSync(DATA + 'suggestions')) bodies.push(...read<Suggestion>('suggestions/' + f).docs.map(d => d.body));
  let anchors = 0, found = 0;
  for (const body of bodies) {
    const out = rewriteDocLinks(body, index, HERE);
    for (const m of out.matchAll(/\]\(https:\/\/x\.test\/base(\/[^)#\s]*)/g)) {
      if (m[1] === HERE.path) continue;
      /* v4 is the main site: links open the /v4 twin (/v4/hn/..., /v4/mcq/read/...) */
      assert.match(m[1], /^(\/v4)?\/(hn\/[^/]+\/[0-9a-f]{12}|sg\/[0-9a-f]{12}|vv\/[0-9a-f]{12}|(v3\/)?(mcq|written)\/read(\/[\w-]+)?)$/, m[1]);
    }
    assert.ok(!/\]\(\/?repo\/[^)]*\.md/.test(out.replace(/```[\s\S]*?```/g, '')), 'a .md link is left');
    const heads = [...body.matchAll(/^#{1,6}\s+(.*?)\s*#*$/gm)].map(m => m[1].replace(/[*`]|\[([^\]]*)\]\([^)]*\)/g, '$1'));
    for (const m of body.matchAll(/\]\((#[^)\s]+)\)/g)) {
      anchors++;
      if (matchHeading(m[1], heads) >= 0) found++;
    }
  }
  const vv = rewriteDocLinks(index.viva.intro, index, HERE);
  assert.equal([...vv.matchAll(/\/vv\/[0-9a-f]{12}\)/g)].length, (index.viva.intro.match(/\(\/repo\/viva-experience\/[^)]+\.md\)/g) || []).length);
  assert.ok(anchors === 0 || found / anchors > 0.95, `${found} of ${anchors} heading links found`);
});
