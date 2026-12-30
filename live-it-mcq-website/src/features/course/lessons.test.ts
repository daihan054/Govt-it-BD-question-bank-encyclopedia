/// <reference types="node" />
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { LESSONS } from './lessons';

const APP = fileURLToPath(new URL('../../../', import.meta.url));

/* index.json's topics and subtopics, made by the same build_next_data.py functions from the bank (both sources), so the
   check runs before the data is built (CI runs npm test first) */
function bankSubs(): { mcq: Record<string, string[]>; w: Record<string, string[]> } {
  const script = 'import json, sys; sys.argv = [sys.argv[0]]; sys.path.insert(0, "scripts"); import build_next_data as b; '
    + 'subs = lambda ts: {t["topic"]: [s["sub"] for s in t["subs"]] for t in ts}; '
    + 'print(json.dumps({"mcq": subs(b.mcq_topics(b.bank.load())), "w": subs(b.written_topics(b.bank.load_written()))}))';
  return JSON.parse(execFileSync('python3', ['-c', script], { cwd: APP, encoding: 'utf8', maxBuffer: 1 << 26 }));
}

test('every subject and subtopic a lesson names is in the bank, so a renamed subtopic is caught', () => {
  const bank = bankSubs();
  const missing: string[] = [];
  for (const l of LESSONS) {
    for (const kind of ['mcq', 'w'] as const) {
      for (const [t, subs] of Object.entries(l[kind] || {})) {
        const have = bank[kind][t];
        const where = `${l.v ? 'class ' + l.v : l.it} ${kind === 'w' ? 'written' : 'MCQ'}`;
        if (!have) { missing.push(`${where}: subject "${t}"`); continue; }
        if (subs === '*') continue;
        subs.filter(s => !have.includes(s)).forEach(s => missing.push(`${where}: "${t}" › "${s}"`));
      }
    }
  }
  assert.deepEqual(missing, []);
});
