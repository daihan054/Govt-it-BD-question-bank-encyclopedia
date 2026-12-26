/// <reference types="node" />
import assert from 'node:assert/strict';
import { test } from 'node:test';
import type { Course } from '../state/types';
import { classPct, courseDone, courseLessons, coursePct, courseSections, cstat, ENDED_CHANGE, resumeLesson, videoResumeAt, watchChange, youtubeStart } from './course';
import { legacy } from './legacyApp.testutil';

const course: Course = {
  1: { done: true, at: '2026-12-01T00:00:00.000Z' },
  3: { t: 120, d: 3600, at: '2026-12-03T00:00:00.000Z' },
  5: { t: 30, d: 600, at: '2026-12-05T00:00:00.000Z' },
  9: { done: true, t: 0, d: 100 },
};
const L = legacy<{ LESSONS: { v?: number; video?: string; it: string }[]; COURSE(): unknown[]; cstat(v: number): object; courseDone(): number; courseSections(): unknown }>(
  ['LESSONS', 'COURSE', 'cstat', 'courseDone', 'courseSections'],
  { STATE: { course } },
);
const LESSONS = L.LESSONS;

test('course list, done count and sections match app.js', () => {
  assert.deepEqual(courseLessons(LESSONS), L.COURSE());
  assert.equal(courseDone(course, LESSONS), L.courseDone());
  assert.deepEqual(courseSections(LESSONS), L.courseSections());
  assert.deepEqual(cstat(course, 3), L.cstat(3));
  assert.deepEqual(cstat(undefined, 3), {});
  assert.equal(coursePct(2, 70), 3);
});

test('resume: the unfinished class opened last, else the first unfinished one', () => {
  assert.equal(resumeLesson(LESSONS, course).v, 5);
  assert.equal(resumeLesson(LESSONS, { 1: { done: true } }).v, 2);
  assert.equal(resumeLesson(LESSONS, {}).v, 1);
});

test('watch progress rules', () => {
  assert.equal(classPct({ t: 3600, d: 3600 }), 99);
  assert.equal(classPct({ t: 120, d: 3600 }), 3);
  assert.equal(classPct({ t: 5 }), 0);
  assert.deepEqual(watchChange({}, 100.4, 1000.6), { t: 100, d: 1001, done: false });
  assert.deepEqual(watchChange({}, 901, 1000), { t: 901, d: 1000, done: true });
  assert.deepEqual(watchChange({ done: true }, 1, 1000), { t: 1, d: 1000, done: true });
  assert.deepEqual(watchChange({}, 10, 0), { t: 10, d: 0, done: false });
  assert.deepEqual(ENDED_CHANGE, { done: true, t: 0 });
  assert.equal(youtubeStart({ t: 120 }), 115);
  assert.equal(youtubeStart({ t: 3 }), 0);
  assert.equal(youtubeStart({ t: 120, done: true }), 0);
  assert.equal(videoResumeAt({ t: 120 }, 3600), 120);
  assert.equal(videoResumeAt({ t: 3590 }, 3600), null);
});
