/// <reference types="node" />
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { assembleDownload, cloudDocs, DRAFT_ID, parseDoc, planUpload } from './cloudDocs';

const snap = JSON.parse(readFileSync(new URL('../fixtures/legacy-snapshot.json', import.meta.url), 'utf8'));

function legacyDocs(): (data: unknown) => Map<string, unknown> {
  const lines: string[] = readFileSync(new URL('../../../legacy/cloud.js', import.meta.url), 'utf8').split('\n');
  const i = lines.findIndex(l => l.startsWith('  const docs = data => {'));
  const j = lines.findIndex((l, k) => k > i && l === '  };');
  return new Function(lines.slice(i, j + 1).join('\n') + '\nreturn docs;')();
}

test('documents are split exactly like cloud.js does', () => {
  const docs = legacyDocs();
  /* one change since cloud.js: a draft with a question-id key has its own document drafts/<id> (after users/<uid>) */
  const moved = (data: Record<string, unknown>) => {
    const out = [...docs(data)].map(([k, v]) => [k, JSON.stringify(v)] as [string, string]);
    const drafts = (data.drafts || {}) as Record<string, string>;
    const own = Object.keys(drafts).filter(id => DRAFT_ID.test(id));
    const main = JSON.parse(out[0][1]);
    own.forEach(id => delete main.drafts[id]);
    out[0][1] = JSON.stringify(main);
    out.splice(1, 0, ...own.map(id => ['drafts/' + id, JSON.stringify(drafts[id])] as [string, string]));
    return out;
  };
  for (const data of [snap, {}, { ...snap, practice: [{ id: 'x', status: 'wrong' }], results: [{ exam_id: 'nofile' }] }]) {
    assert.deepEqual([...cloudDocs(data)].map(([k, v]) => [k, JSON.stringify(v)]), moved(data));
  }
  assert.ok(Object.keys(snap.drafts || {}).length > 0 && cloudDocs(snap).has('drafts/' + Object.keys(snap.drafts)[0]));
  const keys = [...cloudDocs(snap).keys()];
  assert.equal(keys[0], '');
  assert.ok(keys.includes('results/' + snap.results[0].file));
  assert.ok(keys.includes('practice/' + snap.practice[0].at.slice(0, 10)));
  assert.deepEqual(Object.keys(cloudDocs({}).get('') as object), ['bookmarks', 'settings', 'drafts', 'course', 'deleted']);
});

test('upload plan: only changed documents, each tombstone deleted once per session', () => {
  const sent = new Map<string, unknown>();
  const first = planUpload(snap, sent);
  assert.equal(first.writes.length, cloudDocs(snap).size);
  assert.deepEqual(first.deletes, snap.deleted);
  first.writes.forEach(([p, json]) => sent.set(p, json));
  first.deletes.forEach(f => sent.set('deleted/' + f, true));
  assert.deepEqual(planUpload(snap, sent), { writes: [], deletes: [], drop: [] });
  const changed = { ...snap, bookmarks: [...snap.bookmarks, 'new'] };
  assert.deepEqual(planUpload(changed, sent).writes.map(([p]) => p), ['']);
});

test('download is assembled like cloud.js: lists concatenated, broken documents skipped', () => {
  const out = assembleDownload(parseDoc(JSON.stringify({ bookmarks: ['a'], deleted: ['x'] })), {
    results: [{ file: 'r1' }, null, { file: 'r2' }],
    writtenResults: [],
    practice: [[{ id: 'p', at: '1' }], [{ id: 'q', at: '2' }, { id: 'r', at: '3' }]],
    written: [parseDoc('{broken')],
  });
  assert.deepEqual(out, { bookmarks: ['a'], deleted: ['x'], results: [{ file: 'r1' }, { file: 'r2' }], writtenResults: [], practice: [{ id: 'p', at: '1' }, { id: 'q', at: '2' }, { id: 'r', at: '3' }], written: [] });
  assert.deepEqual(assembleDownload(null, { results: [], writtenResults: [], practice: [], written: [] }), { results: [], writtenResults: [], practice: [], written: [] });
});

test('main document: memo is added only once there are reading-mode marks', () => {
  assert.deepEqual(cloudDocs({ memo: { aaaaaaaaaaaa: 5 } }).get(''), { bookmarks: [], settings: {}, drafts: {}, course: {}, deleted: [], memo: { aaaaaaaaaaaa: 5 } });
});

test('flashcards go to cards/<first hex digit> shards, never into the main document', () => {
  const cards = {
    aaaaaaaaaaaa: [1, 20001, 29000000], a00000000001: [0, 20000, 29000001], '0123456789ab': [6, 20000, 1], f00000000000: [-1, 20000, 2],
  } as Record<string, [number, number, number]>;
  const docs = cloudDocs({ bookmarks: ['x'], cards });
  assert.equal('cards' in (docs.get('') as object), false);
  assert.deepEqual([...docs.keys()].filter(k => k.startsWith('cards/')), ['cards/0', 'cards/a', 'cards/f']);
  assert.deepEqual(docs.get('cards/a'), { aaaaaaaaaaaa: [1, 20001, 29000000], a00000000001: [0, 20000, 29000001] });
  assert.deepEqual(docs.get('cards/0'), { '0123456789ab': [6, 20000, 1] });
  assert.deepEqual([...cloudDocs({}).keys()].filter(k => k.startsWith('cards/')), []);
  assert.deepEqual([...cloudDocs({ cards: {} }).keys()].filter(k => k.startsWith('cards/')), []);
  /* a key that does not start with a hex digit has no shard to go to */
  assert.deepEqual([...cloudDocs({ cards: { Zzzzzzzzzzzz: [1, 1, 1] } }).keys()].filter(k => k.startsWith('cards/')), []);
  /* a review uploads only the shard it changed */
  const sent = new Map<string, unknown>();
  planUpload({ cards }, sent).writes.forEach(([p, json]) => sent.set(p, json));
  const next = { ...cards, a00000000001: [1, 20001, 29000100] as [number, number, number] };
  assert.deepEqual(planUpload({ cards: next }, sent).writes.map(([p]) => p), ['cards/a']);
});

test('download: card shards are merged back, broken shards ignored, round trip keeps every card', () => {
  const lists = { results: [], writtenResults: [], practice: [], written: [] };
  const out = assembleDownload({ bookmarks: [] }, lists, [], [
    { aaaaaaaaaaaa: [1, 2, 3] }, null, parseDoc('{broken'), [1, 2], 'str', 7, { bbbbbbbbbbbb: [2, 3, 4] },
  ]);
  assert.deepEqual(out.cards, { aaaaaaaaaaaa: [1, 2, 3], bbbbbbbbbbbb: [2, 3, 4] });
  assert.equal('cards' in assembleDownload({ bookmarks: [] }, lists, [], [null, [1], 'x']), false);
  assert.equal('cards' in assembleDownload({ bookmarks: [] }, lists), false);
  /* cards left in an old main document are kept, a shard wins for the same id */
  assert.deepEqual(assembleDownload({ cards: { aaaaaaaaaaaa: [0, 0, 0], cccccccccccc: [5, 5, 5] } }, lists, [], [{ aaaaaaaaaaaa: [1, 2, 3] }]).cards,
    { aaaaaaaaaaaa: [1, 2, 3], cccccccccccc: [5, 5, 5] });

  const cards: Record<string, [number, number, number]> = {};
  for (let i = 0; i < 64; i++) cards[(i % 16).toString(16) + (i * 0x2a5f3b1).toString(16).padStart(11, '0').slice(-11)] = [i % 7 - 1, 20000 + i, 29000000 + i];
  const data = { ...snap, cards };
  const docs = cloudDocs(data);
  const json = (v: unknown) => parseDoc(JSON.stringify(v));
  const shards = [...docs].filter(([k]) => k.startsWith('cards/')).map(([, v]) => json(v));
  assert.equal(shards.length, 16);
  const back = assembleDownload(json(docs.get('')), lists, [], shards);
  assert.deepEqual(back.cards, cards);
});
