/// <reference types="node" />
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import type { Result, RunningExam } from '../state/types';
import { ymd } from './dates';
import {
  answeredByTopic, coverage, coverNote, customExam, examinedSubs, examList, leftTitle, poolBySub, subDone, examSubs, finishExam, IT_QUOTA, pick, practiceAsExam, PRESETS, presetExam, quizBase, quizExam, quizTree,
  resultFileName, resultPct, resultTopics, rng, scale, scopeOf, scopeResults, scopeTitle, secondsLeft, shuffle, startExamState, subKey, toggleAnswer, topicCounts, topicDone,
} from './exam';
import { progress } from './history';
import { legacy } from './legacyApp.testutil';
import { examPool, visibleBank, withDefaults } from './settings';
import { testBank } from './testBank.testutil';

process.env.TZ = 'Asia/Dhaka';

const BANK = testBank();
const BY_ID = new Map(BANK.map(q => [q.id, q]));
const LEGACY = ['ymd', 'addDays', 'GAPS', 'progress', 'settings', 'gradable', 'isVisible', 'visibleBank', 'examPool', 'rng', 'shuffle', 'scale', 'IT_QUOTA', 'PRESETS',
  'pick', 'presetExam', 'GENERAL', 'NAMES', 'tn', 'TITLE_SEP', 'SEP', 'scopeOf', 'scopeResults', 'examinedSubs', 'examSubs',
  'answeredByTopic', 'poolBySub', 'coverage', 'subDone', 'topicDone', 'coverNote', 'LEFT_TAG', 'leftTitle', 'examList', 'topics'];
const old = (STATE: object, env: object = {}) => legacy(LEGACY, { STATE, BANK, BY_ID, ...env });

test('rng and shuffle give the same sequence as app.js', () => {
  const L = old({ settings: {} });
  const a = rng('daily-2026-12-26'), b = L.rng('daily-2026-12-26');
  for (let i = 0; i < 20; i++) assert.equal(a(), b());
  const list = Array.from({ length: 50 }, (_, i) => i);
  assert.deepEqual(shuffle(list, rng('x')), L.shuffle(list, L.rng('x')));
  assert.deepEqual(list, Array.from({ length: 50 }, (_, i) => i));
});

test('scale, IT_QUOTA and PRESETS match app.js', () => {
  const L = old({ settings: {} });
  assert.deepEqual(IT_QUOTA, L.IT_QUOTA);
  assert.deepEqual(PRESETS, L.PRESETS);
  assert.deepEqual(scale(IT_QUOTA, 37), L.scale(IT_QUOTA, 37));
  assert.equal(Object.values(PRESETS.daily.quota).reduce((a, b) => a + b, 0), 50);
});

test('daily presets are the same exam as app.js builds for the day', () => {
  for (const src of ['both', 'previous']) {
    const STATE = { settings: { questionSource: src }, results: [], practice: [] };
    const L = old(STATE);
    const pool = examPool(visibleBank(BANK, withDefaults(STATE.settings as never)));
    for (const key of ['daily', 'general']) {
      const ours = presetExam(key, pool, null, ymd());
      const theirs = L.presetExam(key);
      assert.equal(ours.id, theirs.id);
      assert.equal(ours.title, theirs.title);
      assert.deepEqual(ours.questions.map(q => q.id), theirs.questions.map((q: { id: string }) => q.id));
    }
  }
});

test('pick without a seed puts unseen questions first', () => {
  const pool = examPool(BANK);
  const hist = progress([], pool.filter(q => q.topic === 'database').slice(1).map(q => ({ id: q.id, status: 'correct', at: '2026-01-01T00:00:00Z' })) as never);
  const out = pick({ database: 1 }, pool, null, hist, rng('r'));
  assert.equal(out[0].id, pool.find(q => q.topic === 'database')!.id);
});

test('finishExam rebuilds the old result objects byte for byte', () => {
  const snap = JSON.parse(readFileSync(new URL('../state/fixtures/legacy-snapshot.json', import.meta.url), 'utf8'));
  for (const r of snap.results as Result[]) {
    const submitted = new Date(r.submitted_at);
    const S: RunningExam = {
      id: r.exam_id, title: r.exam_title, minutes: r.time_limit_sec / 60, ids: r.answers.map(a => a.id), marks: r.marks,
      startedAt: submitted.getTime() - r.time_used_sec * 1000, answers: {}, scope: r.scope || null,
    };
    r.answers.forEach(a => { if (a.chosen !== null) S.answers[a.id] = a.chosen; });
    const qs = r.answers.map(a => ({ id: a.id, topic: a.topic, sub: '', q: a.q as string, options: a.options as string[], answer: a.correct_idx }));
    const { file, ...rest } = r;
    assert.equal(JSON.stringify(finishExam(S, qs, r.auto_submitted, submitted)), JSON.stringify(rest));
    assert.ok(file.startsWith(r.exam_id + '_'));
  }
});

test('startExamState, toggleAnswer, secondsLeft follow the exam screen', () => {
  const s = withDefaults({ wrong: 0.5, perQSec: 60 });
  const qs = BANK.slice(0, 3);
  const S = startExamState({ id: 'custom', title: 't', questions: qs }, s, 1000);
  assert.deepEqual(S, { id: 'custom', title: 't', minutes: 3, ids: ['q0', 'q1', 'q2'], marks: { correct: 1, wrong: -0.5 }, startedAt: 1000, answers: {}, scope: null });
  const quiz = startExamState({ id: 'quiz', title: 'Quiz Master', questions: qs, marks: { correct: 1, wrong: -0 } }, s, 0);
  assert.deepEqual(quiz.marks, { correct: 1, wrong: -0 });
  const a = toggleAnswer(S, 'q0', 2);
  assert.deepEqual(a.answers, { q0: 2 });
  assert.deepEqual(toggleAnswer(a, 'q0', 2).answers, {});
  assert.deepEqual(S.answers, {});
  assert.equal(secondsLeft(S, 1000 + 60000), 120);
  const r = finishExam(a, qs.map(q => ({ ...q, answer: 2 })), true, new Date(1000 + 999999999));
  assert.equal(r.time_used_sec, 180);
  assert.equal(r.score, 1);
  assert.equal(r.skipped, 2);
  assert.equal('scope' in r, false);
});

test('result file names, percentage and topic table', () => {
  assert.equal(resultFileName('daily-2026-12-26', new Date('2026-12-26T09:21:35.786Z')), 'daily-2026-12-26_20261226092135786.json');
  assert.equal(resultPct({ score: 1.25, max_score: 8 }), 16);
  assert.equal(resultPct({ score: 0, max_score: 0 }), 0);
  const t = resultTopics({ answers: [{ topic: 'a', status: 'correct' }, { topic: 'b', status: 'wrong' }, { topic: 'a', status: 'wrong' }] } as never);
  assert.deepEqual(t, [['b', { n: 1, ok: 0 }], ['a', { n: 2, ok: 1 }]]);
});

test('scopes, legacy title match, ticks and topicDone match app.js', () => {
  const subsOf = (t: string) => [...new Set(BANK.filter(q => q.topic === t && q.answer !== null && q.options.length > 1 && !q.conflict).map(q => q.sub))];
  const results = [
    { exam_id: 'custom', exam_title: 'x', scope: { topic: 'database', sub: subsOf('database')[0] } },
    { exam_id: 'custom', exam_title: 'Database — ' + subsOf('database')[1] },
    { exam_id: 'custom', exam_title: 'Database — সব প্রশ্ন' },
    { exam_id: 'custom', exam_title: 'Computer Networks — ' + subsOf('computer-networks')[0] },
    { exam_id: 'quiz', exam_title: 'Database — ' + subsOf('database')[2] },
    { exam_id: 'custom', exam_title: 'Custom: Database' },
    ...subsOf('oop').map(s => ({ exam_id: 'custom', exam_title: scopeTitle('oop', s) })),
  ];
  const STATE = { settings: {}, results, practice: [] };
  const L = old(STATE);
  results.forEach(r => assert.deepEqual(scopeOf(r), L.scopeOf(r)));
  assert.deepEqual(scopeOf(results[2]), { topic: 'database', sub: '' });
  assert.deepEqual([...examinedSubs(results)], [...L.examinedSubs()]);
  const vis = visibleBank(BANK, withDefaults({}));
  for (const t of ['database', 'oop', 'computer-networks', 'nothing']) assert.deepEqual(examSubs(t, vis), L.examSubs(t));
  for (const sc of [{ topic: 'database', sub: '' }, { topic: 'database', sub: subsOf('database')[1] }]) {
    assert.deepEqual(scopeResults(results, sc), L.scopeResults(sc));
  }
  assert.ok(examinedSubs(results).has(subKey('database', subsOf('database')[0])));
});

test('coverage, ticks and the remaining-questions exam match app.js', () => {
  const gradableIn = (t: string, s?: string) =>
    BANK.filter(q => q.topic === t && (s === undefined || q.sub === s) && q.answer !== null && q.options.length > 1);
  const subsOf = (t: string) => [...new Set(gradableIn(t).filter(q => !q.conflict).map(q => q.sub))];
  const answered = (qs: { id: string }[], chosen: number | null = 0) => qs.map(q => ({ id: q.id, chosen }));
  const db = subsOf('database');
  const half = gradableIn('database', db[0]);
  const results = [
    { exam_id: 'custom', exam_title: 'x', scope: { topic: 'database', sub: db[0] }, answers: answered(half.slice(0, Math.ceil(half.length / 2))) },
    { exam_id: 'custom', exam_title: 'x', scope: { topic: 'database', sub: db[1] }, answers: answered(gradableIn('database', db[1])) },
    { exam_id: 'custom', exam_title: 'x', scope: { topic: 'database', sub: db[2] }, answers: answered(gradableIn('database', db[2]), null) },
    { exam_id: 'daily', exam_title: 'x', answers: answered(gradableIn('oop')) },
    ...subsOf('oop').map(s => ({ exam_id: 'custom', exam_title: scopeTitle('oop', s), answers: answered(gradableIn('oop', s)) })),
  ];
  const STATE = { settings: {}, results, practice: [] };
  const L = old(STATE);
  const vis = visibleBank(BANK, withDefaults({}));
  const seen = answeredByTopic(results), pool = poolBySub(vis);
  assert.deepEqual([...seen].map(([k, v]) => [k, [...v]]), [...L.answeredByTopic()].map(([k, v]: [string, Set<string>]) => [k, [...v]]));
  assert.deepEqual([...pool], [...L.poolBySub()].map(([k, v]: [string, { id: string }[]]) => [k, v.map(q => q.id)]));
  const ids = (c: { total: number; done: number; left: { id: string }[] }) => ({ ...c, left: c.left.map(q => q.id) });
  for (const t of ['database', 'oop', 'computer-networks', 'nothing']) {
    for (const s of ['', ...subsOf(t)]) {
      assert.deepEqual(coverage(t, s, seen, pool), ids(L.coverage(t, s)));
      assert.equal(coverNote(coverage(t, s, seen, pool)), L.coverNote(L.coverage(t, s)));
      if (s) assert.equal(subDone(t, s, seen, pool), L.subDone(t, s, L.answeredByTopic(), L.poolBySub()));
    }
    assert.equal(topicDone(t, vis, seen, pool), L.topicDone(t));
  }
  assert.equal(subDone('database', db[0], seen, pool), half.length === 1);
  assert.equal(subDone('database', db[1], seen, pool), true);
  assert.equal(subDone('database', db[2], seen, pool), false);
  assert.equal(topicDone('oop', vis, seen, pool), true);
  assert.equal(coverage('computer-networks', '', seen, pool).done, 0);
  for (const title of ['Database — x', 'Database — x (বাকি প্রশ্ন)']) assert.equal(leftTitle(title), L.leftTitle(title));
});

test('examList and topic counts match app.js', () => {
  const STATE = { settings: {}, results: [], practice: [] };
  const L = old(STATE);
  const vis = visibleBank(BANK, withDefaults({}));
  assert.deepEqual(examList(vis).map(([n, qs]) => [n, qs.length]), L.examList().map(([n, qs]: [string, unknown[]]) => [n, qs.length]));
  assert.deepEqual(topicCounts(vis), L.topics());
});

test('custom, practice-as-exam and quiz builders', () => {
  const pool = examPool(BANK);
  const hist = progress([], []);
  const c = customExam(['database', 'oop'], 10, pool, hist, rng('c'));
  assert.equal(c.id, 'custom');
  assert.equal(c.title, 'Custom: Database, OOP');
  assert.equal(c.questions.length, 10);
  assert.ok(c.questions.every(q => q.topic === 'database' || q.topic === 'oop'));
  const p = practiceAsExam('Database — সব প্রশ্ন', BANK.filter(q => q.topic === 'database'), { topic: 'database', sub: '' }, rng('p'));
  assert.ok(p.questions.every(q => q.answer !== null && q.options.length > 1));
  assert.deepEqual(p.scope, { topic: 'database', sub: '' });
  const base = quizBase(pool, 'previous', 'all', hist, []);
  assert.ok(base.every(q => q.source === 'previous'));
  const tree = quizTree(base);
  assert.ok(tree.every((x, i) => i === 0 || tree[i - 1][2] >= x[2]));
  const sel = new Set(tree[0][1].map(([s]) => tree[0][0] + '|' + s));
  const quiz = quizExam(base, sel, 'all', 5, 0.5, withDefaults({}), hist, rng('q'));
  assert.ok(quiz);
  assert.deepEqual(quiz!.marks, { correct: 1, wrong: -0.5 });
  assert.equal(quiz!.questions.length, 5);
  assert.equal(quizExam(base, new Set(), 'all', 5, 0, withDefaults({}), hist), null);
  assert.equal(quizBase(pool, 'all', 'fav', hist, [pool[0].id]).length, 1);
});
