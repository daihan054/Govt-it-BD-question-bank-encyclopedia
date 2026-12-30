/// <reference types="node" />
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { addDays, byExamDate, days, examDate, fileStamp, fmtTime, r2, ymd } from './dates';
import { legacy } from './legacyApp.testutil';

process.env.TZ = 'Asia/Dhaka';
const L = legacy(['ymd', 'days', 'addDays', 'fmtTime', 'r2']);

test('ymd uses the local day like app.js', () => {
  for (const iso of ['2026-12-26T17:59:59.000Z', '2026-12-26T18:00:00.000Z', '2026-01-01T00:00:00.000Z']) {
    assert.equal(ymd(new Date(iso)), L.ymd(new Date(iso)));
  }
  assert.equal(ymd(new Date('2026-12-26T18:30:00.000Z')), '2026-12-27');
});

test('days, addDays, fmtTime, r2 match app.js', () => {
  assert.equal(days('2026-12-01', '2027-01-15'), L.days('2026-12-01', '2027-01-15'));
  assert.equal(addDays('2026-12-30', 3), L.addDays('2026-12-30', 3));
  assert.equal(addDays('2026-12-30', -31), '2026-11-29');
  for (const s of [-5, 0, 59.6, 61, 3599, 3600, 7322.4]) assert.equal(fmtTime(s), L.fmtTime(s));
  for (const x of [1.005, 2.675, -0.125, 10 / 3]) assert.equal(r2(x), L.r2(x));
});

test('fileStamp is the old Store.save stamp', () => {
  assert.equal(fileStamp(new Date('2026-12-26T09:21:35.786Z')), '20261226092135786');
});

test('examDate reads every date form of the exam names in jobs.json', () => {
  const cases: [string, string][] = [
    ['Assistant Maintenance Engineer 28-11-2026', '2026-11-28'],
    ['Combined Bank Assistant Programmer 31.10.2026', '2026-10-31'],
    ['NPCBL Assistant Engineer 07/01/2022', '2022-01-07'],
    ['BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026', '2026-10-29'],
    ['X 04-12-26', '2026-12-04'],
    ['Officer (IT) 31 Jul 2026', '2026-07-31'],
    ['Officer (IT) 1st August, 2026', '2026-08-01'],
    ['Officer (IT) July 31, 2026', '2026-07-31'],
    ['Officer (IT) Sept 2026', '2026-09-00'],
    ['Senior Officer (IT) 2025 (2022 based)', '2025-00-00'],
    ['Janata Bank Ltd. AEO (IT) 2015', '2015-00-00'],
    ['Sonali & Janata Bank Officer (IT/ICT) 2019', '2019-00-00'],
    ['Bangladesh Bank Senior Officer (IT), Grade-9 (Job ID-25104) 2024', '2024-00-00'],
    ['17th NTRCA Lecturer (ICT) (CSE): 2023', '2023-00-00'],
    ['Combined Bank Officer (IT) 2026 (Preliminary)', '2026-00-00'],
    ['Officer (IT) (2026)', '2026-00-00'],
    ['49th Special BCS (Computer Science)', ''],
    ['49th BCS', ''],
  ];
  for (const [name, key] of cases) assert.equal(examDate(name), key, name);
});

test('byExamDate: newest or oldest first, a dated name before an undated one either way, ties by name', () => {
  const names = ['49th BCS', 'Officer (IT) 2026', 'B 25.07.2026', 'Officer (IT) 31 Jul 2026', 'A 25.07.2026', 'Old 2007', '41th BCS 2021'];
  assert.deepEqual([...names].sort(byExamDate(true)),
    ['Officer (IT) 31 Jul 2026', 'A 25.07.2026', 'B 25.07.2026', 'Officer (IT) 2026', '41th BCS 2021', 'Old 2007', '49th BCS']);
  assert.deepEqual([...names].sort(byExamDate(false)),
    ['Old 2007', '41th BCS 2021', 'Officer (IT) 2026', 'A 25.07.2026', 'B 25.07.2026', 'Officer (IT) 31 Jul 2026', '49th BCS']);
});

test('ymd of an invalid date is empty, not a thrown "Invalid time value"', () => {
  assert.equal(ymd(new Date('zzz')), '');
  assert.equal(ymd(new Date(NaN)), '');
});
