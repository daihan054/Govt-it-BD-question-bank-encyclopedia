/// <reference types="node" />
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { getMode, isFocusPath, isV4Path, setCurrentMode } from './uiMode';
import { cancelExit, v3McqCare, v3McqJob, v3McqRead, v3WCare, v3WJob, v3WRead, V3_WEXAM } from './v3paths';
import {
  crumbsOf4, examPath, fromV4, historyPath, homePath, isV4Focus, matchV4, resultPath, tabOf, toV4, v4Course, v4Hn, v4HnGroup, v4HnPart, v4McqCare, v4McqJob,
  v4McqJobs, v4McqRead, v4Result, v4Sg, v4Vv, v4WCare, v4WJob, v4WJobs, v4WRead, v4WResult, wexamPath, wresultPath, V4_EXAM, V4_MCQ_CUSTOM, V4_W_CUSTOM, V4_WEXAM,
} from './v4paths';
import { wScopeId } from './wcover';

const ODD = 'SQL & joins/1 50%';

test('v4 paths: isV4Path and the focus routes', () => {
  assert.equal(isV4Path('/v4'), true);
  assert.equal(isV4Path('/v4/mcq'), true);
  assert.equal(isV4Path('/v40'), false);
  assert.equal(isV4Path('/v3/mcq'), false);
  assert.equal(isFocusPath('/v4/exam'), true);
  assert.equal(isFocusPath('/v4/written/exam'), true);
  assert.equal(isFocusPath('/exam'), true);
  assert.equal(isFocusPath('/v4/mcq'), false);
  assert.equal(isV4Focus('/v4/exam'), true);
  assert.equal(isV4Focus('/v4/written/exam'), true);
  assert.equal(isV4Focus('/v4/results'), false);
});

test('toV4 mirrors v3 and classic paths; fromV4 goes back', () => {
  assert.equal(toV4('/'), '/v4');
  assert.equal(toV4('/v3'), '/v4');
  assert.equal(toV4('/v3/mcq/care'), '/v4/mcq/care');
  assert.equal(toV4('/v3/mcq/jobs?sort=old'), '/v4/mcq/jobs?sort=old');
  assert.equal(toV4('/exam'), '/v4/exam');
  assert.equal(toV4('/result/a.json'), '/v4/result/a.json');
  assert.equal(toV4('/study'), '/v4/library');
  assert.equal(toV4('/hn/g/x'), '/v4/hn/g/x');
  assert.equal(toV4('/v4/mcq'), '/v4/mcq');
  assert.equal(toV4('/v30'), '/v4/v30');
  for (const p of ['/', '/v3/mcq', '/v3/mcq/care/database', '/v3/written/exam', '/v3/weak/mcq', '/exam', '/results', '/study', '/hn/g/x', '/course/3']) {
    assert.equal(fromV4(toV4(p)), p, p);
  }
  assert.equal(fromV4('/v4/study'), '/study');
  assert.equal(fromV4('/v3/mcq'), '/v3/mcq');
});

test('v4 builders equal toV4 of the v3 builders, with odd names encoded', () => {
  assert.equal(v4McqCare(), '/v4/mcq/care');
  assert.equal(v4McqCare('database', ODD), toV4(v3McqCare('database', ODD)));
  assert.equal(v4McqCare('database', ODD), '/v4/mcq/care/database/SQL%20%26%20joins%2F1%2050%25');
  assert.equal(v4McqCare('database', ''), '/v4/mcq/care/database/all');
  assert.equal(v4McqRead('dld', ODD), toV4(v3McqRead('dld', ODD)));
  assert.equal(v4McqJob(ODD), toV4(v3McqJob(ODD)));
  assert.equal(v4WCare('os', ''), toV4(v3WCare('os', '')));
  assert.equal(v4WCare('os', ''), '/v4/written/care/os/-');
  assert.equal(v4WCare('os', ODD), toV4(v3WCare('os', ODD)));
  assert.equal(v4WCare('os', null), '/v4/written/care/os');
  assert.equal(v4WRead('os', ODD), toV4(v3WRead('os', ODD)));
  assert.equal(v4WJob(ODD), toV4(v3WJob(ODD)));
  assert.equal(v4McqJobs(), '/v4/mcq/jobs');
  assert.equal(v4McqJobs('new'), '/v4/mcq/jobs');
  assert.equal(v4McqJobs('old'), '/v4/mcq/jobs?sort=old');
  assert.equal(v4WJobs('added'), '/v4/written/jobs?sort=added');
  assert.equal(v4Result('a b&c.json'), '/v4/result/a%20b%26c.json');
  assert.equal(v4WResult('w/1.json'), '/v4/wresult/w%2F1.json');
  assert.equal(v4Hn('g x', 'a/b'), '/v4/hn/g%20x/a%2Fb');
  assert.equal(v4HnGroup('g&h'), '/v4/hn/g%26h');
  assert.equal(v4Sg('a b'), '/v4/sg/a%20b');
  assert.equal(v4Vv('x/y'), '/v4/vv/x%2Fy');
  assert.equal(v4Course(3), '/v4/course/3');
});

test('seams: the v3 (and classic) outputs are byte-identical to the old strings; v4 goes under /v4', () => {
  assert.equal(homePath('v3'), '/');
  assert.equal(homePath(null), '/');
  assert.equal(homePath('v4'), '/v4');
  assert.equal(examPath('v3'), '/exam');
  assert.equal(examPath(null), '/exam');
  assert.equal(examPath('v4'), V4_EXAM);
  assert.equal(wexamPath('v3'), V3_WEXAM);
  assert.equal(wexamPath(null), '/wrunning');
  assert.equal(wexamPath('v4'), V4_WEXAM);
  assert.equal(resultPath('v3', 'a b.json'), `/result/${encodeURIComponent('a b.json')}`);
  assert.equal(resultPath('v4', 'a b.json'), '/v4/result/a%20b.json');
  assert.equal(wresultPath('v3', 'x&y'), `/wresult/${encodeURIComponent('x&y')}`);
  assert.equal(wresultPath('v4', 'x&y'), '/v4/wresult/x%26y');
  assert.equal(historyPath('v3'), '/results');
  assert.equal(historyPath('v4'), '/v4/results');
});

test('cancelExit: v3 unchanged, v4 is the v4 twin of the v3 answer', () => {
  const scope = { topic: 'database', sub: ODD };
  assert.equal(cancelExit('mcq', 'v3', scope), v3McqCare('database', ODD));
  assert.equal(cancelExit('mcq', 'v3', null), '/');
  assert.equal(cancelExit('mcq', null, scope), '/');
  assert.equal(cancelExit('written', null), '/written');
  const wid = wScopeId({ topic: 'os', sub: ODD });
  assert.equal(cancelExit('written', 'v3', null, wid), v3WCare('os', ODD));
  for (const [kind, s, id] of [['mcq', scope, undefined], ['mcq', null, undefined], ['written', null, wid], ['written', null, wScopeId({ topic: 'os', sub: null })], ['written', null, 'x']] as const) {
    assert.equal(cancelExit(kind, 'v4', s, id), toV4(cancelExit(kind, 'v3', s, id)));
  }
  assert.equal(cancelExit('mcq', 'v4', null), '/v4');
  assert.equal(cancelExit('mcq', 'v4', scope), '/v4/mcq/care/database/SQL%20%26%20joins%2F1%2050%25');
  assert.equal(cancelExit('mcq', 'v4', null, 'custom'), '/v4/mcq/custom');
  assert.equal(cancelExit('written', 'v4', null, 'w-custom'), '/v4/written/custom');
  assert.equal(cancelExit('mcq', 'v3', null, 'custom'), '/');
  assert.equal(cancelExit('mcq', 'v4', scope, undefined), '/v4/mcq/care/database/SQL%20%26%20joins%2F1%2050%25');
});

test('names with ( ) ! \' * round-trip through every v4 builder and matchV4, never as a raw "(...)" segment', () => {
  const names = [
    'Security Principles (CIA Triad)', 'Database Connectivity (JDBC/ODBC)', 'Sequential Circuits (Flip-Flops)',
    'Combinational Circuits (MUX, Decoder)', 'Binary Codes (BCD, Gray, Excess-3)', 'Power Sector & Energy (Bangladesh)',
    'Secondary Storage (HDD & Disk Organization)', 'Model Test: BB AD (ICT) Exam Two \u2014 Database Management', "odd!'*[x](y)%",
  ];
  const segsOf = (p: string) => p.slice(4).split('/').map(decodeURIComponent);
  for (const n of names) {
    const cases: [string, string, Record<string, string>][] = [
      [v4McqCare('dld', n), 'mcq.care.sub', { topic: 'dld', sub: n }],
      [v4McqRead('dld', n), 'mcq.read.sub', { topic: 'dld', sub: n }],
      [v4WCare('dld', n), 'written.care.sub', { topic: 'dld', sub: n }],
      [v4WRead('dld', n), 'written.read.sub', { topic: 'dld', sub: n }],
      [v4McqJob(n), 'mcq.job', { name: n }],
      [v4WJob(n), 'written.job', { name: n }],
      [v4Hn('g (1)', n), 'library.handnote', { group: 'g (1)', id: n }],
      [v4Sg(n), 'library.suggestion', { id: n }],
      [v4Vv(n), 'library.vivaDoc', { id: n }],
      [v4Result(n), 'exam.result', { file: n }],
    ];
    for (const [path, key, params] of cases) {
      assert.doesNotMatch(path, /[()!'*[\]:\u2014 ]/, path);
      assert.deepEqual(matchV4(path), { key, params }, path);
      assert.deepEqual(matchV4(segsOf(path)), { key, params }, path);
    }
    assert.equal(cancelExit('mcq', 'v4', { topic: 'dld', sub: n }), v4McqCare('dld', n));
  }
});

test('getMode follows setCurrentMode (the root layout sets it per path)', () => {
  const was = getMode();
  setCurrentMode('v4');
  assert.equal(getMode(), 'v4');
  setCurrentMode(was);
});

test('matchV4: every route, from a path string or the catch-all segments', () => {
  const m = (p: string) => matchV4(p);
  assert.deepEqual(m('/v4'), { key: 'home', params: {} });
  assert.deepEqual(m('/v4/'), { key: 'home', params: {} });
  assert.deepEqual(matchV4([]), { key: 'home', params: {} });
  assert.equal(m('/v4/mcq')?.key, 'mcq.hub');
  assert.equal(m('/v4/mcq/care')?.key, 'mcq.care.subjects');
  assert.deepEqual(m('/v4/mcq/care/database'), { key: 'mcq.care.subject', params: { topic: 'database' } });
  assert.deepEqual(m(v4McqCare('database', ODD)), { key: 'mcq.care.sub', params: { topic: 'database', sub: ODD } });
  assert.deepEqual(m(v4McqCare('database', '')), { key: 'mcq.care.sub', params: { topic: 'database', sub: '' } });
  assert.deepEqual(matchV4(['mcq', 'read', 'dld', 'SQL & joins', '1 50%']), { key: 'mcq.read.sub', params: { topic: 'dld', sub: ODD } });
  assert.deepEqual(m('/v4/mcq/jobs'), { key: 'mcq.jobs', params: { sort: 'new' } });
  assert.deepEqual(m('/v4/mcq/jobs?sort=old'), { key: 'mcq.jobs', params: { sort: 'old' } });
  assert.deepEqual(matchV4(['written', 'jobs'], { sort: 'added' }), { key: 'written.jobs', params: { sort: 'added' } });
  assert.deepEqual(m('/v4/mcq/jobs?sort=bogus'), { key: 'mcq.jobs', params: { sort: 'new' } });
  assert.deepEqual(m(v4McqJob(ODD)), { key: 'mcq.job', params: { name: ODD } });
  assert.deepEqual(matchV4(['mcq', 'job', 'SQL & joins', '1 50%']), { key: 'mcq.job', params: { name: ODD } });
  assert.equal(m('/v4/written')?.key, 'written.hub');
  assert.deepEqual(m(v4WCare('os', '')), { key: 'written.care.sub', params: { topic: 'os', sub: '' } });
  assert.deepEqual(m('/v4/written/care/os/*'), { key: 'written.care.sub', params: { topic: 'os', sub: '*' } });
  assert.deepEqual(m(v4WRead('os', ODD)), { key: 'written.read.sub', params: { topic: 'os', sub: ODD } });
  assert.deepEqual(m(v4WJob(ODD)), { key: 'written.job', params: { name: ODD } });
  assert.equal(m('/v4/written/exam')?.key, 'wexam.run');
  assert.equal(m('/v4/exam')?.key, 'exam.run');
  assert.deepEqual(m(v4Result('a b&c.json')), { key: 'exam.result', params: { file: 'a b&c.json' } });
  assert.deepEqual(m(v4WResult('w.json')), { key: 'wexam.result', params: { file: 'w.json' } });
  assert.equal(m('/v4/results')?.key, 'exam.history');
  assert.deepEqual(m('/v4/weak/written'), { key: 'account.weak', params: { kind: 'written' } });
  assert.equal(m('/v4/weak/zzz'), null);
  assert.equal(m('/v4/search')?.key, 'account.search');
  assert.equal(m('/v4/profile')?.key, 'account.profile');
  assert.equal(m('/v4/admin')?.key, 'account.admin');
  assert.deepEqual(m('/v4/course'), { key: 'account.course', params: {} });
  assert.deepEqual(m('/v4/course/3'), { key: 'account.course', params: { n: '3' } });
  assert.equal(m('/v4/library')?.key, 'library.home');
  assert.equal(m('/v4/study')?.key, 'library.home');
  assert.equal(m('/v4/handnotes')?.key, 'library.handnotes');
  assert.deepEqual(m(v4HnGroup('g x')), { key: 'library.hnGroup', params: { group: 'g x' } });
  assert.equal(v4HnPart('g x', 'a/b', 3), '/v4/hn/g%20x/a%2Fb/3');
  assert.deepEqual(m(v4HnPart('g', 'x', 3)), { key: 'library.handnotePart', params: { group: 'g', id: 'x', n: '3' } });
  assert.equal(m('/v4/hn/g/x/0'), null);
  assert.equal(m('/v4/hn/g/x/abc'), null);
  assert.equal(tabOf(v4HnPart('g', 'x', 1)), 'library');
  assert.deepEqual(crumbsOf4(v4HnPart('g', 'x', 2), { docTitle: () => 'Algo', hnPart: (id, n) => (id === 'x' && n === 2 ? 'Sorting' : undefined) }).map(c => c.label),
    ['Home', 'Hand Notes', 'Algo', 'Sorting']);
  assert.equal(crumbsOf4(v4HnPart('g', 'x', 2)).at(-1)?.label, 'Part 2');
  assert.deepEqual(m(v4Hn('g x', 'id1')), { key: 'library.handnote', params: { group: 'g x', id: 'id1' } });
  assert.equal(m('/v4/suggestions')?.key, 'library.suggestions');
  assert.equal(m('/v4/sg')?.key, 'library.suggestions');
  assert.deepEqual(m(v4Sg('a b')), { key: 'library.suggestion', params: { id: 'a b' } });
  assert.equal(m('/v4/viva')?.key, 'library.viva');
  assert.deepEqual(m(v4Vv('x')), { key: 'library.vivaDoc', params: { id: 'x' } });
  assert.equal(m('/v4/dev/kit')?.key, 'dev.kit');
  for (const bad of ['/v4/zzz', '/v4/exam/1', '/v4/results/x', '/v4/mcq/zzz', '/v4/mcq/jobs/x', '/v4/dev', '/v3/mcq', '/']) {
    assert.equal(m(bad), null, bad);
  }
});

test('tabOf: which tab a page belongs to', () => {
  assert.equal(tabOf('/v4'), 'home');
  assert.equal(tabOf('/v4/mcq/care/database'), 'mcq');
  assert.equal(tabOf('/v4/weak/mcq'), 'mcq');
  assert.equal(tabOf('/v4/weak/written'), 'written');
  assert.equal(tabOf('/v4/written/jobs'), 'written');
  assert.equal(tabOf('/v4/hn/g/x'), 'library');
  assert.equal(tabOf('/v4/profile'), 'me');
  assert.equal(tabOf('/v4/results'), 'me');
  assert.equal(tabOf('/v4/zzz'), 'home');
});

test('crumbsOf4 gives the v3 breadcrumbs of the v3 twin, with v4 links', async () => {
  const { crumbsOf } = await import('./crumbs');
  const { crumbsOf4 } = await import('./v4paths');
  const ctx = {
    docTitle: (k: string, id: string) => (id === 'known' ? `${k} title` : undefined),
    mcqScope: { topic: 'database', sub: ODD },
    wExamId: wScopeId({ topic: 'os', sub: ODD }),
  };
  const paths = [
    '/v3/mcq', '/v3/mcq/care', '/v3/mcq/care/database', v3McqCare('database', ODD), v3McqCare('database', ''), v3McqRead('dld', ODD),
    '/v3/mcq/jobs', v3McqJob(ODD), '/v3/written', '/v3/written/care', v3WCare('os'), v3WCare('os', ''), v3WCare('os', ODD), '/v3/written/care/os/*',
    v3WRead('os', ODD), '/v3/written/jobs', v3WJob(ODD), '/v3/written/exam', '/v3/weak/mcq', '/v3/weak/written', '/exam',
    '/result/a%20b.json', '/wresult/w.json', '/results', '/study', '/handnotes', '/hn/g', '/hn/g/known', '/hn/g/other', '/suggestions',
    '/sg/known', '/sg/x', '/viva', '/vv/known', '/search', '/profile', '/admin', '/course', '/course/3',
  ];
  for (const p of paths) {
    for (const c of [ctx, {}]) {
      const want = crumbsOf(p, c).map(x => ({ label: x.label, href: toV4(x.href) }));
      assert.deepEqual(crumbsOf4(toV4(p), c), want, p);
    }
  }
  assert.deepEqual(crumbsOf4('/v4'), []);
  assert.deepEqual(crumbsOf4('/v4/dev/kit'), []);
  assert.deepEqual(crumbsOf4('/v4/zzz'), []);
  assert.deepEqual(crumbsOf4('/v4/library').map(c => c.href), ['/v4', '/v4/library']);
});

test('Custom Exam routes: /v4/mcq/custom and /v4/written/custom', () => {
  assert.equal(V4_MCQ_CUSTOM, '/v4/mcq/custom');
  assert.equal(V4_W_CUSTOM, '/v4/written/custom');
  assert.deepEqual(matchV4(V4_MCQ_CUSTOM), { key: 'mcq.custom', params: {} });
  assert.deepEqual(matchV4(V4_W_CUSTOM), { key: 'written.custom', params: {} });
  assert.deepEqual(matchV4('/v4/mcq/custom/'), { key: 'mcq.custom', params: {} });
  for (const bad of ['/v4/mcq/custom/x', '/v4/written/custom/x', '/v4/mcq/custom/x/y', '/v4/custom', '/v4/mcq/customs']) {
    assert.equal(matchV4(bad), null, bad);
  }
  assert.equal(tabOf(V4_MCQ_CUSTOM), 'mcq');
  assert.equal(tabOf(V4_W_CUSTOM), 'written');
  assert.deepEqual(crumbsOf4(V4_MCQ_CUSTOM), [{ label: 'Home', href: '/v4' }, { label: 'MCQ Custom Exam', href: '/v4/mcq/custom' }]);
  assert.deepEqual(crumbsOf4(V4_W_CUSTOM), [{ label: 'Home', href: '/v4' }, { label: 'Written Custom Exam', href: '/v4/written/custom' }]);
});

test('flashcards routes, tab and breadcrumbs', async () => {
  const { V4_FLASH, v4FlashReview } = await import('./v4paths');
  assert.equal(V4_FLASH, '/v4/flashcards');
  assert.equal(v4FlashReview(), '/v4/flashcards/review');
  assert.equal(v4FlashReview(null), '/v4/flashcards/review');
  assert.equal(v4FlashReview('database'), '/v4/flashcards/review/database');
  assert.deepEqual(matchV4('/v4/flashcards'), { key: 'flash.home', params: {} });
  assert.deepEqual(matchV4('/v4/flashcards/review'), { key: 'flash.review', params: {} });
  assert.deepEqual(matchV4('/v4/flashcards/review/database'), { key: 'flash.review', params: { topic: 'database' } });
  assert.deepEqual(matchV4(v4FlashReview(ODD))?.params, { topic: ODD });
  for (const p of ['/v4/flashcards/x', '/v4/flashcards/review/a/b', '/v4/flashcards/database']) assert.equal(matchV4(p), null, p);
  for (const p of [V4_FLASH, v4FlashReview(), v4FlashReview('os')]) assert.equal(tabOf(p), 'mcq', p);
  assert.deepEqual(crumbsOf4(V4_FLASH).map(c => [c.label, c.href]), [['Home', '/v4'], ['MCQ', '/v4/mcq'], ['Flashcards', V4_FLASH]]);
  assert.deepEqual(crumbsOf4(v4FlashReview()).map(c => [c.label, c.href]),
    [['Home', '/v4'], ['MCQ', '/v4/mcq'], ['Flashcards', V4_FLASH], ['Review', '/v4/flashcards/review']]);
  assert.deepEqual(crumbsOf4(v4FlashReview('database')).at(-1), { label: 'Review: Database', href: '/v4/flashcards/review/database' });
});
