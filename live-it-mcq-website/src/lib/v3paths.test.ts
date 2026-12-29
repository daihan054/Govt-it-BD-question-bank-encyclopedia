/// <reference types="node" />
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { modeOfPath, readMode, writeMode } from './uiMode';
import {
  cancelExit, V3_LINKS, V3_WEXAM, v3McqCare, v3McqJob, v3McqRead, v3McqSub, v3Redirect, v3WCare, v3WJob, v3WRead,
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

test('v3 paths encode odd names; the empty MCQ subtopic is "all", the empty written one "-"', () => {
  assert.equal(v3McqCare(), '/v3/mcq/care');
  assert.equal(v3McqCare('database'), '/v3/mcq/care/database');
  assert.equal(v3McqCare('database', 'SQL & joins/1'), '/v3/mcq/care/database/SQL%20%26%20joins%2F1');
  assert.equal(v3McqCare('database', ''), '/v3/mcq/care/database/all');
  assert.equal(v3McqSub('all'), '');
  assert.equal(v3McqRead('oop', 'Class'), '/v3/mcq/read/oop/Class');
  assert.equal(v3McqJob('BB AD 2024 (IT)'), '/v3/mcq/job/BB%20AD%202024%20(IT)');
  assert.equal(v3WCare('database', ''), '/v3/written/care/database/-');
  assert.equal(v3WCare('database', null), '/v3/written/care/database');
  assert.equal(v3WRead('database', 'Keys in DBMS'), '/v3/written/read/database/Keys%20in%20DBMS');
  assert.equal(v3WJob('x/y'), '/v3/written/job/x%2Fy');
});

test('in v3, classic hubs go to their v3 page, removed features go home, shared screens stay', () => {
  const cases: [string, string | null][] = [
    ['/', '/v3'], ['/subjects', '/v3/mcq/care'], ['/topic/database', '/v3/mcq/care/database'],
    ['/topic/database/SQL', '/v3/mcq/care/database/SQL'], ['/topic/database/all', '/v3/mcq/care/database/all'],
    ['/topic/oop/a/b', '/v3/mcq/care/oop/a%2Fb'], ['/jobs', '/v3/mcq/jobs'], ['/job/BB 2024', '/v3/mcq/job/BB%202024'],
    ['/written', '/v3/written'], ['/wsubjects', '/v3/written'], ['/w/database', '/v3/written/care/database'],
    ['/w/database/*', '/v3/written/care/database'], ['/w/database/Keys', '/v3/written/care/database/Keys'],
    ['/wread/database', '/v3/written/read/database'], ['/wread/database/Keys/2', '/v3/written/read/database/Keys'],
    ['/wrunning', V3_WEXAM], ['/wgrade', V3_WEXAM],
    ['/profile', null], ['/routine', '/v3'], ['/hn/x/1', '/v3'], ['/favorites/mcq', '/v3'], ['/preset/daily', '/v3'], ['/wweak', '/v3'],
    ['/exam', null], ['/result/a.json', null], ['/wresult/w.json', null], ['/results', null], ['/search', null], ['/course/3', null],
    ['/admin', null], ['/v3/mcq', null], ['/wrongish', null],
  ];
  for (const [from, to] of cases) assert.equal(v3Redirect(from), to, from);
});

test('cancel goes back to the v3 page the exam came from', () => {
  assert.equal(cancelExit('mcq', 'v3', { topic: 'database', sub: 'SQL' }), '/v3/mcq/care/database/SQL');
  assert.equal(cancelExit('mcq', 'v3', { topic: 'database', sub: '' }), '/v3/mcq/care/database/all');
  assert.equal(cancelExit('mcq', 'v3', null), '/v3');
  assert.equal(cancelExit('written', 'v3', null, wScopeId({ topic: 'database', sub: 'Keys' })), '/v3/written/care/database/Keys');
  assert.equal(cancelExit('written', 'v3', null, wScopeId({ topic: 'database', sub: null })), '/v3/written/care/database');
  assert.equal(cancelExit('written', 'v3', null, 'w-daily'), '/v3');
  assert.equal(cancelExit('mcq', null), '/');
  assert.equal(cancelExit('written', null), '/written');
});

test('the v3 bar lists only what v3 keeps', () => {
  assert.deepEqual(V3_LINKS(false, false).map(l => l[1]), ['Home', 'MCQ', 'Written', 'Search', 'Exam History']);
  assert.deepEqual(V3_LINKS(false, false, true).map(l => l[1]), ['Home', 'MCQ', 'Written', 'Search', 'Exam History', 'Profile']);
  assert.deepEqual(V3_LINKS(true, true).map(l => l[1]), ['Home', 'MCQ', 'Written', 'Course', 'Search', 'Exam History', 'Admin']);
});
