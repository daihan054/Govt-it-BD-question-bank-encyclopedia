/// <reference types="node" />
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { AI_FLAGS, cleanAi, cleanProgress, importDeletes, LIMITS } from './clean';

const fixture = (name: string) => JSON.parse(readFileSync(new URL(`./fixtures/${name}`, import.meta.url), 'utf8'));

test('real saved progress passes through unchanged', () => {
  for (const name of ['legacy-snapshot.json', 'legacy-snapshot-nodelete.json']) {
    const snap = fixture(name);
    assert.deepEqual(cleanProgress(snap), snap, name);
  }
});

test('a crafted file loses the parts that could break screens or delete odd names', () => {
  const out = cleanProgress({
    results: [
      { file: 'exam_1.json', answers: [{ id: 'a', status: 'correct' }], score: 1 },
      { file: 'x.json', answers: 'x' },
      { file: 'y.json', score: '<img src=x onerror=alert(1)>' },
      { file: '../../etc.json' },
      'junk',
    ],
    practice: [{ id: 'q', status: 'correct', at: '2026-01-01' }, { id: 1, at: 2 }],
    written: [{ id: 'w', grade: 'ok', at: 't' }, { id: 'w', grade: 'evil', at: 't' }],
    bookmarks: ['a', 3, null],
    drafts: { a: 'text', b: { x: 1 } },
    settings: { correct: 1, odd: { deep: true } },
    course: { 1: { t: 5, d: 10 }, 2: { t: 'x' } },
    deleted: ['exam_1.json', 'not a file', '<script>.json'],
    extra: 'dropped',
  });
  assert.deepEqual(out, {
    results: [{ file: 'exam_1.json', answers: [{ id: 'a', status: 'correct' }], score: 1 }],
    practice: [{ id: 'q', status: 'correct', at: '2026-01-01' }],
    written: [{ id: 'w', grade: 'ok', at: 't' }],
    bookmarks: ['a'],
    drafts: { a: 'text' },
    settings: { correct: 1 },
    course: { 1: { t: 5, d: 10 } },
    deleted: ['exam_1.json'],
  });
});

test('not an object, and __proto__ keys, do nothing', () => {
  assert.equal(cleanProgress(null), null);
  assert.equal(cleanProgress([1]), null);
  assert.equal(cleanProgress('x'), null);
  const out = cleanProgress(JSON.parse('{"settings":{"__proto__":{"polluted":true},"correct":2},"drafts":{"constructor":"x"}}'));
  assert.deepEqual(out, { settings: { correct: 2 }, drafts: {} });
  assert.equal(({} as Record<string, unknown>).polluted, undefined);
  assert.equal(Object.getPrototypeOf(out!.settings), Object.prototype);
});

test('importDeletes counts the results an import would remove', () => {
  const current = { results: [{ file: 'a.json' }, { file: 'b.json' }], writtenResults: [{ file: 'w.json' }] };
  assert.equal(importDeletes(current, cleanProgress({ deleted: ['a.json', 'w.json', 'zz.json'] })), 2);
  assert.equal(importDeletes(current, cleanProgress({})), 0);
  assert.equal(importDeletes(current, null), 0);
});

const AI = { v: 1, m: 'gemini-3.8-flash', got: 6.5, of: 10, conf: 0.7, flags: ['illegible', 'injection_attempt'], miss: ['point'], note: 'note', at: '2026-12-27T10:00:00.000Z' };

test('cleanAi keeps a well-formed summary in its own key order, drops unknown keys', () => {
  assert.deepEqual(cleanAi(AI), AI);
  assert.deepEqual(Object.keys(cleanAi(AI)!), Object.keys(AI));
  const min = { v: 1, m: 'm', got: 0, of: 10, conf: 0, at: 't' };
  assert.deepEqual(cleanAi(min), min);
  assert.deepEqual(cleanAi({ ...min, extra: 'x' }), min);
  const proto = cleanAi(JSON.parse('{"v":1,"m":"m","got":1,"of":10,"conf":1,"at":"t","__proto__":{"polluted":true}}'));
  assert.deepEqual(proto, { v: 1, m: 'm', got: 1, of: 10, conf: 1, at: 't' });
  assert.equal(Object.getPrototypeOf(proto), Object.prototype);
  assert.equal(({} as Record<string, unknown>).polluted, undefined);
});

test('cleanAi drops a summary with wrong types, out-of-range numbers, huge strings or unknown flags', () => {
  const bad: unknown[] = [
    null, 'x', [AI], 5,
    { ...AI, v: 2 }, { ...AI, v: '1' },
    { ...AI, m: 3 }, { ...AI, m: 'x'.repeat(61) },
    { ...AI, got: -1 }, { ...AI, got: 11 }, { ...AI, got: '5' }, { ...AI, got: NaN }, { ...AI, got: Infinity },
    { ...AI, of: 0 }, { ...AI, of: 101 }, { ...AI, of: null },
    { ...AI, conf: 1.5 }, { ...AI, conf: -0.1 },
    { ...AI, flags: ['evil'] }, { ...AI, flags: 'illegible' }, { ...AI, flags: Array(8).fill('blank') },
    { ...AI, miss: ['a', 'b', 'c', 'd', 'e', 'f'] }, { ...AI, miss: ['x'.repeat(121)] }, { ...AI, miss: [1] },
    { ...AI, note: 'x'.repeat(401) }, { ...AI, note: { a: 1 } },
    { ...AI, at: 'x'.repeat(41) }, { ...AI, at: 1 },
    (({ at: _, ...rest }) => rest)(AI), (({ conf: _, ...rest }) => rest)(AI),
  ];
  for (const x of bad) assert.equal(cleanAi(x), undefined, JSON.stringify(x));
  assert.ok(cleanAi({ ...AI, m: 'x'.repeat(60), note: 'x'.repeat(400), miss: Array(5).fill('x'.repeat(120)), flags: [...AI_FLAGS] }));
});

test('written events and written result answers keep a good ai and lose a bad one; everything else stays whole', () => {
  const out = cleanProgress({
    written: [
      { id: 'a', grade: 'ok', at: 't', exam: 'w-daily', ai: AI },
      { id: 'b', grade: 'part', at: 't', ai: { ...AI, flags: ['evil'] } },
      { id: 'c', grade: 'no', at: 't', ai: '<img src=x>', odd: 1 },
      { id: 'd', grade: 'no', at: 't' },
    ],
    writtenResults: [
      {
        file: 'written_1.json', score: 7,
        answers: [
          { id: 'a', n: 1, got: 7, grade: 'part', ai: AI },
          { id: 'b', n: 2, got: 0, grade: 'no', ai: { ...AI, got: 99 } },
          { id: 'c', n: 3, got: 0, grade: 'no' },
        ],
      },
    ],
  });
  assert.deepEqual(out, {
    written: [
      { id: 'a', grade: 'ok', at: 't', exam: 'w-daily', ai: AI },
      { id: 'b', grade: 'part', at: 't' },
      { id: 'c', grade: 'no', at: 't', odd: 1 },
      { id: 'd', grade: 'no', at: 't' },
    ],
    writtenResults: [
      {
        file: 'written_1.json', score: 7,
        answers: [{ id: 'a', n: 1, got: 7, grade: 'part', ai: AI }, { id: 'b', n: 2, got: 0, grade: 'no' }, { id: 'c', n: 3, got: 0, grade: 'no' }],
      },
    ],
  });
  assert.deepEqual(Object.keys(out!.written![0]), ['id', 'grade', 'at', 'exam', 'ai']);
});

test('AI settings survive cleaning only with the right type', () => {
  assert.deepEqual(cleanProgress({ settings: { aiConsent: true, aiFullMarks: 15, cut: 50 } }), { settings: { aiConsent: true, aiFullMarks: 15, cut: 50 } });
  assert.deepEqual(cleanProgress({ settings: { aiConsent: false, aiFullMarks: 1 } }), { settings: { aiConsent: false, aiFullMarks: 1 } });
  for (const bad of [{ aiConsent: 'yes' }, { aiConsent: 1 }, { aiConsent: null }, { aiFullMarks: 0 }, { aiFullMarks: 101 }, { aiFullMarks: '10' }, { aiFullMarks: null }, { aiFullMarks: { x: 1 } }]) {
    assert.deepEqual(cleanProgress({ settings: { ...bad, cut: 50 } }), { settings: { cut: 50 } }, JSON.stringify(bad));
  }
});

test('written settings survive cleaning only as numbers in range', () => {
  assert.deepEqual(cleanProgress({ settings: { wMinPerQ: 9, wMarksPerQ: 10 } }), { settings: { wMinPerQ: 9, wMarksPerQ: 10 } });
  for (const bad of [{ wMinPerQ: 0 }, { wMinPerQ: 181 }, { wMinPerQ: '9' }, { wMarksPerQ: 0 }, { wMarksPerQ: 101 }, { wMarksPerQ: null }, { wMarksPerQ: [1] }]) {
    assert.deepEqual(cleanProgress({ settings: { ...bad, cut: 50 } }), { settings: { cut: 50 } }, JSON.stringify(bad));
  }
});

test('memo: only well-formed marks are kept', () => {
  const raw = { memo: { aaaaaaaaaaaa: 5, bbbbbbbbbbbb: -7, cccccccccccc: 0, dddddddddddd: 'x', __proto__: 1, 'bad id': 3 } };
  assert.deepEqual(cleanProgress(raw)?.memo, { aaaaaaaaaaaa: 5, bbbbbbbbbbbb: -7 });
  assert.deepEqual(cleanProgress({ memo: [1, 2] })?.memo, {});
  assert.equal('memo' in (cleanProgress({ bookmarks: [] }) as object), false);
});

test('size limits: an entry over a length limit is dropped, one at the limit is kept', () => {
  const x = (n: number) => 'x'.repeat(n);
  const out = cleanProgress({
    results: [
      { file: 'a.json', exam_id: x(LIMITS.examId), exam_title: x(LIMITS.examTitle) },
      { file: 'b.json', exam_id: x(LIMITS.examId + 1) },
      { file: 'c.json', exam_title: x(LIMITS.examTitle + 1) },
      { file: 'd.json', answers: Array.from({ length: LIMITS.answers + 1 }, () => ({})) },
    ],
    practice: [
      { id: x(LIMITS.eventId), status: 'wrong', at: x(LIMITS.eventAt) },
      { id: x(LIMITS.eventId + 1), status: 'wrong', at: 't' },
      { id: 'q', status: 'wrong', at: x(LIMITS.eventAt + 1) },
    ],
    bookmarks: [x(LIMITS.bookmarkChars), x(LIMITS.bookmarkChars + 1)],
    drafts: { a: x(LIMITS.draftChars), b: x(LIMITS.draftChars + 1), [x(LIMITS.draftKeyChars + 1)]: 'k' },
    settings: { profileName: x(LIMITS.settingChars), long: x(LIMITS.settingChars + 1), [x(LIMITS.settingKeyChars + 1)]: 1 },
    course: { 1: { t: 1 }, [x(LIMITS.courseKeyChars + 1)]: { t: 1 } },
  })!;
  assert.deepEqual(out.results!.map(r => r.file), ['a.json']);
  assert.equal(out.practice!.length, 1);
  assert.deepEqual(out.bookmarks, [x(LIMITS.bookmarkChars)]);
  assert.deepEqual(Object.keys(out.drafts!), ['a']);
  assert.deepEqual(Object.keys(out.settings!), ['profileName']);
  assert.deepEqual(Object.keys(out.course!), ['1']);
});

test('size limits: a list or map over its count keeps its first items', () => {
  const n = (k: number) => Array.from({ length: k }, (_, i) => i);
  const out = cleanProgress({
    results: n(LIMITS.results + 2).map(i => ({ file: `r${i}.json` })),
    bookmarks: n(LIMITS.bookmarks + 2).map(String),
    drafts: Object.fromEntries(n(LIMITS.drafts + 2).map(i => ['d' + i, 'x'])),
    settings: Object.fromEntries(n(LIMITS.settings + 2).map(i => ['s' + i, i])),
    course: Object.fromEntries(n(LIMITS.course + 2).map(i => [String(i + 1), { t: 1 }])),
    deleted: n(LIMITS.deleted + 2).map(i => `r${i}.json`),
  })!;
  assert.equal(out.results!.length, LIMITS.results);
  assert.equal(out.results![0].file, 'r0.json');
  assert.equal(out.bookmarks!.length, LIMITS.bookmarks);
  assert.equal(Object.keys(out.drafts!).length, LIMITS.drafts);
  assert.equal(Object.keys(out.settings!).length, LIMITS.settings);
  assert.equal(Object.keys(out.course!).length, LIMITS.course);
  assert.equal(out.deleted!.length, LIMITS.deleted);
});

test('size limits stay far above what the app itself writes', () => {
  assert.ok(LIMITS.answers >= 15_000 && LIMITS.bookmarks >= 15_000 && LIMITS.drafts >= 5_000);
  assert.ok(LIMITS.examId >= 60 + 1 && LIMITS.eventAt >= 24 && LIMITS.course >= 100);
});

