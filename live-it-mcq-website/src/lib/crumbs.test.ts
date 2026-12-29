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

test('study material: the list, then the document by its title from index.json (a readable stand-in while it loads)', () => {
  const titles: Record<string, string> = { 'hn:abc': 'C Programming — Hand Note', 'sg:s1': 'BUET AP', 'vv:v1': 'ভাইভা অভিজ্ঞতা — রূপালী ব্যাংক' };
  const ctx = { docTitle: (kind: string, id: string) => titles[`${kind}:${id}`] };
  assert.deepEqual(labels('/study'), ['Home', 'Study material']);
  assert.deepEqual(labels('/handnotes'), ['Home', 'Hand Notes']);
  assert.deepEqual(labels('/hn'), ['Home', 'Hand Notes']);
  assert.deepEqual(labels('/hn/topic'), ['Home', 'Hand Notes']);
  const hn = crumbsOf('/hn/topic/abc', ctx);
  assert.deepEqual(hn.map(c => c.label), ['Home', 'Hand Notes', 'C Programming — Hand Note']);
  assert.deepEqual(hn.map(c => c.href), ['/', '/handnotes', '/hn/topic/abc']);
  assert.deepEqual(labels('/hn/topic/abc'), ['Home', 'Hand Notes', 'Hand note']);
  assert.deepEqual(labels('/suggestions'), ['Home', 'Suggestions']);
  assert.deepEqual(crumbsOf('/sg/s1', ctx).map(c => [c.label, c.href]), [['Home', '/'], ['Suggestions', '/suggestions'], ['BUET AP', '/sg/s1']]);
  assert.deepEqual(labels('/sg/zz', ctx), ['Home', 'Suggestions', 'Suggestion pack']);
  assert.deepEqual(labels('/viva'), ['Home', 'Viva experience']);
  assert.deepEqual(crumbsOf('/vv/v1/', ctx).map(c => [c.label, c.href]), [['Home', '/'], ['Viva experience', '/viva'], ['ভাইভা অভিজ্ঞতা — রূপালী ব্যাংক', '/vv/v1']]);
  assert.deepEqual(labels('/vv/v2'), ['Home', 'Viva experience', 'Viva write-up']);
});
