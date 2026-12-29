import assert from 'node:assert/strict';
import test from 'node:test';
import { crumbsOf } from './crumbs';
import { wScopeId } from './wcover';

const labels = (path: string, ctx = {}) => crumbsOf(path, ctx).map(c => c.label);

test('subtopic pages show the whole path, every step a link', () => {
  const c = crumbsOf('/v3/mcq/care/c-programming/Output Tracing');
  assert.deepEqual(c.map(x => x.label), ['Home', 'MCQ Subject Care', 'C Programming', 'Output Tracing']);
  assert.deepEqual(c.map(x => x.href), ['/', '/v3/mcq/care', '/v3/mcq/care/c-programming', '/v3/mcq/care/c-programming/Output%20Tracing']);
  assert.deepEqual(labels('/v3/mcq/care/c-programming/all'), ['Home', 'MCQ Subject Care', 'C Programming', 'All questions']);
  assert.deepEqual(labels('/v3/mcq/read/dld/Boolean Algebra & Simplification'), ['Home', 'MCQ Reading mode', 'Digital Logic Design', 'Boolean Algebra & Simplification']);
  assert.deepEqual(labels('/v3/written/care/database/-'), ['Home', 'Written Subject Care', 'Database', 'Others']);
  assert.equal(crumbsOf('/v3/written/read/database/Keys in DBMS')[3].href, '/v3/written/read/database/Keys%20in%20DBMS');
  assert.deepEqual(labels('/v3/mcq/care/oop/a%2Fb'), ['Home', 'MCQ Subject Care', 'OOP', 'a/b']);
});

test('hubs, jobs, weakness and the shared pages', () => {
  assert.deepEqual(labels('/'), []);
  assert.deepEqual(labels('/v3/mcq'), ['Home', 'MCQ']);
  assert.deepEqual(labels('/v3/written/jobs'), ['Home', 'Written', 'Written Job Solutions']);
  assert.deepEqual(labels('/v3/mcq/job/BB AD 2024'), ['Home', 'MCQ', 'MCQ Job Solutions', 'BB AD 2024']);
  assert.deepEqual(labels('/v3/weak/written'), ['Home', 'Written', 'Written Weakness Analyzer']);
  assert.deepEqual(labels('/results'), ['Home', 'Exam History']);
  assert.deepEqual(labels('/result/custom_1.json'), ['Home', 'Exam History', 'Result']);
  assert.deepEqual(labels('/course/3'), ['Home', 'Course', 'Class 3']);
  assert.deepEqual(labels('/nope'), []);
});

test('exam pages show where the exam came from', () => {
  assert.deepEqual(labels('/exam', { mcqScope: { topic: 'c-programming', sub: 'Output Tracing' } }),
    ['Home', 'MCQ Subject Care', 'C Programming', 'Output Tracing', 'Exam']);
  assert.deepEqual(labels('/exam'), ['Home', 'MCQ', 'Exam']);
  assert.deepEqual(labels('/v3/written/exam', { wExamId: wScopeId({ topic: 'c-programming', sub: 'Basic Programs & Control Statements' }) }),
    ['Home', 'Written Subject Care', 'C Programming', 'Basic Programs & Control Statements', 'Written exam']);
  assert.deepEqual(labels('/v3/written/exam', { wExamId: 'w-daily' }), ['Home', 'Written', 'Written exam']);
});
