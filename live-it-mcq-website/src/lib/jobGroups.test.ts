/// <reference types="node" />
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { filterJobs, jobCat, jobLines, jobYear, NO_TAKER, NO_YEAR, OWN_EXAM, type JobCat, type JobPick } from './jobGroups';

test('jobCat puts each kind of employer in its category', () => {
  const cases: [string, JobCat][] = [
    ['Combined Bank Officer (IT) 27.07.2026', 'bank'],
    ['Officer (IT) 31 Jul 2026', 'bank'],
    ['Senior Officer (IT) (Job ID: 10225) 22.05.2026', 'bank'],
    ['ICB Securities Trading Company Limited Assistant Programmer 27.06.2026', 'bank'],
    ['RAKUB Programmer (PO) 12.10.2021', 'bank'],
    ['BPSC (Ministry of Power, Energy & Mineral Resources) Assistant Maintenance Engineer 30.05.2025', 'bpsc'],
    ['49th Special BCS (Computer Science)', 'bpsc'],
    ['Ministry of Finance Programmer 2013', 'bpsc'],
    ['PGCB Assistant Engineer (CSE) 05.04.2024', 'power'],
    ['PGCL Sub Assistant Engineer (CSE) 2021', 'gas'],
    ['North-West Power Generation Company Limited Assistant Manager (ICT) 24.02.2024', 'power'],
    ['Nuclear Powerplant Company Bangladesh Limited (NPCBL) Junior Executive Trainee 2022', 'power'],
    ['BR-Powergen Assistant Engineer 29.03.2024', 'power'],
    ['BGDCL (Bakhrabad Gas) Assistant Engineer (CSE) 19.11.2021', 'gas'],
    ['Jamuna Oil Company Ltd. Junior Officer (MIS & IT) 23.05.2024', 'gas'],
    ['BTCL Junior Assistant Manager (JAM) 2022', 'telecom'],
    ['BCC-4TDC Assistant Programmer 2019', 'telecom'],
    ['BSCCPL Assistant Maintenance Engineer 21-08-2026 (BUET)', 'telecom'],
    ['17th NTRCA Lecturer (ICT) (CSE): 2023', 'ntrca'],
    ['BCIC Assistant Programmer 2022', 'other'],
    ['Assistant Maintenance Engineer 28-11-2026', 'other'],
  ];
  for (const [name, cat] of cases) assert.equal(jobCat(name), cat, name);
});

test('jobYear is the exam year, or "none"', () => {
  assert.equal(jobYear('CAAB Assistant programmer 04-12-26'), '2026');
  assert.equal(jobYear('Senior Officer (IT) 2025 (2022 based)'), '2025');
  assert.equal(jobYear('46th BCS Computer Science (971)'), NO_YEAR);
});

const rows = [
  { name: 'PGCB 01.01.2026', et: 'BUET' }, { name: 'Sonali Bank 05.05.2026', et: 'BIBM' }, { name: 'Janata Bank 2025', et: 'BUET' },
  { name: 'DESCO 2024', et: 'self' }, { name: 'Rupali Bank 2024' }, { name: '49th BCS', et: 'BPSC' },
];
const ALL: JobPick = { cat: '', year: '', taker: '' };

test('filterJobs: a count tells what a click gives, whatever else is chosen', () => {
  const none = filterJobs(rows, ALL);
  assert.equal(none.list.length, 6);
  assert.deepEqual(none.all, { cat: 6, year: 6, taker: 6 });
  assert.deepEqual(none.years.map(y => [y.value, y.n]), [['2026', 2], ['2025', 1], ['2024', 2], [NO_YEAR, 1]]);
  assert.deepEqual(none.takers.map(t => [t.value, t.n]), [['BUET', 2], ['BIBM', 1], ['BPSC', 1], [OWN_EXAM, 1], [NO_TAKER, 1]]);
  for (const base of [ALL, { ...ALL, cat: 'bank' as const }, { ...ALL, year: '2026' }, { ...ALL, taker: 'BUET' }, { cat: 'bank' as const, year: '2025', taker: 'BUET' }]) {
    const v = filterJobs(rows, base);
    for (const c of v.cats) assert.equal(filterJobs(rows, { ...base, cat: c.value }).list.length, c.n);
    for (const y of v.years) assert.equal(filterJobs(rows, { ...base, year: y.value }).list.length, y.n);
    for (const t of v.takers) assert.equal(filterJobs(rows, { ...base, taker: t.value }).list.length, t.n);
    assert.equal(filterJobs(rows, { ...base, cat: '' }).list.length, v.all.cat);
    assert.equal(filterJobs(rows, { ...base, year: '' }).list.length, v.all.year);
    assert.equal(filterJobs(rows, { ...base, taker: '' }).list.length, v.all.taker);
  }
  assert.deepEqual(filterJobs(rows, { ...ALL, cat: 'bank', taker: 'BUET' }).list.map(r => r.name), ['Janata Bank 2025']);
});

test('filterJobs keeps the chosen values as options when nothing matches', () => {
  const v = filterJobs(rows, { cat: 'gas', year: '2019', taker: 'BIBM' });
  assert.equal(v.list.length, 0);
  assert.ok(v.cats.some(c => c.value === 'gas' && c.n === 0));
  assert.ok(v.years.some(y => y.value === '2019' && y.n === 0));
  assert.ok(v.takers.some(t => t.value === 'BIBM' && t.n === 0));
});

test('jobLines starts the pairs again under each year heading', () => {
  const lines = jobLines(rows, 2, true);
  assert.deepEqual(lines.map(l => ('head' in l ? `# ${l.head} ${l.n}` : l.jobs.map(j => j.name).join(' + '))), [
    '# 2026 2', 'PGCB 01.01.2026 + Sonali Bank 05.05.2026', '# 2025 1', 'Janata Bank 2025', '# 2024 2', 'DESCO 2024 + Rupali Bank 2024', '# none 1', '49th BCS',
  ]);
  assert.equal(new Set(lines.map(l => l.key)).size, lines.length);
  const flat = jobLines(rows, 2, false);
  assert.equal(flat.length, 3);
  assert.ok(flat.every(l => !('head' in l)));
  assert.deepEqual(jobLines([], 2, true), []);
});
