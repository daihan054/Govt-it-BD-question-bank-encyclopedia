/// <reference types="node" />
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

/* The class video ids are given only to approved users (useCourseAccess().videos, from Firestore).
   None may come back into the shipped code: src/ (minus the tests) and public/ are bundled or copied into the site.
   The old app (legacy/) and the build scripts may not hold one either, and no file of the repository may hold
   one of the ids the old app used to carry (scripts/old-video-ids.sha256 keeps only their SHA-256 hashes). */

const APP = fileURLToPath(new URL('../../../', import.meta.url));
const REPO = fileURLToPath(new URL('../../../../', import.meta.url));
const SKIP_DIRS = new Set(['node_modules', '.expo', 'dist', '_site', 'tracker']);
const BINARY = /\.(png|jpe?g|gif|webp|ico|svg|woff2?|ttf|otf|mp4|webm|pdf)$/i;
const TEST_FILE = /\.(test|testutil)\.[cm]?[jt]sx?$/;

function files(dir: string, keep: (path: string) => boolean): string[] {
  if (!existsSync(dir)) return [];
  return readdirSync(dir).flatMap(name => {
    const path = dir + '/' + name;
    if (statSync(path).isDirectory()) return SKIP_DIRS.has(name) || name.startsWith('.') ? [] : files(path, keep);
    return keep(path) ? [path] : [];
  });
}

const shipped = (): string[] => [
  ...files(APP + 'src', p => /\.(ts|tsx|js|mjs|json)$/.test(p) && !TEST_FILE.test(p)),
  ...files(APP + 'public', p => !BINARY.test(p)),
];

const guarded = (): string[] => [
  ...shipped(),
  ...files(APP + 'legacy', p => /\.(js|html|css)$/.test(p) && !p.includes('/vendor/')),
  ...files(APP + 'scripts', p => /\.(py|mjs|js|ts|json)$/.test(p)),
];

/* SHA-256 hashes of the ids the old app used to carry (the ids themselves are never kept in the repository) */
const OLD_ID_HASHES = new Set(readFileSync(APP + 'scripts/old-video-ids.sha256', 'utf8').split('\n').map(l => l.trim()).filter(Boolean));
const ID_TOKEN = /[A-Za-z0-9_-]{11,64}/g;
const sha = (s: string) => createHash('sha256').update(s).digest('hex');

/* every token that could be a YouTube id (11 characters) or a Drive file id (25 to 64) and hashes to an old id */
function oldIds(text: string): string[] {
  const out = new Set<string>();
  for (const m of text.matchAll(ID_TOKEN)) {
    const t = m[0];
    if ((t.length === 11 || t.length >= 25) && OLD_ID_HASHES.has(sha(t))) out.add(t.slice(0, 4) + '...');
  }
  return [...out];
}

const PATTERNS: [string, RegExp][] = [
  ['a quoted Google Drive file id', /["'`]1[A-Za-z0-9_-]{32}["'`]/],
  ['a Google Drive file link with an id', /drive\.google\.com\/file\/d\/[A-Za-z0-9_-]{20,}/],
  ['a YouTube link with a video id', /(youtube\.com\/(embed\/|watch\?v=)|youtu\.be\/)[A-Za-z0-9_-]{11}/],
  ['a YT_IDS map with values', /\bYT_IDS['"]?\s*(?::[^=\n]*)?[=:]\s*\{\s*['"]?\d+['"]?\s*:/],
  ['a DRIVE map with values', /\bDRIVE['"]?\s*(?::[^=\n]*)?[=:]\s*\{\s*['"]?\d+['"]?\s*:/],
  ['a non-empty VIDEO_BASE', /\bVIDEO_BASE['"]?\s*(?::\s*string\s*)?[=:]\s*['"`][^'"`\s]+['"`]/],
  ['a lesson with a video id', /\{\s*v:\s*\d+,[^\n}]*\bid:\s*["'`]/],
];

test('the shipped code, the old app and the build scripts have no class video ids', () => {
  const list = guarded();
  assert.ok(list.some(p => p.endsWith('/src/features/course/lessons.ts')), 'the scan must cover the lesson list');
  assert.ok(list.some(p => p.endsWith('/legacy/app.js')), 'the scan must cover the old app');
  const hits: string[] = [];
  for (const path of list) {
    const text = readFileSync(path, 'utf8'), rel = path.slice(APP.length);
    for (const [what, re] of PATTERNS) if (re.test(text)) hits.push(`${rel}: ${what}`);
  }
  assert.deepEqual(hits, []);
});

test('no file of the repository holds a video id the old app used to carry', () => {
  assert.equal(OLD_ID_HASHES.size, 90);
  assert.ok([...OLD_ID_HASHES].every(h => /^[0-9a-f]{64}$/.test(h)));
  const list = files(REPO, p => !BINARY.test(p) && statSync(p).size <= 20_000_000);
  assert.ok(list.some(p => p.endsWith('/live-it-mcq-website/legacy/app.js')), 'the scan must cover the whole repository');
  const hits = list.flatMap(path => oldIds(readFileSync(path, 'utf8')).map(id => `${path.slice(REPO.length)}: an old class video id (${id})`));
  assert.deepEqual(hits, []);
});

test('the guard patterns catch ids in the forms they used to have', () => {
  const drive = '"1' + 'A'.repeat(32) + '"';
  const caught = (s: string) => PATTERNS.some(([, re]) => re.test(s));
  assert.ok(caught(`{ v: 1, video: "Intro", id: ${drive}, it: "x" }`));
  assert.ok(caught(`const ids = [${drive}];`));
  assert.ok(caught("export const YT_IDS: Record<number, string> = { 1: 'AAAAAAAAAAA' };"));
  assert.ok(caught("const DRIVE = { 3: 'x' };"));
  assert.ok(caught("export const VIDEO_BASE: string = 'https://example.org/v/';"));
  assert.ok(caught('{"VIDEO_BASE":"https://example.org/v/","YT_IDS":{"1":"x"}}'));
  assert.ok(!caught('{!data.VIDEO_BASE && !yt && <Muted className="mb-1">x</Muted>}'));
  assert.ok(caught('src="https://drive.google.com/file/d/1' + 'B'.repeat(32) + '/preview"'));
  assert.ok(caught('https://www.youtube.com/embed/' + 'C'.repeat(11)));
  assert.ok(!caught('`https://drive.google.com/file/d/${id}/preview`'));
  assert.ok(!caught("export interface CourseVideos { VIDEO_BASE: string; YT_IDS: Record<number, string>; DRIVE: Record<number, string> }"));
});

test('the old id check finds a hashed id inside any text', () => {
  const fake = 'Q'.repeat(33);
  OLD_ID_HASHES.add(sha(fake));
  try {
    assert.deepEqual(oldIds(`{ v: 1, id: "${fake}" }`), ['QQQQ...']);
    assert.deepEqual(oldIds(`https://drive.google.com/file/d/${fake}/preview`), ['QQQQ...']);
    assert.deepEqual(oldIds('Q'.repeat(34)), []);
  } finally {
    OLD_ID_HASHES.delete(sha(fake));
  }
});
