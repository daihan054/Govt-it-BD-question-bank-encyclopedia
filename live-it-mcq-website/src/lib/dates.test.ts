/// <reference types="node" />
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { addDays, days, fileStamp, fmtTime, r2, ymd } from './dates';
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
