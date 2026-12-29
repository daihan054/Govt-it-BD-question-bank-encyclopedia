import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import {
  LS_KEY, RUNNING_KEY, WRUNNING_KEY, clickId, decodedPath, launch, newPage, noNativeDialogs, openNew, readKey, reporter, settle, short,
  shutdown,
} from './harness.mjs';
import { BASE_PATH, siteDir } from './server.mjs';

/* /v3/weak/mcq and /v3/weak/written: the Weakness Analyzer, from seeded Subject Care exams (real ids of the built data) */

const R = reporter();
const data = f => JSON.parse(readFileSync(join(siteDir(), 'data', f), 'utf8'));
const POOL = data('pool.json');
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

/* the user's example: 17 questions; exam 1: 5 wrong, 5 right, 7 untouched; exam 2 on the 12 left: the 5 wrong now right,
   4 of the untouched answered (1 right, 3 wrong), 3 untouched -> 8 wrong of 19 answered (42%), still wrong 3, fixed 5 */
const e1 = result(OPS_IDS.map((id, i) => [id, i < 5 ? 'wrong' : i < 10 ? 'correct' : 'skipped']), 1, { topic: C, sub: OPS });
const left = [...OPS_IDS.slice(0, 5), ...OPS_IDS.slice(10)];
const e2 = result(left.map((id, i) => [id, i < 6 ? 'correct' : i < 9 ? 'wrong' : 'skipped']), 2, { topic: C, sub: OPS });
/* a whole-subject exam: Pointers 4 wrong of 6 (ranks first), Recursion 1 wrong of 2 (too few), Data Types all right */
const whole = result([
  ...ids(PTR).slice(0, 6).map((id, i) => [id, i < 4 ? 'wrong' : 'correct']),
  ...ids(REC).slice(0, 2).map((id, i) => [id, i < 1 ? 'wrong' : 'correct']),
  ...ids(DT).slice(0, 5).map(id => [id, 'correct']),
], 3, { topic: C, sub: '' });
/* a job exam: not Subject Care, ignored */
const job = result(ids(DT).slice(5, 15).map(id => [id, 'wrong']), 4, null, 'job-x', 'Some Job Exam 2025');

const WT = 'database';
const WLIST = data(`written/${WT}.json`);
const wsubs = [...new Set(WLIST.map(q => q.sub))].filter(s => s && WLIST.filter(q => q.sub === s).length >= 6);
const [WA, WB] = wsubs;
const wids = sub => WLIST.filter(q => q.sub === sub).map(q => q.id);
const wsId = sub => `ws:${encodeURIComponent(WT)}:${encodeURIComponent(sub)}`;
const g = (id, grade, d, exam) => ({ id, grade, at: day(d), ...(exam ? { exam } : {}) });
/* WA: no, part, part, ok, ok, part -> 2.5 wrong of 6 (42%), still wrong 4; WB: 1 wrong of 5, still wrong 1 */
const WA_IDS = wids(WA).slice(0, 6), WB_IDS = wids(WB).slice(0, 5);
const written = [
  ...['no', 'part', 'part', 'ok', 'ok', 'part'].map((gr, i) => g(WA_IDS[i], gr, 1, wsId(WA))),
  ...WB_IDS.map((id, i) => g(id, i === 0 ? 'no' : 'ok', 2, `ws:${encodeURIComponent(WT)}:*`)),
  g(WB_IDS[1], 'no', 3, 'w-daily'),
];

const STATE = JSON.stringify({
  results: [e2, job, e1, whole], practice: [], written, writtenResults: [], drafts: {}, bookmarks: [], settings: {}, course: {},
});

async function page(browser, { state = STATE, width = 1200, mobile = false } = {}) {
  const p = await newPage(browser, { width, height: 900, mobile });
  await p.evaluateOnNewDocument((k, v) => {
    try {
      if (v && !sessionStorage.getItem('__weak')) {
        sessionStorage.setItem('__weak', '1');
        localStorage.setItem(k, v);
      }
    } catch { /* storage blocked */ }
  }, LS_KEY, state);
  return p;
}

const texts = (p, id) => p.$$eval(`[data-testid="${id}"]`, els => els.map(e => e.innerText.trim()));
const rowsOf = async (p, id = 'weak-row') => p.$$eval(`[data-testid="${id}"]`, els => els.map(e => ({
  title: (e.querySelector('[data-testid="weak-title"]') || {}).innerText || '',
  nums: (e.querySelector('[data-testid="weak-nums"]') || {}).innerText || '',
})));
const issues = p => [...p.errors.map(e => 'error: ' + e), ...p.failed.map(f => 'request: ' + f)];
const onPath = (p, path) => decodedPath(p.url()) === BASE_PATH + path || decodedPath(p.url()).endsWith(path);
async function rowButton(p, rowId, index, button) {
  const els = await p.$$(`[data-testid="${rowId}"]`);
  const b = await els[index].$(`[data-testid="${button}"]`);
  await b.evaluate(e => e.scrollIntoView({ block: 'center' }));
  await b.click();
}

async function mcq(browser) {
  const p = await page(browser);
  await openNew(p, 'v3/weak/mcq');
  await p.waitForSelector('[data-testid="weak-row"]', { timeout: 20000 }).catch(() => {});
  const h1 = (await texts(p, 'weak-h1'))[0] || '';
  R.check('mcq: heading and how-it-counts line', h1 === 'Weakness Analyzer: MCQ' && (await texts(p, 'weak-how'))[0]?.includes('Subject Care'), h1);
  const rows = await rowsOf(p);
  const subject = '(C Programming)';
  R.check('mcq: rows sorted by score, subject in brackets (Pointers first, then Operators)',
    rows.length === 2 && rows[0].title === `${PTR} ${subject}` && rows[1].title === `${OPS} ${subject}`, JSON.stringify(rows.map(r => r.title)));
  R.check('mcq: the user\'s example numbers', rows[1]?.nums === '8 wrong of 19 answered (42%) · still wrong 3 · fixed 5', rows[1]?.nums);
  R.check('mcq: Pointers numbers', rows[0]?.nums === '4 wrong of 6 answered (67%) · still wrong 4 · fixed 0', rows[0]?.nums);
  const few = await rowsOf(p, 'weak-few');
  R.check('mcq: Recursion (2 answered) is under "Not enough data yet"', few.length === 1 && few[0].title === `${REC} ${subject}`
    && (await p.evaluate(() => document.body.innerText)).includes('Not enough data yet'), JSON.stringify(few));
  R.check('mcq: footer counts the subtopic with no mistakes (job exam ignored)', (await texts(p, 'weak-clean'))[0] === '1 subtopic with no mistakes', (await texts(p, 'weak-clean')).join());
  R.check('mcq: retake buttons show the still-wrong count', (await texts(p, 'weak-retake')).slice(0, 2).join('|') === 'Retake still-wrong (4)|Retake still-wrong (3)', (await texts(p, 'weak-retake')).join('|'));

  await rowButton(p, 'weak-row', 1, 'weak-show');
  await p.waitForSelector('[data-testid="weak-q"]', { timeout: 15000 }).catch(() => {});
  await settle(p);
  const qs = await p.$$('[data-testid="weak-q"]');
  const answers = await texts(p, 'weak-answer');
  R.check('mcq: "Show questions" lists the 3 still-wrong questions with their answers', qs.length === 3 && answers.length === 3 && answers.every(Boolean), `${qs.length} / ${answers.length}`);
  R.check('mcq: the toggle says "Hide questions" while open', (await texts(p, 'weak-show'))[1] === 'Hide questions', (await texts(p, 'weak-show')).join('|'));

  await rowButton(p, 'weak-row', 1, 'weak-retake');
  await p.waitForFunction(() => location.pathname.endsWith('/exam'), { timeout: 15000 }).catch(() => {});
  const run = JSON.parse((await readKey(p, RUNNING_KEY)) || 'null');
  R.check('mcq: "Retake still-wrong" opens /exam with those 3 questions', onPath(p, '/exam') && run && run.ids.length === 3
    && run.ids.every(id => OPS_IDS.slice(10).includes(id)) && run.title === `Weak: ${OPS} ${subject}`
    && run.scope && run.scope.topic === C && run.scope.sub === OPS, `${p.url()} | ${short(JSON.stringify(run), 200)}`);
  await p.evaluate(k => localStorage.removeItem(k), RUNNING_KEY);

  await openNew(p, 'v3/weak/mcq');
  await clickId(p, 'weak-tab-written');
  await p.waitForSelector('[data-testid="weak-h1"]', { timeout: 15000 });
  await p.waitForFunction(() => location.pathname.endsWith('/v3/weak/written'), { timeout: 10000 }).catch(() => {});
  R.check('mcq: the Written switch opens /v3/weak/written', onPath(p, '/v3/weak/written'), p.url());
  R.check('mcq: no native dialogs', noNativeDialogs(p), p.nativeDialogs.join(' | '));
  R.check('mcq: no page errors or failed requests', !issues(p).length, short(issues(p).join(' | '), 400));
  await p.close();
}

async function writtenPage(browser) {
  const p = await page(browser);
  await openNew(p, 'v3/weak/written');
  await p.waitForSelector('[data-testid="weak-row"]', { timeout: 20000 }).catch(() => {});
  R.check('written: heading', (await texts(p, 'weak-h1'))[0] === 'Weakness Analyzer: Written', (await texts(p, 'weak-h1')).join());
  const rows = await rowsOf(p);
  R.check('written: rows sorted, subject in brackets', rows.length === 2 && rows[0].title === `${WA} (Database)` && rows[1].title === `${WB} (Database)`, JSON.stringify(rows.map(r => r.title)));
  R.check('written: Partly counts half (fractional wrong)', rows[0]?.nums === '2.5 wrong of 6 answered (42%) · still wrong 4 · fixed 0', rows[0]?.nums);
  R.check('written: non-ws grades are not counted', rows[1]?.nums === '1 wrong of 5 answered (20%) · still wrong 1 · fixed 0', rows[1]?.nums);

  await rowButton(p, 'weak-row', 0, 'weak-show');
  await p.waitForSelector('[data-testid="weak-q"]', { timeout: 15000 }).catch(() => {});
  const links = await p.$$eval('[data-testid="weak-q"] a', a => a.map(x => x.getAttribute('href')));
  R.check('written: "Show questions" lists the 4 still-wrong questions with a reading link', links.length === 4 && links.every(h => h.includes('/v3/written/read/')), links.join(' '));

  await rowButton(p, 'weak-row', 0, 'weak-retake');
  await p.waitForFunction(() => /\/v3\/written\/exam$/.test(location.pathname), { timeout: 15000 }).catch(() => {});
  const run = JSON.parse((await readKey(p, WRUNNING_KEY)) || 'null');
  R.check('written: "Retake still-wrong" starts the v3 written exam on those 4', /\/v3\/written\/exam$/.test(decodedPath(p.url()))
    && run && run.ids.length === 4 && run.ids.every(id => WA_IDS.includes(id)) && run.id === wsId(WA), `${p.url()} | ${short(JSON.stringify(run), 200)}`);
  await p.evaluate(k => localStorage.removeItem(k), WRUNNING_KEY);
  R.check('written: no native dialogs', noNativeDialogs(p), p.nativeDialogs.join(' | '));
  R.check('written: no page errors or failed requests', !issues(p).length, short(issues(p).join(' | '), 400));
  await p.close();
}

async function empty(browser) {
  const p = await page(browser, { state: null });
  for (const [kind, care] of [['mcq', '/v3/mcq/care'], ['written', '/v3/written/care']]) {
    await openNew(p, `v3/weak/${kind}`);
    const ok = !!(await p.$('[data-testid="weak-empty"]')) && !(await p.$('[data-testid="weak-row"]'));
    const href = await p.$eval('[data-testid="weak-care"]', a => a.getAttribute('href')).catch(() => '');
    R.check(`empty ${kind}: empty state with a link to Subject Care`, ok && decodeURIComponent(href).endsWith(care), href);
  }
  R.check('empty: no page errors', !issues(p).length, short(issues(p).join(' | '), 400));
  await p.close();
}

/* the home page (/) is the v3 home: its weakness tiles open the analyzers */
async function tiles(browser) {
  const p = await page(browser);
  for (const [tile, path] of [['v3-mcq-weak', '/v3/weak/mcq'], ['v3-w-weak', '/v3/weak/written']]) {
    await openNew(p, '');
    await clickId(p, tile);
    await p.waitForFunction(x => location.pathname.endsWith(x), { timeout: 10000 }, path).catch(() => {});
    await p.waitForSelector('[data-testid="weak-h1"]', { timeout: 15000 }).catch(() => {});
    R.check(`home tile ${tile} opens ${path}`, onPath(p, path) && !!(await p.$('[data-testid="weak-h1"]')), p.url());
  }
  await p.close();
}

async function phone(browser) {
  const p = await page(browser, { width: 390, mobile: true });
  for (const kind of ['mcq', 'written']) {
    await openNew(p, `v3/weak/${kind}`);
    await p.waitForSelector('[data-testid="weak-row"]', { timeout: 20000 }).catch(() => {});
    const over = await p.evaluate(() => {
      const w = document.documentElement.clientWidth;
      return [...document.querySelectorAll('[data-testid="weak-row"], [data-testid="weak-retake"], [data-testid="weak-show"]')]
        .filter(e => e.getBoundingClientRect().right > w + 1).length;
    });
    R.check(`phone ${kind}: rows and buttons fit the screen`, (await p.$$('[data-testid="weak-row"]')).length === 2 && over === 0, `overflowing: ${over}`);
  }
  R.check('phone: no page errors', !issues(p).length, short(issues(p).join(' | '), 400));
  await p.close();
}

const browser = await launch();
try {
  for (const t of [mcq, writtenPage, empty, tiles, phone]) {
    try {
      await t(browser);
    } catch (e) {
      R.check(`${t.name}: ran to the end`, false, short(e && e.stack || e, 400));
    }
  }
} finally {
  await shutdown(browser);
}

process.exit(R.done('v3-weak') ? 1 : 0);
