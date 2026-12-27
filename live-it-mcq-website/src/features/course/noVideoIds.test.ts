/// <reference types="node" />
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

/* The class video ids are given only to approved users (useCourseAccess().videos, from Firestore).
   None may come back into the shipped code: src/ (minus the tests) and public/ are bundled or copied into the site. */

const APP = fileURLToPath(new URL('../../../', import.meta.url));
const SKIP_DIRS = new Set(['node_modules', '.expo', 'dist']);
const BINARY = /\.(png|jpe?g|gif|webp|ico|svg|woff2?|ttf|otf|mp4|webm|pdf)$/i;
const TEST_FILE = /\.(test|testutil)\.[cm]?[jt]sx?$/;

function files(dir: string, keep: (path: string) => boolean): string[] {
  if (!existsSync(dir)) return [];
  return readdirSync(dir).flatMap(name => {
    const path = dir + '/' + name;
    if (statSync(path).isDirectory()) return SKIP_DIRS.has(name) ? [] : files(path, keep);
    return keep(path) ? [path] : [];
  });
}

const shipped = (): string[] => [
  ...files(APP + 'src', p => /\.(ts|tsx|js|mjs|json)$/.test(p) && !TEST_FILE.test(p)),
  ...files(APP + 'public', p => !BINARY.test(p)),
];

/* every id app.js (the old app, not deployed) still has, when it is there: the Drive ids of LESSONS and the YT_IDS values */
function knownIds(): string[] {
  const app = APP + 'legacy/app.js';
  if (!existsSync(app)) return [];
  const text = readFileSync(app, 'utf8');
  const drive = [...text.matchAll(/\bid: "([A-Za-z0-9_-]{20,})"/g)].map(m => m[1]);
  const yt = text.match(/const YT_IDS = \{([^}]*)\}/);
  return [...drive, ...(yt ? [...yt[1].matchAll(/'([A-Za-z0-9_-]{11})'/g)].map(m => m[1]) : [])];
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

test('the shipped code has no class video ids', () => {
  const list = shipped();
  assert.ok(list.some(p => p.endsWith('/src/features/course/lessons.ts')), 'the scan must cover the lesson list');
  const ids = knownIds();
  const hits: string[] = [];
  for (const path of list) {
    const text = readFileSync(path, 'utf8'), rel = path.slice(APP.length);
    for (const [what, re] of PATTERNS) if (re.test(text)) hits.push(`${rel}: ${what}`);
    for (const id of ids) if (text.includes(id)) hits.push(`${rel}: the id of a class video (${id.slice(0, 4)}...)`);
  }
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
