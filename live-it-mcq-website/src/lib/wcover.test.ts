/// <reference types="node" />
import assert from 'node:assert/strict';
import { test } from 'node:test';
import type { WrittenGrade } from '../state/types';
import {
  rollUp, tallyBy, tickOf, wDone, wStarted, wLastOpen, wOkSet, wLeftNote, wNextLabel, wNextPick, wProgress, writtenCoverage, wScopeId, wScopeOf, wScopeTitle, wSubCovers,
  wSubFromParam, wSubName, wSubParam, wTopicTally,
} from './wcover';
import { isShown } from '../data/select';
import { tallyDone } from './tree';
import { writtenProgress, type WHistory } from './written';

const q = (id: string, topic: string, sub: string, asked = 1) => ({ id, topic, sub, q: id, asked });
const LIST = [
  q('a1', 'database', 'SQL', 3), q('a2', 'database', 'SQL', 2), q('a3', 'database', 'SQL'), q('a4', 'database', 'SQL'),
  q('b1', 'database', 'Normalization'), q('b2', 'database', 'Normalization'),
  q('c1', 'database', ''), q('x1', 'dld', 'Gates'),
];
const ev = (id: string, grade: WrittenGrade['grade'], day: number): WrittenGrade => ({ id, grade, at: new Date(Date.UTC(2026, 11, day)).toISOString() });

test('coverage: done = latest grade Got it, weak = latest Partly/Didn\'t know, unread = never graded; unread come first', () => {
  const prog = writtenProgress([ev('a1', 'ok', 1), ev('a2', 'ok', 1), ev('a2', 'part', 2), ev('a3', 'no', 1), ev('a3', 'ok', 3), ev('x1', 'ok', 1)]);
  const c = writtenCoverage({ topic: 'database', sub: 'SQL' }, LIST, prog);
  assert.deepEqual(c, { total: 4, done: 2, weak: ['a2'], unread: ['a4'], left: ['a4', 'a2'] });
  assert.equal(wDone(c), false);
  assert.equal(wProgress(c), 0.5);
  assert.equal(wLeftNote(c), '1 weak · 1 not read yet');
  const all = writtenCoverage({ topic: 'database', sub: null }, LIST, prog);
  assert.equal(all.total, 7);
  assert.deepEqual(all.left, ['a4', 'b1', 'b2', 'c1', 'a2']);
  assert.equal(writtenCoverage({ topic: 'database', sub: '' }, LIST, prog).total, 1);
});

test('a scope with nothing graded has no progress badge; a fully got-right scope is done', () => {
  const none = writtenCoverage({ topic: 'database', sub: 'Normalization' }, LIST, new Map());
  assert.equal(wProgress(none), null);
  assert.equal(wDone(none), false);
  const prog = writtenProgress([ev('b1', 'ok', 1), ev('b2', 'part', 1), ev('b2', 'ok', 2)]);
  const full = writtenCoverage({ topic: 'database', sub: 'Normalization' }, LIST, prog);
  assert.equal(wDone(full), true);
  assert.equal(wProgress(full), null);
  assert.equal(wDone(writtenCoverage({ topic: 'none', sub: null }, LIST, prog)), false);
});

test('next exam: the first n left, unread before weak, with its label', () => {
  const prog = writtenProgress([ev('a1', 'no', 1), ev('a2', 'part', 1)]);
  const c = writtenCoverage({ topic: 'database', sub: 'SQL' }, LIST, prog);
  const p = wNextPick(c, 3);
  assert.deepEqual(p, { ids: ['a3', 'a4', 'a1'], unread: 2, weak: 1 });
  assert.equal(wNextLabel(p), 'Next exam: 1 weak + 2 unread');
  assert.equal(wNextLabel(wNextPick(c, 1)), 'Next exam: 1 unread');
  assert.deepEqual(wNextPick(c, 0).ids, ['a3']);
});

test('scope id round trip, including odd subtopic names; other exam ids have no scope', () => {
  for (const s of [{ topic: 'database', sub: 'SQL' }, { topic: 'database', sub: null }, { topic: 'database', sub: '' },
    { topic: 'oop', sub: 'Class: object / 100% ok?' }]) {
    assert.deepEqual(wScopeOf(wScopeId(s)), s);
  }
  for (const id of ['w-daily', 'w-custom', 'ws:', 'ws:database', 'ws:a:b:c', 'ws:%E0%A4:x', '', null, undefined]) assert.equal(wScopeOf(id), null, String(id));
  assert.equal(wScopeTitle({ topic: 'zzz', sub: null }), 'Written: Zzz › All questions');
  assert.equal(wSubName(''), 'Others');
});

test('subtopic route params: empty subtopic has its own segment', () => {
  assert.equal(wSubParam(''), '-');
  assert.equal(wSubFromParam(wSubParam('')), '');
  assert.equal(wSubParam('A/B'), 'A%2FB');
  assert.equal(wSubFromParam('SQL'), 'SQL');
});

test('subtopic covers are biggest first; subject tally counts got right and weak from ids alone', () => {
  const prog = writtenProgress([ev('a1', 'ok', 1), ev('b1', 'no', 1), ev('x1', 'ok', 1), ev('gone', 'ok', 1)]);
  assert.deepEqual(wSubCovers('database', LIST, prog).map(r => [r.sub, r.cover.total, r.cover.done]), [['SQL', 4, 1], ['Normalization', 2, 0], ['', 1, 0]]);
  const topicOf = new Map(LIST.map(x => [x.id, x.topic]));
  assert.deepEqual([...wTopicTally(topicOf, prog)], [['database', { done: 1, weak: 1 }], ['dld', { done: 1, weak: 0 }]]);
});

test('last open scopes: newest first, each scope once, non-scope exams skipped', () => {
  const r = (exam_id: string, d: number) => ({ exam_id, submitted_at: new Date(Date.UTC(2026, 11, d)).toISOString() });
  const a = wScopeId({ topic: 'database', sub: 'SQL' }), b = wScopeId({ topic: 'dld', sub: null });
  assert.deepEqual(wLastOpen([r(a, 1), r('w-daily', 9), r(b, 3), r(a, 5)]), [{ topic: 'database', sub: 'SQL' }, { topic: 'dld', sub: null }]);
});

test('tree ticks: a leaf is done when all its questions are, a parent when every child with questions is', () => {
  const bySub = (done: string[]) => tallyBy(LIST.filter(x => x.topic === 'database').map(x => [x.id, x.sub] as const), new Set(done));
  assert.deepEqual([...bySub(['a1', 'b1', 'b2', 'zz'])], [['SQL', { done: 1, total: 4 }], ['Normalization', { done: 2, total: 2 }], ['', { done: 0, total: 1 }]]);
  assert.deepEqual(tickOf({ done: 2, total: 2 }), { done: true, progress: null });
  assert.deepEqual(tickOf({ done: 1, total: 4 }), { done: false, progress: 0.25 });
  assert.deepEqual(tickOf({ done: 0, total: 4 }), { done: false, progress: null });
  assert.deepEqual(tickOf({ done: 0, total: 4 }, true), { done: false, progress: 0 });
  assert.deepEqual(tickOf({ done: 0, total: 0 }), { done: false, progress: null });

  const part = rollUp(bySub(['a1', 'b1', 'b2']).values());
  assert.deepEqual(part, { done: false, progress: 3 / 7, complete: 1, of: 3 });
  const subject = LIST.filter(x => x.topic === 'database').map(x => x.id);
  const full = rollUp(bySub(subject).values());
  assert.deepEqual(full, { done: true, progress: null, complete: 3, of: 3 });

  const topicOf = new Map(LIST.map(x => [x.id, x.topic]));
  const top = (done: string[]) => rollUp(tallyBy(topicOf, new Set(done)).values());
  assert.equal(top(subject).done, false, 'one subject done, another not: the section is not');
  assert.deepEqual(top(subject), { done: false, progress: 7 / 8, complete: 1, of: 2 });
  assert.equal(top([...subject, 'x1']).done, true);
  assert.deepEqual(rollUp([{ done: 0, total: 0 }, { done: 3, total: 3 }]), { done: true, progress: null, complete: 1, of: 1 }, 'a child without questions is skipped');
  assert.deepEqual(rollUp([]), { done: false, progress: null, complete: 0, of: 0 }, 'a parent without questions is never done');
  assert.deepEqual(rollUp([{ done: 0, total: 0 }]).done, false);
  assert.equal(rollUp([{ done: 0, total: 5 }], true).progress, 0, 'touched shows 0%');
});

test('a % badge never reads 0% once a question is done: 1 of 570 is at least 1%, touched with none done stays 0', () => {
  const statusPct = (p: number | null) => Math.round((p ?? 0) * 100); /* the badge's rounding (v4 kit StatusBadge) */
  assert.equal(statusPct(tickOf({ done: 1, total: 570 }).progress), 1);
  assert.equal(statusPct(rollUp([{ done: 1, total: 300 }, { done: 0, total: 270 }]).progress), 1);
  const prog = writtenProgress([ev('x1', 'ok', 1)]);
  const big = Array.from({ length: 400 }, (_, i) => q('y' + i, 'dld', 'Gates'));
  assert.equal(statusPct(wProgress(writtenCoverage({ topic: 'dld', sub: 'Gates' }, [...LIST, ...big], prog))), 1);
  assert.equal(tickOf({ done: 0, total: 570 }, true).progress, 0);
  assert.equal(tickOf({ done: 2, total: 4 }).progress, 0.5);
});

test('a scope is started once anything is graded: a "Partly" or "Didn\'t know" alone starts it too', () => {
  const sql = (prog: Map<string, WHistory>) => writtenCoverage({ topic: 'database', sub: 'SQL' }, LIST, prog);
  const weakOnly = sql(writtenProgress([ev('a1', 'part', 1), ev('a2', 'no', 1)]));
  assert.equal(wStarted(weakOnly), true);
  assert.equal(wLeftNote(weakOnly), '2 weak · 2 not read yet');
  assert.equal(wStarted(sql(writtenProgress([ev('a1', 'ok', 1)]))), true);
  assert.equal(wStarted(sql(new Map())), false);
  assert.equal(wStarted(undefined), false);
});

test('Subject Care done set: latest grade Got it only', () => {
  const prog = writtenProgress([ev('a1', 'ok', 1), ev('a2', 'ok', 1), ev('a2', 'no', 2), ev('a3', 'part', 1), ev('a3', 'ok', 2)]);
  assert.deepEqual([...wOkSet(prog)].sort(), ['a1', 'a3']);
});

test('tree rule for every question source: a subject\'s count tick equals "every subtopic with shown questions ticked", the section equals "every subject ticked"', () => {
  type W = { id: string; topic: string; sub: string; source?: 'practice' };
  const L: W[] = [
    { id: 'p1', topic: 'db', sub: 'SQL' }, { id: 'p2', topic: 'db', sub: 'SQL' }, { id: 'r1', topic: 'db', sub: 'SQL', source: 'practice' },
    { id: 'r2', topic: 'db', sub: 'NoSQL', source: 'practice' }, { id: 'p3', topic: 'db', sub: '' },
    { id: 'p4', topic: 'os', sub: 'Paging' }, { id: 'r3', topic: 'os', sub: 'Paging', source: 'practice' },
    { id: 'r4', topic: 'cn', sub: 'Security', source: 'practice' },
  ];
  const src = (q: W) => (q.source === 'practice' ? 'practice' : 'previous');
  for (const qs of ['previous', 'practice', 'both'] as const) {
    const shown = L.filter(q => isShown(src(q), qs));
    const topics = [...new Set(L.map(q => q.topic))];
    for (let mask = 0; mask < 1 << L.length; mask++) {
      const memo = new Set(L.filter((_, i) => mask & (1 << i)).map(q => q.id));
      const bySubject = tallyBy(shown.map(q => [q.id, q.topic] as const), memo);
      const tree = topics.map(t => rollUp(tallyBy(shown.filter(q => q.topic === t).map(q => [q.id, q.sub] as const), memo).values()));
      topics.forEach((t, i) => {
        const counted = tickOf(bySubject.get(t) ?? { done: 0, total: 0 }).done;
        assert.equal(counted, tree[i].done, `${qs} ${t} mask ${mask}`);
      });
      const section = rollUp(bySubject.values());
      const parent = tree.filter(x => x.of > 0).map(x => x.done);
      assert.equal(section.done, parent.length > 0 && parent.every(Boolean), `${qs} section mask ${mask}`);
      assert.equal(section.done, [...bySubject.values()].length > 0 && [...bySubject.values()].every(tallyDone));
    }
    if (qs === 'previous') {
      assert.equal(tallyBy(shown.map(q => [q.id, q.topic] as const), new Set()).has('cn'), false, 'a subject with nothing shown is skipped');
      const noKids = rollUp(tallyBy(shown.filter(q => q.topic === 'cn').map(q => [q.id, q.sub] as const), new Set(L.map(q => q.id))).values());
      assert.equal(noKids.done, false, 'a parent with no child that has shown questions is not ticked');
    }
  }
});
