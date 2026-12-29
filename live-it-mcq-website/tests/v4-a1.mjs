import { DARK_KEY, LS_KEY, RUNNING_KEY, WRUNNING_KEY, launch, newPage, noNativeDialogs, readKey, reporter, settle, short, shutdown, wait } from './harness.mjs';
import { DESKTOP, PHONE, dataJson, focusRing, h1Count, has, isDarkUi, issues, noHScroll, openV4, pathOf, tapTargets, textOf } from './v4-kit.mjs';

/* v4 Search (/v4/search) and Weakness Analyzer (/v4/weak/mcq|written), agent A1: parity rows P46 and P48 at phone 390 and
   desktop 1280. Expected numbers come from the built data (search.json, pool.json, written/<topic>.json).
   Run: SITE_DIR=<build> PORT=8829 node tests/v4-a1.mjs */

const R = reporter();
const SEARCH = dataJson('search.json');
const POOL = dataJson('pool.json');

/* the v3-weak seed: Subject Care exams with real ids of the built data */
const C = 'c-programming', OPS = 'Operators & Expressions', PTR = 'Pointers & Memory Allocation', REC = 'Recursion', DT = 'Data Types & Variables';
const ids = sub => [...POOL[C][sub][0], ...POOL[C][sub][1]];
const OPS_IDS = ids(OPS).slice(0, 17);
const day = d => new Date(Date.UTC(2026, 11, d, 10)).toISOString();
let n = 0;
function result(answers, at, scope, examId = 'custom', title = 'x') {
  const a = answers.map(([id, status], i) => ({ id, n: i + 1, topic: C, chosen: status === 'skipped' ? null : status === 'correct' ? 0 : 1, correct_idx: 0, status }));
  const count = s => a.filter(x => x.status === s).length;
  return {
    exam_id: examId, exam_title: title, submitted_at: day(at), time_used_sec: 60, time_limit_sec: 600, auto_submitted: false,
    marks: { correct: 1, wrong: -0.25 }, score: 0, max_score: a.length, correct: count('correct'), wrong: count('wrong'), skipped: count('skipped'),
    answers: a, file: `weak${++n}_${at}.json`, ...(scope ? { scope } : {}),
  };
}
const e1 = result(OPS_IDS.map((id, i) => [id, i < 5 ? 'wrong' : i < 10 ? 'correct' : 'skipped']), 1, { topic: C, sub: OPS });
const left = [...OPS_IDS.slice(0, 5), ...OPS_IDS.slice(10)];
const e2 = result(left.map((id, i) => [id, i < 6 ? 'correct' : i < 9 ? 'wrong' : 'skipped']), 2, { topic: C, sub: OPS });
const whole = result([
  ...ids(PTR).slice(0, 6).map((id, i) => [id, i < 4 ? 'wrong' : 'correct']),
  ...ids(REC).slice(0, 2).map((id, i) => [id, i < 1 ? 'wrong' : 'correct']),
  ...ids(DT).slice(0, 5).map(id => [id, 'correct']),
], 3, { topic: C, sub: '' });
const job = result(ids(DT).slice(5, 15).map(id => [id, 'wrong']), 4, null, 'job-x', 'Some Job Exam 2025');
const WT = 'database';
const WLIST = dataJson(`written/${WT}.json`);
const wsubs = [...new Set(WLIST.map(q => q.sub))].filter(s => s && WLIST.filter(q => q.sub === s).length >= 6);
const [WA] = wsubs;
const WB = wsubs[1];
const wids = sub => WLIST.filter(q => q.sub === sub).map(q => q.id);
const wsId = sub => `ws:${encodeURIComponent(WT)}:${encodeURIComponent(sub)}`;
const g = (id, grade, d, exam) => ({ id, grade, at: day(d), ...(exam ? { exam } : {}) });
const WA_IDS = wids(WA).slice(0, 6), WB_IDS = wids(WB).slice(0, 5);
const written = [
  ...['no', 'part', 'part', 'ok', 'ok', 'part'].map((gr, i) => g(WA_IDS[i], gr, 1, wsId(WA))),
  ...WB_IDS.map((id, i) => g(id, i === 0 ? 'no' : 'ok', 2, `ws:${encodeURIComponent(WT)}:*`)),
  g(WB_IDS[1], 'no', 3, 'w-daily'),
];
const state = (settings = {}) => JSON.stringify({
  results: [e2, job, e1, whole], practice: [], written, writtenResults: [], drafts: {}, bookmarks: [], settings, course: {},
});
const EMPTY = JSON.stringify({ results: [], practice: [], written: [], writtenResults: [], drafts: {}, bookmarks: [], settings: {}, course: {} });

async function page(browser, vp, { st = state(), dark = false } = {}) {
  const p = await newPage(browser, vp);
  await p.evaluateOnNewDocument((k, v, dk, dark) => {
    try {
      if (!sessionStorage.getItem('__a1')) {
        sessionStorage.setItem('__a1', '1');
        localStorage.setItem(k, v);
        if (dark) localStorage.setItem(dk, '1');
      }
    } catch { /* storage blocked */ }
  }, LS_KEY, st, DARK_KEY, dark);
  return p;
}

const texts = (p, id) => p.$$eval(`[data-testid="${id}"]`, els => els.map(e => e.innerText.trim()));
const rowsOf = (p, id = 'weak-row') => p.$$eval(`[data-testid="${id}"]`, els => els.map(e => ({
  title: (e.querySelector('[data-testid="weak-title"]') || {}).innerText || '',
  nums: (e.querySelector('[data-testid="weak-nums"]') || {}).innerText || '',
})));
const click = (p, sel) => p.$eval(sel, e => { e.scrollIntoView({ block: 'center' }); e.click(); });
async function rowButton(p, rowId, index, button) {
  const els = await p.$$(`[data-testid="${rowId}"]`);
  const b = await els[index].$(`[data-testid="${button}"]`);
  await b.evaluate(e => { e.scrollIntoView({ block: 'center' }); e.click(); });
}
const waitPath = (p, end) => p.waitForFunction(x => decodeURIComponent(location.pathname).endsWith(x), { timeout: 15000 }, end).catch(() => {});

async function layout(p, tag) {
  R.check(`${tag}: one H1`, (await h1Count(p)) === 1, String(await h1Count(p)));
  R.check(`${tag}: no sideways scroll`, await noHScroll(p));
  const small = await tapTargets(p);
  R.check(`${tag}: tap targets are at least 44x44`, !small.length, small.join(', '));
}

async function weakMcq(browser, vp, tag) {
  const p = await page(browser, vp);
  await openV4(p, 'weak/mcq');
  await p.waitForSelector('[data-testid="weak-row"]', { timeout: 20000 }).catch(() => {});
  R.check(`${tag} weak mcq: H1`, (await textOf(p, 'v4-h1')) === 'Weakness Analyzer: MCQ', await textOf(p, 'v4-h1'));
  await click(p, '[data-testid="weak-how-box-head"]');
  await wait(200);
  R.check(`${tag} weak mcq: the how-it-counts disclosure`, ((await texts(p, 'weak-how'))[0] || '').includes('Subject Care MCQ exams'));
  const rows = await rowsOf(p);
  R.check(`${tag} weak mcq: rows in weakness.ts order (Pointers, then Operators)`,
    rows.length === 2 && rows[0].title === `${PTR} (C Programming)` && rows[1].title === `${OPS} (C Programming)`, JSON.stringify(rows.map(r => r.title)));
  R.check(`${tag} weak mcq: numbers`, rows[1]?.nums === '8 wrong of 19 answered (42%) · still wrong 3 · fixed 5'
    && rows[0]?.nums === '4 wrong of 6 answered (67%) · still wrong 4 · fixed 0', rows.map(r => r.nums).join(' | '));
  R.check(`${tag} weak mcq: pct and red meter`, (await texts(p, 'weak-pct')).slice(0, 2).join() === '67%,42%'
    && (await p.$$('[data-testid="weak-bar"] [role="progressbar"]')).length >= 2);
  const few = await rowsOf(p, 'weak-few');
  R.check(`${tag} weak mcq: Recursion under "Not enough data yet"`, few.length === 1 && few[0].title === `${REC} (C Programming)`);
  R.check(`${tag} weak mcq: clean footer`, (await texts(p, 'weak-clean'))[0] === '1 subtopic with no mistakes', (await texts(p, 'weak-clean')).join());
  R.check(`${tag} weak mcq: retake labels`, (await texts(p, 'weak-retake')).slice(0, 2).join('|') === 'Retake still-wrong (4)|Retake still-wrong (3)');
  await rowButton(p, 'weak-row', 1, 'weak-show');
  await p.waitForSelector('[data-testid="weak-q"]', { timeout: 15000 }).catch(() => {});
  await settle(p);
  R.check(`${tag} weak mcq: Show lists the 3 still-wrong with answers`, (await p.$$('[data-testid="weak-q"]')).length === 3
    && (await texts(p, 'weak-answer')).filter(Boolean).length === 3 && (await texts(p, 'weak-show'))[1] === 'Hide questions');
  await layout(p, `${tag} weak mcq`);
  await rowButton(p, 'weak-row', 1, 'weak-retake');
  await waitPath(p, '/v4/exam');
  const run = JSON.parse((await readKey(p, RUNNING_KEY)) || 'null');
  R.check(`${tag} weak mcq: Retake opens /v4/exam with the 3 still-wrong`, pathOf(p) === '/v4/exam' && run && run.ids.length === 3
    && run.ids.every(id => OPS_IDS.slice(10).includes(id)) && run.title === `Weak: ${OPS} (C Programming)`, `${pathOf(p)} | ${short(JSON.stringify(run), 160)}`);
  await p.evaluate(k => localStorage.removeItem(k), RUNNING_KEY);
  await openV4(p, 'weak/mcq');
  await click(p, '[data-testid="weak-tab-written"]');
  await waitPath(p, '/v4/weak/written');
  R.check(`${tag} weak: the Written segment opens /v4/weak/written`, pathOf(p) === '/v4/weak/written', pathOf(p));
  R.check(`${tag} weak mcq: no errors or native dialogs`, !issues(p).length && noNativeDialogs(p), short(issues(p).join(' | '), 300));
  await p.close();
}

async function weakWritten(browser, vp, tag) {
  const p = await page(browser, vp);
  await openV4(p, 'weak/written');
  await p.waitForSelector('[data-testid="weak-row"]', { timeout: 20000 }).catch(() => {});
  const rows = await rowsOf(p);
  R.check(`${tag} weak written: H1 and rows`, (await textOf(p, 'v4-h1')) === 'Weakness Analyzer: Written' && rows.length === 2
    && rows[0].title === `${WA} (Database)` && rows[0].nums === '2.5 wrong of 6 answered (42%) · still wrong 4 · fixed 0'
    && rows[1].nums === '1 wrong of 5 answered (20%) · still wrong 1 · fixed 0', JSON.stringify(rows));
  await rowButton(p, 'weak-row', 0, 'weak-show');
  await p.waitForSelector('[data-testid="weak-q"]', { timeout: 15000 }).catch(() => {});
  const links = await p.$$eval('[data-testid="weak-q"] a', a => a.map(x => decodeURIComponent(x.getAttribute('href'))));
  R.check(`${tag} weak written: 4 still-wrong with a v4 reading link`, links.length === 4 && links.every(h => h.includes('/v4/written/read/')), links.join(' '));
  await layout(p, `${tag} weak written`);
  await rowButton(p, 'weak-row', 0, 'weak-retake');
  await waitPath(p, '/v4/written/exam');
  const run = JSON.parse((await readKey(p, WRUNNING_KEY)) || 'null');
  R.check(`${tag} weak written: Retake starts the v4 written exam on those 4`, pathOf(p) === '/v4/written/exam' && run && run.ids.length === 4
    && run.ids.every(id => WA_IDS.includes(id)) && run.id === wsId(WA), `${pathOf(p)} | ${short(JSON.stringify(run), 160)}`);
  await p.evaluate(k => localStorage.removeItem(k), WRUNNING_KEY);
  R.check(`${tag} weak written: no errors`, !issues(p).length && noNativeDialogs(p), short(issues(p).join(' | '), 300));
  await p.close();
}

async function weakEmpty(browser, vp, tag) {
  const p = await page(browser, vp, { st: EMPTY });
  for (const [kind, care] of [['mcq', '/v4/mcq/care'], ['written', '/v4/written/care']]) {
    await openV4(p, `weak/${kind}`);
    const href = await p.$eval('[data-testid="weak-care"]', a => decodeURIComponent(a.getAttribute('href'))).catch(() => '');
    R.check(`${tag} weak ${kind} empty: card links to v4 Subject Care`, (await has(p, 'weak-empty')) && !(await has(p, 'weak-row')) && href.endsWith(care), href);
  }
  await p.close();
}

const words = s => s.toLowerCase().split(/\s+/).filter(Boolean);
const mcqHits = (q, src) => SEARCH.mcq.filter(([, , source, t]) => (src === 'both' || src === source) && words(q).every(w => t.toLowerCase().includes(w))).length;
const wHits = q => SEARCH.written.filter(([, , t]) => words(q).every(w => t.toLowerCase().includes(w))).length;

async function search(browser, vp, tag, { src = 'both', dark = false } = {}) {
  const p = await page(browser, vp, { st: state(src === 'both' ? {} : { questionSource: src }), dark });
  await openV4(p, 'search');
  await p.waitForFunction(() => /Searches \d+ MCQ/.test((document.querySelector('[data-testid="search-scope"]') || {}).innerText || ''), { timeout: 15000 }).catch(() => {});
  R.check(`${tag} search: H1, field, MCQ / Written, Search`, (await textOf(p, 'v4-h1')) === 'Smart Search' && (await has(p, 'find'))
    && (await has(p, 'kind-mcq')) && (await has(p, 'kind-written')) && (await has(p, 'go')));
  const scope = (await textOf(p, 'search-scope')) || '';
  const sm = +((scope.match(/Searches (\d+) MCQ and (\d+) written/) || [])[1] || -1);
  const want = SEARCH.mcq.filter(r => src === 'both' || r[2] === src).length;
  R.check(`${tag} search: the counts line follows the ${src} source`, sm === want && scope.includes(`and ${SEARCH.written.length} written`), `${scope} | want ${want}`);
  if (dark) R.check(`${tag} search: dark mode`, await isDarkUi(p));
  await layout(p, `${tag} search`);
  const Q = 'subnet mask';
  await p.type('[data-testid="find"]', Q);
  await click(p, '[data-testid="go"]');
  await p.waitForSelector('[data-testid="search-sum"]', { timeout: 15000 }).catch(() => {});
  const m = mcqHits(Q, src), w = wHits(Q);
  R.check(`${tag} search: summary equals the search.json filter (${src})`, (await textOf(p, 'search-sum')) === `${m} MCQ · ${w} written`, `${await textOf(p, 'search-sum')} | ${m}/${w}`);
  await p.waitForSelector('[data-testid="q0"]', { timeout: 15000 }).catch(() => {});
  const cards = await p.$$eval('[data-testid]', l => l.filter(e => /^q\d+$/.test(e.getAttribute('data-testid'))).length);
  R.check(`${tag} search: MCQ hits in place, 20 a page`, (await has(p, 'search-mcq')) && cards === Math.min(20, m) && pathOf(p) === '/v4/search', String(cards));
  await click(p, '[data-testid="q0-opt0"]');
  await wait(300);
  const st = await p.$$eval('[data-testid^="q0-opt"]', l => l.map(e => e.getAttribute('data-state')));
  R.check(`${tag} search: a pick shows the answer at once`, st.includes('right'), st.join());
  if (m > 20) {
    await click(p, '[data-testid="next"]');
    await wait(300);
    R.check(`${tag} search: pager`, ((await textOf(p, 'pageno')) || '').startsWith('Page 2 of'), await textOf(p, 'pageno'));
  }
  await layout(p, `${tag} search hits`);
  if (!vp.mobile) {
    const miss = await focusRing(p, 6);
    R.check(`${tag} search: focus ring`, !miss.length, miss.join(', '));
  }
  await click(p, '[data-testid="kind-written"]');
  await click(p, '[data-testid="go"]');
  await p.waitForSelector('[data-testid="wq"]', { timeout: 15000 }).catch(() => {});
  R.check(`${tag} search: written hits one at a time`, (await has(p, 'search-written')) && ((await textOf(p, 'search-wprog')) || '').includes(`1 / ${w}`),
    await textOf(p, 'search-wprog'));
  await click(p, '[data-testid="show"]');
  await p.waitForSelector('[data-testid="g-ok"]', { timeout: 15000 }).catch(() => {});
  R.check(`${tag} search: Show answer gives the model answer and the grade buttons`, (await has(p, 'model')) && (await has(p, 'g-ok')));
  await click(p, '[data-testid="g-ok"]');
  await wait(300);
  R.check(`${tag} search: grading moves to the next`, ((await textOf(p, 'search-wprog')) || '').includes(`2 / ${w}`), await textOf(p, 'search-wprog'));
  await layout(p, `${tag} search written`);
  await click(p, '[data-testid="kind-mcq"]');
  await click(p, '[data-testid="go"]');
  await p.waitForSelector('[data-testid="asExam"]', { timeout: 15000 }).catch(() => {});
  await click(p, '[data-testid="asExam"]');
  await waitPath(p, '/v4/exam');
  R.check(`${tag} search: "Take an exam with these" opens /v4/exam`, pathOf(p) === '/v4/exam', pathOf(p));
  await p.evaluate(k => localStorage.removeItem(k), RUNNING_KEY);
  R.check(`${tag} search: no errors or native dialogs`, !issues(p).length && noNativeDialogs(p), short(issues(p).join(' | '), 300));
  await p.close();
}

const browser = await launch();
try {
  for (const [vp, tag] of [[PHONE, 'phone'], [DESKTOP, 'desktop']]) {
    await weakMcq(browser, vp, tag);
    await weakWritten(browser, vp, tag);
    await weakEmpty(browser, vp, tag);
    await search(browser, vp, tag, { dark: tag === 'phone' });
  }
  await search(browser, DESKTOP, 'desktop previous', { src: 'previous' });
} finally {
  await shutdown(browser);
}
process.exit(R.done('v4-a1') ? 1 : 0);
