/// <reference types="node" />
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { modeOfPath, readMode, writeMode } from './uiMode';
import {
  cancelExit, hnPath, mainRedirect, pathSeg, sgPath, V3_LINKS, vvPath, V3_WEXAM, v3McqCare, v3McqJob, v3McqRead, v3McqSub, v3Redirect, v3WCare, v3WJob, v3WRead,
} from './v3paths';
import { wScopeId } from './wcover';

const mem = () => {
  const m = new Map<string, string>();
  return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v), removeItem: (k: string) => void m.delete(k), m };
};

test('mode: /v3 paths set it, it is kept per tab and cleared; the old v2 key is dropped', () => {
  assert.equal(modeOfPath('/v3'), 'v3');
  assert.equal(modeOfPath('/v3/mcq/care'), 'v3');
  assert.equal(modeOfPath('/v30'), null);
  assert.equal(modeOfPath('/v2'), null);
  const s = mem();
  s.setItem('livemcq-v2', '1');
  assert.equal(readMode(s), null);
  writeMode('v3', s);
  assert.equal(readMode(s), 'v3');
  assert.equal(s.m.has('livemcq-v2'), false);
  writeMode(null, s);
  assert.equal(readMode(s), null);
  assert.equal(readMode(null), null);
});

test('study material paths encode their ids', () => {
  assert.equal(hnPath('topic', 'abc'), '/hn/topic/abc');
  assert.equal(sgPath('a b'), '/sg/a%20b');
  assert.equal(vvPath('x/y'), '/vv/x%2Fy');
});

test('v3 paths encode odd names; the empty MCQ subtopic is "all", the empty written one "-"', () => {
  assert.equal(v3McqCare(), '/v3/mcq/care');
  assert.equal(v3McqCare('database'), '/v3/mcq/care/database');
  assert.equal(v3McqCare('database', 'SQL & joins/1'), '/v3/mcq/care/database/SQL%20%26%20joins%2F1');
  assert.equal(v3McqCare('database', ''), '/v3/mcq/care/database/all');
  assert.equal(v3McqSub('all'), '');
  assert.equal(v3McqRead('oop', 'Class'), '/v3/mcq/read/oop/Class');
  assert.equal(v3McqJob('BB AD 2024 (IT)'), '/v3/mcq/job/BB%20AD%202024%20%28IT%29');
  assert.equal(v3WCare('database', ''), '/v3/written/care/database/-');
  assert.equal(v3WCare('database', null), '/v3/written/care/database');
  assert.equal(v3WRead('database', 'Keys in DBMS'), '/v3/written/read/database/Keys%20in%20DBMS');
  assert.equal(v3WJob('x/y'), '/v3/written/job/x%2Fy');
});

test('path segments encode ( ) ! \' * too, so Expo Router never reads a name as a route group', () => {
  assert.equal(pathSeg("a(b)!'*[c]"), 'a%28b%29%21%27%2A%5Bc%5D');
  assert.equal(v3McqCare('dld', 'Sequential Circuits (Flip-Flops)'), '/v3/mcq/care/dld/Sequential%20Circuits%20%28Flip-Flops%29');
  assert.equal(v3WRead('gk', 'Power Sector & Energy (Bangladesh)'), '/v3/written/read/gk/Power%20Sector%20%26%20Energy%20%28Bangladesh%29');
  assert.equal(v3WCare('gk', ''), '/v3/written/care/gk/-');
  for (const name of ['Security Principles (CIA Triad)', 'Database Connectivity (JDBC/ODBC)', "x!'*()[]%-"]) {
    const s = pathSeg(name);
    assert.doesNotMatch(s, /[()!'*[\]/]/);
    assert.equal(decodeURIComponent(s), name);
  }
});

test('classic hubs go to their v3 page, /v3 and removed features go home, shared screens and study material stay', () => {
  const cases: [string, string | null][] = [
    ['/', null], ['/v3', '/'], ['/subjects', '/v3/mcq/care'], ['/topic/database', '/v3/mcq/care/database'],
    ['/topic/database/SQL', '/v3/mcq/care/database/SQL'], ['/topic/database/all', '/v3/mcq/care/database/all'],
    ['/topic/oop/a/b', '/v3/mcq/care/oop/a%2Fb'], ['/jobs', '/v3/mcq/jobs'], ['/job/BB 2024', '/v3/mcq/job/BB%202024'],
    ['/written', '/v3/written'], ['/wsubjects', '/v3/written'], ['/w/database', '/v3/written/care/database'],
    ['/w/database/*', '/v3/written/care/database'], ['/w/database/Keys', '/v3/written/care/database/Keys'],
    ['/wread/database', '/v3/written/read/database'], ['/wread/database/Keys/2', '/v3/written/read/database/Keys'],
    ['/wrunning', V3_WEXAM], ['/wgrade', V3_WEXAM],
    ['/profile', null], ['/routine', '/'], ['/favorites/mcq', '/'], ['/preset/daily', '/'], ['/wweak', '/'],
    ['/exam', null], ['/result/a.json', null], ['/wresult/w.json', null], ['/results', null], ['/search', null], ['/course/3', null],
    ['/admin', null], ['/v3/mcq', null], ['/wrongish', null],
    ['/study', null], ['/handnotes', null], ['/hn/topic/4615d0605248', null], ['/hn/x/1', null], ['/suggestions', null], ['/sg/f396b7791feb', null],
    ['/viva', null], ['/vv/00ab4140210a', null], ['/info', '/'],
  ];
  for (const [from, to] of cases) assert.equal(v3Redirect(from), to, from);
});

test('cancel goes back to the v3 page the exam came from', () => {
  assert.equal(cancelExit('mcq', 'v3', { topic: 'database', sub: 'SQL' }), '/v3/mcq/care/database/SQL');
  assert.equal(cancelExit('mcq', 'v3', { topic: 'database', sub: '' }), '/v3/mcq/care/database/all');
  assert.equal(cancelExit('mcq', 'v3', null), '/');
  assert.equal(cancelExit('written', 'v3', null, wScopeId({ topic: 'database', sub: 'Keys' })), '/v3/written/care/database/Keys');
  assert.equal(cancelExit('written', 'v3', null, wScopeId({ topic: 'database', sub: null })), '/v3/written/care/database');
  assert.equal(cancelExit('written', 'v3', null, 'w-daily'), '/');
  assert.equal(cancelExit('mcq', null), '/');
  assert.equal(cancelExit('written', null), '/written');
});

test('the v3 bar lists only what v3 keeps', () => {
  assert.deepEqual(V3_LINKS(false, false).map(l => l[1]), ['Home', 'MCQ', 'Written', 'Study', 'Search', 'Exam History']);
  assert.deepEqual(V3_LINKS(false, false, true).map(l => l[1]), ['Home', 'MCQ', 'Written', 'Study', 'Search', 'Exam History', 'Profile']);
  assert.deepEqual(V3_LINKS(true, true).map(l => l[1]), ['Home', 'MCQ', 'Written', 'Study', 'Course', 'Search', 'Exam History', 'Admin']);
  assert.equal(V3_LINKS(false, false)[3][0], '/study');
});

test('cut-over: a decoded path outside /v4 lands on its /v4 page, names stay whole and the query is kept', () => {
  assert.equal(mainRedirect('/'), '/v4');
  assert.equal(mainRedirect('/', '?sort=old'), '/v4?sort=old');
  assert.equal(mainRedirect('/jobs', '?sort=old'), '/v4/mcq/jobs?sort=old');
  assert.equal(mainRedirect('/v3/mcq/jobs', '?sort=added'), '/v4/mcq/jobs?sort=added');
  assert.equal(mainRedirect('/study'), '/v4/library');
  assert.equal(mainRedirect('/topic/database/PL/SQL & Triggers'), '/v4/mcq/care/database/' + pathSeg('PL/SQL & Triggers'));
  assert.equal(mainRedirect('/v3/mcq/care/database/100% done'), '/v4/mcq/care/database/100%25%20done');
  assert.equal(mainRedirect('/v3/mcq/job/Q? #1'), '/v4/mcq/job/Q%3F%20%231');
  assert.equal(mainRedirect('/v3/written/care/dld/Sequential Circuits (Latches)'), '/v4/written/care/dld/Sequential%20Circuits%20%28Latches%29');
  assert.equal(mainRedirect('/hn/topic/4615d0605248'), '/v4/hn/topic/4615d0605248');
  assert.equal(mainRedirect('/routine', ''), '/v4');
});
