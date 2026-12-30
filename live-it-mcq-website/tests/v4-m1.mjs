import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { siteDir } from './server.mjs';
import {
  RUNNING_KEY, clickId, dialogOk, dialogText, launch, newPage, noNativeDialogs, readKey, reporter, settle,
  short, shutdown, wait,
} from './harness.mjs';
import { DESKTOP, PHONE, count, dataJson, focusRing, h1Count, has, isDarkUi, issues, noHScroll, openV4, pathOf, tapTargets, textOf } from './v4-kit.mjs';

/* v4 MCQ hub and Subject Care (agent M1): the hub's four segments, the subject list (IT / General, counts and statuses
   from index.json), the subject page (All questions + subtopics, the x/y meter), the subtopic practice page (tap an option
   to see the answer, pager, count sheet, the retake of the wrong and unanswered, the exam-history delete in the ⋯ sheet),
   and the tree tick after a full exam: subtopic ✓. Phone 390 and desktop 1280, dark mode.
   Run: SITE_DIR=<build> PORT=8823 node tests/v4-m1.mjs */

const R = reporter();
const TOPIC = 'ms-office', SUB = 'MS PowerPoint';
const index = dataJson('index.json');
const bank = JSON.parse(readFileSync(join(siteDir(), 'data/mcq', TOPIC + '.json'), 'utf8'));
const subQs = bank.filter(q => q.sub === SUB);
const gradable = subQs.filter(q => q.answer !== null && q.options.length > 1);
const both = pair => pair[0] + pair[1];
const topics = index.mcq.topics.map(t => ({ ...t, n: t.subs.reduce((a, s) => a + both(s.n), 0) })).filter(t => t.n > 0);
const general = topics.filter(t => t.general).length;
const examable = topics.filter(t => t.subs.some(s => both(s.e) > 0)).length;
const msTopic = index.mcq.topics.find(t => t.topic === TOPIC);
const msSubs = msTopic.subs.filter(s => both(s.n) > 0).length;
const msNeed = msTopic.subs.filter(s => both(s.e) > 0).length;
const subPath = `mcq/care/${TOPIC}/${encodeURIComponent(SUB)}`;

const ok = (name, p) => R.check(name, !issues(p).length && noNativeDialogs(p), short([...issues(p), ...p.nativeDialogs].join(' | '), 300));
async function waitPath(p, test, timeout = 15000) {
  const end = Date.now() + timeout;
  while (Date.now() < end) { if (test(pathOf(p))) return true; await wait(150); }
  return false;
}
const statuses = (p, id) => p.$$eval(`[data-testid="${id}-status"]`, l => l.map(e => ({ state: e.dataset.state, label: e.getAttribute('aria-label') })));

async function layout(p, label) {
  R.check(`${label}: one H1`, (await h1Count(p)) === 1, String(await h1Count(p)));
  R.check(`${label}: no sideways scroll`, await noHScroll(p));
  const small = await tapTargets(p);
  R.check(`${label}: tap targets are at least 44x44`, !small.length, small.slice(0, 6).join(', '));
}

async function lists(p, label) {
  await openV4(p, 'mcq');
  await p.waitForSelector('[data-testid="v4-mcq-hub"]', { timeout: 15000 }).catch(() => {});
  R.check(`${label} hub: H1 "MCQ" and the five sections (with Custom Exam) as rows, like the Written hub`, (await textOf(p, 'v4-h1')) === 'MCQ'
    && (await count(p, '[data-testid="v4-mcq-hub"] [role="link"][data-testid^="hub-"]')) === 5 && !(await has(p, 'v4-mcq-modes')));
  await layout(p, `${label} hub`);
  await p.$eval('[data-testid="hub-read"]', e => e.click());
  R.check(`${label} hub: the Reading mode row opens /v4/mcq/read`, await waitPath(p, x => x === '/v4/mcq/read'), pathOf(p));

  await openV4(p, 'mcq/care');
  await p.waitForSelector('[data-testid="subject-tile"]', { timeout: 15000 }).catch(() => {});
  R.check(`${label} care: one row per subject with questions (index.json)`, (await count(p, '[data-testid="subject-tile"]')) === topics.length,
    `${await count(p, '[data-testid="subject-tile"]')} vs ${topics.length}`);
  R.check(`${label} care: General group holds the general subjects`, (await count(p, '[data-testid="care-general"] [data-testid="subject-tile"]')) === general);
  const st = await statuses(p, 'subject-tile');
  R.check(`${label} care: every subject row has a labelled status badge`, st.length === topics.length && st.every(s => s.label && s.state));
  const h = await p.$$eval('[data-testid="subject-tile"]', l => Math.min(...l.map(e => e.getBoundingClientRect().height)));
  R.check(`${label} care: rows are at least 56 px and whole-row links`, h >= 56
    && (await p.$$eval('[data-testid="subject-tile"]', l => l.every(e => e.closest('a') || e.tagName === 'A'))), String(h));
  const meter = await textOf(p, 'care-progress');
  R.check(`${label} care: "x / y subjects complete", y from index.json`, !!meter && meter.includes(`/ ${examable} subjects complete`), String(meter));
  await layout(p, `${label} care`);

  await openV4(p, 'mcq/care');
  await p.waitForSelector('[data-testid="subject-tile"]', { timeout: 15000 }).catch(() => {});
  R.check(`${label} care: H1 and subject rows`, (await textOf(p, 'v4-h1')) === 'MCQ · Subject Care' && (await count(p, '[data-testid="subject-tile"]')) === topics.length);
  const href = await p.$$eval('[data-testid="subject-tile"]', l => l.map(e => (e.closest('a') || e).getAttribute('href')));
  R.check(`${label} care: rows link to /v4/mcq/care/<topic>`, href.some(h => h && h.endsWith(`/v4/mcq/care/${TOPIC}`)), short(href.slice(0, 3).join(',')));

  await openV4(p, `mcq/care/${TOPIC}`);
  await p.waitForSelector('[data-testid="sub-tile"]', { timeout: 15000 }).catch(() => {});
  R.check(`${label} subject: "All questions" plus one row per subtopic`, await has(p, 'tile-all') && (await count(p, '[data-testid="sub-tile"]')) === msSubs,
    `${await count(p, '[data-testid="sub-tile"]')} vs ${msSubs}`);
  const tp = await textOf(p, 'topic-progress');
  R.check(`${label} subject: the meter counts the examable subtopics`, !!tp && tp.includes(`/${msNeed} subtopics fully covered in exams`), String(tp));
  await layout(p, `${label} subject`);
}

async function practice(p, label) {
  await openV4(p, subPath);
  await p.waitForSelector('[data-testid="q0"]', { timeout: 15000 }).catch(() => {});
  const c = await textOf(p, 'practice-count');
  R.check(`${label} sub: question count from the bank`, !!c && c.startsWith(`${subQs.length} question`), String(c));
  R.check(`${label} sub: questions shown, pager for more than 20`, (await count(p, '[data-testid^="q"][data-testid$="-opt0"]')) === Math.min(20, subQs.length)
    && (subQs.length > 20) === (await has(p, 'pageno')));
  const pills = subQs.slice(0, 20).reduce((a, q) => a + (q.exams || []).length, 0);
  R.check(`${label} sub: every question shows its exam tags before an answer, as on Written (${pills})`, pills > 0
    && (await count(p, '[data-testid="exam-tag"]')) === pills && !(await has(p, 'answer')), String(await count(p, '[data-testid="exam-tag"]')));
  const prac = subQs.slice(0, 20).reduce((a, q) => a + (q.source === 'practice' && q.tag ? q.tag.split('], [').length : 0), 0);
  R.check(`${label} sub: every practice question shows its source tag (${prac})`, (await count(p, '[data-testid="practice-tag"]')) === prac,
    String(await count(p, '[data-testid="practice-tag"]')));
  {
    /* a subject with practice questions: its first page shows a 📘 source pill on each one, and 📝 exam pills on the rest */
    const db = JSON.parse(readFileSync(join(siteDir(), 'data/mcq', 'algorithm.json'), 'utf8')).filter(q => q.sub === 'Complexity & Analysis').slice(0, 20);
    const want = db.reduce((a, q) => a + (q.source === 'practice' && q.tag ? q.tag.split('], [').length : 0), 0);
    const wantEx = db.reduce((a, q) => a + (q.exams || []).length, 0);
    await openV4(p, `mcq/care/algorithm/${encodeURIComponent('Complexity & Analysis')}`);
    await p.waitForSelector('[data-testid="q0"]', { timeout: 15000 }).catch(() => {});
    const got = [await count(p, '[data-testid="practice-tag"]'), await count(p, '[data-testid="exam-tag"]')];
    R.check(`${label} mixed subtopic: practice and exam pills from the data (${want}, ${wantEx})`, want > 0 && got[0] === want && got[1] === wantEx, String(got));
    await openV4(p, subPath);
    await p.waitForSelector('[data-testid="q0"]', { timeout: 15000 }).catch(() => {});
  }
  const k = await p.$$eval('[data-testid^="q"][data-testid$="-opt0"]', l => l.findIndex(e => e.getAttribute('role') === 'button'));
  if (k >= 0) {
    await clickId(p, `q${k}-opt0`);
    await wait(250);
    const states = await p.$$eval(`[data-testid^="q${k}-opt"]`, l => l.map(e => e.dataset.state));
    R.check(`${label} sub: a tap shows the answer at once (right / wrong marked)`, states.includes('right'), states.join(','));
    R.check(`${label} sub: then the options are locked`, (await p.$eval(`[data-testid="q${k}-opt0"]`, e => e.getAttribute('role'))) !== 'button');
  }
  await layout(p, `${label} sub`);
  const where = await p.$eval('[data-testid="asExam"]', e => (e.closest('[data-testid="v4-header"]') ? 'header'
    : e.closest('[data-testid="v4-sticky"]') ? 'sticky' : 'other')).catch(() => 'missing');
  R.check(`${label} sub: "Take an exam with these" sits ${label === 'desktop' ? 'top right in the header' : 'in the sticky bottom bar'}`,
    where === (label === 'desktop' ? 'header' : 'sticky'), where);
  await clickId(p, 'asExam');
  await p.waitForSelector('[data-testid="v4-count"]', { visible: true, timeout: 8000 }).catch(() => {});
  R.check(`${label} sub: "Take an exam with these" opens the count sheet`, await has(p, 'v4-count-ok'));
  await clickId(p, 'v4-count-cancel');
  await wait(300);
}

async function flow(browser) {
  const p = await newPage(browser, { seed: ['snapshot'], ...DESKTOP });
  R.check(`fixture: ${TOPIC} / ${SUB} has 3 to 6 gradable questions`, gradable.length >= 3 && gradable.length <= 6, String(gradable.length));
  await lists(p, 'desktop');
  await practice(p, 'desktop');

  await clickId(p, 'asExam');
  await p.waitForSelector('[data-testid="v4-count-some"]', { visible: true, timeout: 8000 }).catch(() => {});
  await clickId(p, 'v4-count-some');
  await p.waitForSelector('[data-testid="v4-count-n"]', { visible: true, timeout: 5000 }).catch(() => {});
  await p.focus('[data-testid="v4-count-n"]');
  for (let i = 0; i < 4; i++) await p.keyboard.press('Backspace');
  await p.keyboard.type('2');
  await wait(150);
  await clickId(p, 'v4-count-ok');
  const went = await waitPath(p, x => x === '/v4/exam');
  const S = JSON.parse((await readKey(p, RUNNING_KEY)) || 'null');
  R.check('count sheet: "Some, 2" starts a 2-question exam on /v4/exam with the subtopic scope', went && !!S && S.ids.length === 2
    && S.scope && S.scope.topic === TOPIC && S.scope.sub === SUB, `${pathOf(p)} ${S && S.ids.length}`);
  await p.evaluate(k => localStorage.removeItem(k), RUNNING_KEY);

  /* the full exam to the tick, through the v4 exam (every v3 path now redirects to its /v4 twin) */
  await openV4(p, subPath);
  await p.waitForSelector('[data-testid="asExam"]', { visible: true, timeout: 15000 }).catch(() => {});
  await clickId(p, 'asExam');
  await p.waitForSelector('[data-testid="v4-count"]', { visible: true, timeout: 10000 }).catch(() => {});
  await clickId(p, 'v4-count-ok');
  const ex = await waitPath(p, x => x === '/v4/exam');
  await p.waitForSelector(`[data-testid="q${gradable.length - 1}-opt0"]`, { timeout: 15000 }).catch(() => {});
  const run = JSON.parse((await readKey(p, RUNNING_KEY)) || 'null');
  const byId = new Map(bank.map(q => [q.id, q]));
  for (let i = 0; run && i < run.ids.length; i++) { await clickId(p, `q${i}-opt${byId.get(run.ids[i]).answer}`); await wait(80); }
  await clickId(p, 'submit');
  await dialogText(p).catch(() => '');
  await dialogOk(p).catch(() => {});
  await waitPath(p, x => x.startsWith('/v4/result/'));
  await settle(p);
  R.check('tick loop: the v4 exam of every question ran and was submitted', ex && !!run && pathOf(p).startsWith('/v4/result/'), p.url());

  await openV4(p, `mcq/care/${TOPIC}`);
  await p.waitForSelector('[data-testid="sub-tile"]', { timeout: 15000 }).catch(() => {});
  await wait(500);
  const row = await p.$$eval('[data-testid="sub-tile"]', (l, name) => l.filter(e => e.innerText.includes(name))
    .map(e => e.querySelector('[data-testid="sub-tile-status"]')?.dataset.state), SUB);
  R.check('tick loop: the subtopic row now shows the green ✓', row.length === 1 && row[0] === 'done', JSON.stringify(row));

  await openV4(p, subPath);
  await p.waitForSelector('[data-testid="scopehist"]', { timeout: 15000 }).catch(() => {});
  R.check('sub: the coverage card is green with every question answered correctly', (await textOf(p, 'cover-meter') || '').includes('✓ Answered all'),
    String(await textOf(p, 'cover-meter')));
  R.check('sub: the exam-history delete sits in the ⋯ sheet', await has(p, 'care-more'));
  await clickId(p, 'care-more');
  await p.waitForSelector('[data-testid="delScope"]', { visible: true, timeout: 8000 }).catch(() => {});
  await clickId(p, 'delScope');
  const t = await dialogText(p).catch(() => '');
  await dialogOk(p).catch(() => {});
  await wait(800);
  R.check('sub: delete asks in the in-app dialog and clears the history', /Delete exam history\?/.test(t) && !(await has(p, 'care-more')), short(t, 80));
  const misses = await focusRing(p, 6);
  R.check('desktop: focus ring on every tabbed element', !misses.length, misses.join(', '));
  ok('desktop: no errors, failed requests or native dialogs', p);
  await p.close();
}

async function phone(browser) {
  const p = await newPage(browser, { seed: ['snapshot'], ...PHONE });
  await lists(p, 'phone');
  await practice(p, 'phone');
  const sticky = await p.$eval('[data-testid="v4-sticky"]', e => getComputedStyle(e).position).catch(() => '');
  R.check('phone sub: "Take an exam with these" sits in the sticky bar', sticky === 'sticky', sticky);
  ok('phone: no errors, failed requests or native dialogs', p);
  await p.close();
}

async function dark(browser) {
  const p = await newPage(browser, { seed: ['snapshot', 'dark'], ...PHONE });
  for (const path of ['mcq', `mcq/care/${TOPIC}`, subPath]) {
    await openV4(p, path);
    await wait(400);
    R.check(`dark ${path}: dark theme, one H1, no sideways scroll`, (await isDarkUi(p)) && (await h1Count(p)) === 1 && (await noHScroll(p)));
  }
  ok('dark: no errors', p);
  await p.close();
}

const browser = await launch();
let failed = 0;
try {
  await flow(browser);
  await phone(browser);
  await dark(browser);
  failed = R.done('v4 m1');
} catch (e) {
  console.error('V4 M1 CRASHED', e);
  failed = 1;
} finally {
  await shutdown(browser);
}
process.exit(failed ? 1 : 0);
