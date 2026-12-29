/// <reference types="node" />
import assert from 'node:assert/strict';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

/* The browser's own confirm / alert / prompt boxes (and React Native's Alert.alert) are not used by the app:
   every question or message goes through ask() / tell() in src/state/dialog.ts, which shows the in-app dialog.
   Only dialog.ts itself may touch the native ones (its fallback before the host is mounted). */

const APP = fileURLToPath(new URL('../../', import.meta.url));
const TEST_FILE = /\.(test|testutil)\.[cm]?[jt]sx?$/;
const ALLOWED = new Set(['src/state/dialog.ts']);

/* files another change is converting right now; emptied when that work lands */
const PENDING = new Set([
  'src/app/exam/index.tsx',
  'src/features/mcq/PracticeView.tsx',
  'src/features/mcq/startExam.ts',
  'src/features/written/ui.tsx',
  'src/features/written/start.ts',
  'src/features/written/ExamScreens.tsx',
]);

const PATTERNS: [string, RegExp][] = [
  ['window.confirm/alert/prompt', /\b(?:window|globalThis|self|top|parent)\s*\.\s*(?:confirm|alert|prompt)\b/],
  ['a bracketed confirm/alert/prompt', /\[\s*['"`](?:confirm|alert|prompt)['"`]\s*\]/],
  ['a bare confirm()/alert()/prompt() call', /(?<![\w$.])(?:confirm|alert|prompt)\s*\(/],
  ['Alert.alert', /\bAlert\s*\.\s*(?:alert|prompt)\b/],
];

function sources(dir: string): string[] {
  return readdirSync(dir).flatMap(name => {
    const path = dir + '/' + name;
    if (statSync(path).isDirectory()) return sources(path);
    return /\.tsx?$/.test(name) && !TEST_FILE.test(name) ? [path] : [];
  });
}

const stripComments = (text: string): string =>
  text.replace(/\/\*[\s\S]*?\*\//g, m => m.replace(/[^\n]/g, ' ')).replace(/^\s*\/\/.*$/gm, '');

export function nativeDialogUses(text: string): string[] {
  const lines = stripComments(text).split('\n');
  const hits: string[] = [];
  lines.forEach((line, i) => {
    for (const [what, re] of PATTERNS) if (re.test(line)) hits.push(`${i + 1}: ${what}: ${line.trim()}`);
  });
  return hits;
}

test('the scanner finds every form of a native dialog and nothing else', () => {
  const bad = [
    "if (!window.confirm('Go?')) return;",
    "window.alert('x')",
    "const name = window.prompt('Name?');",
    "if (typeof confirm === 'function' && !confirm(MSG.x)) return;",
    "alert(text);",
    "globalThis.alert('x')",
    "window['confirm']('x')",
    "Alert.alert('Title', 'Body')",
  ];
  for (const line of bad) assert.notEqual(nativeDialogUses(line).length, 0, line);
  const fine = [
    "await ask({ title: 'Delete?', message: 'x', danger: true });",
    "void tell('Pick at least one topic.');",
    "const ok = confirmBox(text);",
    "n.confirm(message)",
    "const onConfirm = () => {};",
    "/* window.confirm is replaced by ask() */",
    "// alert('old')",
    "props.onConfirm(n)",
  ];
  for (const line of fine) assert.deepEqual(nativeDialogUses(line), [], line);
});

test('no file in src/ opens the browser confirm / alert / prompt or Alert.alert (use ask / tell from src/state/dialog.ts)', () => {
  const found: string[] = [];
  for (const path of sources(APP + 'src')) {
    const rel = path.slice(APP.length);
    if (ALLOWED.has(rel) || PENDING.has(rel)) continue;
    for (const hit of nativeDialogUses(readFileSync(path, 'utf8'))) found.push(`${rel}:${hit}`);
  }
  assert.deepEqual(found, [], 'native dialogs found:\n' + found.join('\n'));
});

test('the allowed file exists', () => {
  for (const rel of ALLOWED) assert.ok(statSync(APP + rel).isFile(), rel);
});
