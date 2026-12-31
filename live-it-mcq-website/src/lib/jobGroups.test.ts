/// <reference types="node" />
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { filterJobs, jobCat, jobLines, jobYear, NO_YEAR, type JobCat } from './jobGroups';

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

const rows = ['PGCB 01.01.2026', 'Sonali Bank 05.05.2026', 'Janata Bank 2025', 'DESCO 2024', 'Rupali Bank 2024', '49th BCS'].map(name => ({ name }));

test('filterJobs: a count tells what a click gives', () => {
  const none = filterJobs(rows, '', '');
  assert.equal(none.list.length, 6);
  assert.deepEqual(none.facets.years.map(y => [y.value, y.n]), [['2026', 2], ['2025', 1], ['2024', 2], [NO_YEAR, 1]]);
  for (const c of none.facets.cats) assert.equal(filterJobs(rows, c.value, '').list.length, c.n);
  const bank = filterJobs(rows, 'bank', '');
  assert.deepEqual(bank.list.map(r => r.name), ['Sonali Bank 05.05.2026', 'Janata Bank 2025', 'Rupali Bank 2024']);
  assert.equal(bank.total.years, 3);
  assert.equal(bank.total.cats, 6);
  for (const y of bank.facets.years) assert.equal(filterJobs(rows, 'bank', y.value).list.length, y.n);
});

test('filterJobs keeps the chosen values as options when nothing matches', () => {
  const v = filterJobs(rows, 'gas', '2019');
  assert.equal(v.list.length, 0);
  assert.ok(v.facets.cats.some(c => c.value === 'gas' && c.n === 0));
  assert.ok(v.facets.years.some(y => y.value === '2019' && y.n === 0));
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
