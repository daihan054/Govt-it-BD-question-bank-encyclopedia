/// <reference types="node" />
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import type { DataIndex, IdIndex, Question, WrittenQuestion } from '../../data/types';
import { GENERAL, IT_TOPIC, tn } from '../../lib/bn';
import { addDays, days, ymd } from '../../lib/dates';
import { legacy } from '../../lib/legacyApp.testutil';
import { LESSONS } from './lessons';
import { generalItems, lessonUnits, mcqCounts, routine, writtenCounts, writtenTally, type QuestionSource } from './routine';

const DATA = fileURLToPath(new URL('../../../public/data/', import.meta.url));
const read = <T,>(p: string): T => JSON.parse(readFileSync(DATA + p, 'utf8')) as T;
const built = existsSync(DATA + 'index.json');

/* subtopics renamed in the bank since app.js was frozen: old name -> the name LESSONS uses (lessons.test.ts checks them) */
const RENAMED: Record<string, string> = {
  'Computer Network Security': 'Current Affairs: Dec 2026 Bangladesh Bank Cyberattack Alerts',
};
const renamed = (spec: unknown) => spec && Object.fromEntries(Object.entries(spec as Record<string, string[] | '*'>)
  .map(([t, ss]) => [t, ss === '*' ? ss : ss.map(s => RENAMED[s] ?? s)]));

test('LESSONS are the same as app.js apart from the video ids, which the site does not ship, and renamed subtopics', () => {
  const L = legacy<{ LESSONS: Record<string, unknown>[] }>(['LESSONS']);
  assert.deepEqual(LESSONS, L.LESSONS.map(({ id: _id, ...l }) => ({ ...l, ...(l.mcq ? { mcq: renamed(l.mcq) } : {}), ...(l.w ? { w: renamed(l.w) } : {}) })));
});

test('routine, lesson units and general items match app.js on the real bank', { skip: !built && 'run scripts/build_next_data.py first' }, () => {
  const index = read<DataIndex>('index.json'), ids = read<IdIndex>('ids.json');
  const byTopic = new Map<string, Question[]>();
  index.mcq.topics.forEach(t => byTopic.set(t.topic, read<Question[]>(`mcq/${t.topic}.json`)));
  const bank: Question[] = [];
  const pos = new Map<string, number>();
  index.mcq.order.forEach(([t, src]) => {
    const list = byTopic.get(t) as Question[];
    let i = pos.get(t) ?? 0;
    while (i < list.length && list[i].source === src) bank.push(list[i++]);
    pos.set(t, i);
  });
  assert.equal(bank.length, index.mcq.count);
  const wAll = new Map<string, WrittenQuestion>();
  index.written.topics.forEach(t => read<WrittenQuestion[]>(`written/${t.topic}.json`).forEach(q => wAll.set(q.id, q)));
  const WRITTEN = ids.written.map(([id]) => wAll.get(id) as WrittenQuestion);

  for (const src of ['both', 'previous', 'practice'] as QuestionSource[]) {
    const visible = bank.filter(q => src === 'both' || q.source === src);
    for (const [examDate, planStart] of [['2027-03-01', '2026-12-26'], ['2027-01-10', '2026-12-26'], ['2027-08-01', '2026-12-20'], ['2026-12-30', '2026-12-26']]) {
      const S = { examDate, planStart };
      const L = legacy<{ lessonUnits(): unknown[]; generalItems(): unknown[]; routine(): unknown }>(
        ['subCounts', 'subsOf', 'lessonUnits', 'generalItems', 'routine'],
        { SEP: '\u0000', LESSONS, GENERAL, IT_TOPIC, tn, WRITTEN, visibleBank: () => visible, settings: () => S, ymd, days, addDays },
      );
      const mc = mcqCounts(index, src), wc = writtenCounts(index);
      const units = lessonUnits(LESSONS, mc, wc), gen = generalItems(LESSONS, mc, wc);
      assert.deepEqual(JSON.parse(JSON.stringify(units)), JSON.parse(JSON.stringify(L.lessonUnits())), `units ${src}`);
      assert.deepEqual(gen, L.generalItems(), `general ${src}`);
      const old = L.routine() as (unknown[] & { packed: boolean; study: number }) | null;
      const plan = routine(examDate, planStart, units, gen);
      if (!old) { assert.equal(plan, null); continue; }
      assert.ok(plan);
      assert.equal(plan.packed, old.packed);
      assert.equal(plan.study, old.study);
      assert.deepEqual(JSON.parse(JSON.stringify(plan.days)), JSON.parse(JSON.stringify([...old])), `plan ${src} ${examDate}`);
    }
  }
});

test('no routine without a date after the start', () => {
  assert.equal(routine('', '', [], []), null);
  assert.equal(routine('2026-12-26', '2026-12-26', [], []), null);
});

test('written counts follow the written source: only the shown questions count, in index order, and a subtopic with none of the source gets no lesson chip', () => {
  const index = { written: { topics: [
    { topic: 'b', subs: [{ sub: 'x', n: 2 }, { sub: 'y', n: 1 }] },
    { topic: 'a', subs: [{ sub: 'z', n: 3 }] },
  ] } } as unknown as DataIndex;
  const SEP = '\u0000';
  assert.deepEqual([...writtenCounts(index)], [['b' + SEP + 'x', 2], ['b' + SEP + 'y', 1], ['a' + SEP + 'z', 3]]);
  const shown = writtenTally([{ topic: 'a', sub: 'z' }, { topic: 'b', sub: 'y' }, { topic: 'a', sub: 'z' }]);
  assert.deepEqual([...writtenCounts(index, shown)], [['b' + SEP + 'y', 1], ['a' + SEP + 'z', 2]]);
  assert.deepEqual([...writtenCounts(index, new Map())], []);
  const units = lessonUnits([{ v: 1, it: 'A', w: { b: ['x'] } }], new Map(), writtenCounts(index, shown));
  assert.ok(!units[0].wr.some(x => x.s === 'x'));
});
