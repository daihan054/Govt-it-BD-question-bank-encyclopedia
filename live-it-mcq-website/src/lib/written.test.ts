/// <reference types="node" />
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import type { WrittenGrade, WrittenResult } from '../state/types';
import { rng } from './exam';
import { legacy } from './legacyApp.testutil';
import { seededMath, testWritten } from './testBank.testutil';
import {
  finishWritten, gradeFromInput, gradeMarks, GRADES, itWrittenTopics, pickWritten, presetWritten, presetWrittenExam, startWrittenState, WPRESETS, writtenDue,
  writtenNew, writtenProgress, writtenRepeat, writtenResultTopics, writtenSeenCount, writtenSubRows, writtenTimeUsed, writtenWeak, wTopics,
} from './written';

process.env.TZ = 'Asia/Dhaka';

const WRITTEN = testWritten();
const W_BY_ID = new Map(WRITTEN.map(q => [q.id, q]));
const iso = (day: number, h = 10) => new Date(Date.UTC(2026, 11, day, h)).toISOString();
const grades: WrittenGrade[] = [
  { id: 'w1', grade: 'no', at: iso(1) }, { id: 'w1', grade: 'part', at: iso(2) }, { id: 'w1', grade: 'ok', at: iso(5) }, { id: 'w1', grade: 'ok', at: iso(12) },
  { id: 'w1', grade: 'ok', at: iso(20) }, { id: 'w2', grade: 'ok', at: iso(3, 20) }, { id: 'w3', grade: 'part', at: iso(4), exam: 'w-daily' }, { id: 'gone', grade: 'no', at: iso(1) },
];
const LEGACY = ['ymd', 'addDays', 'shuffle', 'GENERAL', 'WGAPS', 'GRADES', 'writtenProgress', 'writtenDue', 'wTopics', 'WPRESETS', 'itTopics', 'presetWritten', 'pickWritten'];
const old = (env: object = {}) => legacy(LEGACY, { STATE: { written: grades }, WRITTEN, W_BY_ID, ...env });

test('grade labels and presets are copied from app.js', () => {
  const L = old();
  assert.deepEqual(Object.keys(GRADES), Object.keys(L.GRADES));
  assert.deepEqual(GRADES, { no: "Didn't know", part: 'Partly', ok: 'Got it' });
  assert.deepEqual(Object.keys(WPRESETS), Object.keys(L.WPRESETS));
  for (const k of Object.keys(WPRESETS) as (keyof typeof WPRESETS)[]) {
    const { title: _a, ...ours } = WPRESETS[k] as { title: string };
    const { title: _b, ...theirs } = (L.WPRESETS as unknown as Record<string, { title: string }>)[k];
    assert.deepEqual(ours, theirs);
  }
  assert.deepEqual(gradeMarks(10), [0, 5, 10]);
});

test('writtenProgress and writtenDue match app.js', () => {
  const L = old();
  const prog = writtenProgress(grades);
  assert.deepEqual([...prog], [...L.writtenProgress()]);
  assert.deepEqual(writtenDue(prog, W_BY_ID), L.writtenDue());
  assert.equal(prog.get('w1')?.due, null);
  assert.equal(prog.get('w2')?.due, '2026-12-11');
  assert.deepEqual(writtenDue(prog, W_BY_ID, '2026-12-07').map(q => q.id), ['w3']);
});

test('weak, seen, repeat and new lists follow the written screens', () => {
  const prog = writtenProgress(grades);
  assert.deepEqual(writtenWeak(prog, W_BY_ID).map(q => q.id), ['w3']);
  assert.equal(writtenSeenCount(prog, W_BY_ID), 3);
  assert.deepEqual(writtenRepeat(WRITTEN), WRITTEN.filter(q => q.asked > 1));
  assert.equal(writtenNew(WRITTEN, prog).length, WRITTEN.length - 3);
});

test('wTopics, pickWritten and presetWritten give the same papers as app.js for the same random numbers', () => {
  const L = old({ Math: seededMath('paper') });
  assert.deepEqual(wTopics(WRITTEN), L.wTopics());
  assert.deepEqual(itWrittenTopics(WRITTEN), L.itTopics());
  const prog = writtenProgress(grades);
  const ours = pickWritten(12, ['database', 'oop', 'gk'], WRITTEN, prog, rng('paper'));
  assert.deepEqual(ours.map(q => q.id), L.pickWritten(12, ['database', 'oop', 'gk']).map((q: { id: string }) => q.id));
  for (const key of ['daily', 'half', 'full']) {
    const L2 = old({ Math: seededMath(key) });
    assert.deepEqual(presetWritten(key, WRITTEN, prog, rng(key)).map(q => q.id), L2.presetWritten(key).map((q: { id: string }) => q.id));
  }
  const all = pickWritten(5000, null, WRITTEN, prog, rng('all'));
  assert.equal(all.length, WRITTEN.length);
  const exam = presetWrittenExam('full', WRITTEN, prog, rng('f'));
  assert.equal(exam.id, 'w-full');
  assert.equal(exam.questions.length, 10);
  assert.equal(exam.questions.filter(q => ['gk', 'bangla', 'english', 'math'].includes(q.topic)).length, 2);
});

test('finishWritten rebuilds the old written result byte for byte', () => {
  const snap = JSON.parse(readFileSync(new URL('../state/fixtures/legacy-snapshot.json', import.meta.url), 'utf8'));
  for (const r of snap.writtenResults as WrittenResult[]) {
    const S = { id: r.exam_id, title: r.exam_title, minutes: r.time_limit_sec / 60, marks: r.per_question, ids: r.answers.map(a => a.id), startedAt: 0 };
    const qs = r.answers.map(a => ({ id: a.id, topic: a.topic, sub: '', q: a.q, asked: 1 }));
    const { file, ...rest } = r;
    const out = finishWritten(S, qs, r.answers.map(a => a.got), r.answers.map(a => a.grade), r.time_used_sec, new Date(r.submitted_at));
    assert.equal(JSON.stringify(out), JSON.stringify(rest));
    assert.match(file, /^written_\d{17}\.json$/);
  }
});

test('written exam state, timer and self-marks', () => {
  const S = startWrittenState({ id: 'w-daily', title: 'দৈনিক Written', minutes: 45, marks: 10, questions: WRITTEN.slice(0, 2) }, 5000);
  assert.deepEqual(S, { id: 'w-daily', title: 'দৈনিক Written', minutes: 45, marks: 10, ids: ['w0', 'w1'], startedAt: 5000 });
  assert.equal(writtenTimeUsed(S, 5000 + 61400), 61);
  assert.equal(writtenTimeUsed(S, 5000 + 99999999), 2700);
  assert.deepEqual(gradeFromInput('8', 10), { got: 8, grade: 'ok' });
  assert.deepEqual(gradeFromInput('7.5', 10), { got: 7.5, grade: 'part' });
  assert.deepEqual(gradeFromInput('', 10), { got: 0, grade: 'no' });
  assert.deepEqual(gradeFromInput('99', 10), { got: 10, grade: 'ok' });
  const r = finishWritten(S, WRITTEN.slice(0, 2), [null, 5], [null, 'part'], 10);
  assert.equal(r.score, 5);
  assert.deepEqual(r.answers.map(a => [a.got, a.grade]), [[0, 'no'], [5, 'part']]);
  assert.deepEqual(writtenResultTopics({ answers: [{ topic: 'a', got: 10, marks: 10 }, { topic: 'b', got: 0, marks: 10 }] }), [['b', { got: 0, max: 10 }], ['a', { got: 10, max: 10 }]]);
});

test('finishWritten adds ai to an answer only when given, as its last key', () => {
  const S = startWrittenState({ id: 'w-daily', title: 'দৈনিক Written', minutes: 45, marks: 10, questions: WRITTEN.slice(0, 3) }, 5000);
  const now = new Date('2026-12-27T00:00:00.000Z');
  const ai = { v: 1 as const, m: 'gemini-3.8-flash', got: 7, of: 10, conf: 0.8, at: now.toISOString() };
  const plain = finishWritten(S, WRITTEN.slice(0, 3), [7, 5, null], ['part', 'part', null], 60, now);
  assert.equal(JSON.stringify(finishWritten(S, WRITTEN.slice(0, 3), [7, 5, null], ['part', 'part', null], 60, now, [])), JSON.stringify(plain));
  const out = finishWritten(S, WRITTEN.slice(0, 3), [7, 5, null], ['part', 'part', null], 60, now, [ai, null, undefined]);
  assert.deepEqual(Object.keys(out.answers[0]), ['id', 'n', 'topic', 'q', 'marks', 'got', 'grade', 'ai']);
  assert.deepEqual(out.answers[0].ai, ai);
  assert.equal(JSON.stringify(out.answers.slice(1)), JSON.stringify(plain.answers.slice(1)));
  assert.equal(JSON.stringify({ ...out, answers: out.answers.map(({ ai: _, ...a }) => a) }), JSON.stringify(plain));
});

test('written subtopic rows: biggest first, top three marked, progress counted', () => {
  const t = WRITTEN[0].topic;
  const prog = writtenProgress([{ id: WRITTEN[0].id, grade: 'ok', at: iso(1) }]);
  const rows = writtenSubRows(t, WRITTEN, prog);
  assert.ok(rows.every((x, i) => i === 0 || rows[i - 1].n >= x.n));
  assert.deepEqual(rows.map(r => r.top), rows.map((_, i) => i < 3));
  assert.equal(rows.reduce((a, r) => a + r.done, 0), 1);
});
