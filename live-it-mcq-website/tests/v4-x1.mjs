import {
  RUNNING_KEY, LS_KEY, clickId, dialogCancel, dialogOk, dialogText, launch, newPage, noNativeDialogs, readKey, reporter, short, shutdown, wait,
} from './harness.mjs';
import {
  DESKTOP, PHONE, SITE_TITLE, chrome, contrast, count, dataJson, focusRing, h1Count, has, isDarkUi, issues, noHScroll, openV4, pathOf,
  tapTargets, textOf, timerInView,
} from './v4-kit.mjs';
import { readFileSync } from 'node:fs';
import { computeRating, rankOf } from '../src/lib/rating.ts';

/* v4 MCQ exam runner (/v4/exam, registry key exam.run): ExamFrame on phone (52 + 64 px bars, navigator sheet) and desktop
   (sticky panel with timer and navigator), the questions of the running exam from the built data, select and clear,
   jump, Submit with the blank count -> /v4/result/<file>, Cancel -> the v4 twin of cancelExit, auto-submit at 0,
   no running exam -> /v4. Run: SITE_DIR=<build> PORT=8821 node tests/v4-x1.mjs */

const R = reporter();
const RUN = JSON.parse(JSON.parse(readFileSync(new URL('./fixtures/running.json', import.meta.url), 'utf8')).mcq);
const bank = dataJson(`mcq/${RUN.scope.topic}.json`);
const byId = new Map(bank.map(q => [q.id, q]));
const QS = RUN.ids.map(id => byId.get(id));
const N = RUN.ids.length;
const ok = (name, page, extra = []) => R.check(name, !issues(page).length && !extra.length && noNativeDialogs(page), short([...issues(page), ...extra].join(' | '), 300));
const running = async p => { const r = await readKey(p, RUNNING_KEY); return r ? JSON.parse(r) : null; };
const optState = (p, k, i) => p.$eval(`[data-testid="q${k}-opt${i}"]`, e => e.getAttribute('data-state')).catch(() => null);
const results = async p => { const s = await readKey(p, LS_KEY); return s ? (JSON.parse(s).results || []) : []; };

async function waitFor(p, test, timeout = 12000) {
  const end = Date.now() + timeout;
  while (Date.now() < end) { if (await test()) return true; await wait(150); }
  return false;
}

/* the chip must promise what the engine pays: hand in this exam with every answer right, on top of the page's own results and marks */
async function ratingChip(label, p) {
  const st = JSON.parse(await readKey(p, LS_KEY));
  const full = {
    file: 'full-score', exam_title: RUN.title, submitted_at: new Date().toISOString(), score: N * RUN.marks.correct, max_score: N * RUN.marks.correct,
    answers: QS.map(q => ({ id: q.id, topic: q.topic, status: 'correct' })),
  };
  const paid = computeRating([...(st.results || []), full], st.writtenResults || [], st.settings?.cut ?? 50, new Date(), st.memo).byFile.get('full-score');
  const chip = ((await textOf(p, 'exam-rating')) || '').replace(/\s+/g, ' ').trim();
  const want = `Exam rating ${paid.exam} up to +${paid.delta} point${paid.delta === 1 ? '' : 's'}`;
  R.check(`${label}: the rating chip shows the exam rating and the points a full score pays`, chip === want, `${chip} vs ${want}`);
  const color = await p.evaluate(key => {
    const t = [...document.querySelectorAll('[data-testid="exam-rating"] *')].find(e => !e.children.length && e.textContent.startsWith('Exam rating'));
    const rank = getComputedStyle(document.documentElement).getPropertyValue(`--rank-${key}`).trim().split(/\s+/).join(',');
    return { got: t ? (getComputedStyle(t).color.match(/\d+/g) || []).slice(0, 3).join(',') : null, want: rank };
  }, rankOf(paid.exam).key);
  R.check(`${label}: the exam rating has the colour of its rank`, !!color.want && color.got === color.want, JSON.stringify(color));
}

async function common(label, p) {
  R.check(`${label}: one H1 (the exam title)`, (await h1Count(p)) === 1 && (await textOf(p, 'v4-h1')) === RUN.title, await textOf(p, 'v4-h1'));
  R.check(`${label}: the document title ends with the site title`, (await p.title()).endsWith(SITE_TITLE), await p.title());
  R.check(`${label}: no sideways scroll`, await noHScroll(p));
  const small = await tapTargets(p);
  R.check(`${label}: tap targets at least 44 px`, !small.length, small.join(', '));
  R.check(`${label}: no tabs or side navigation (focus route)`, !(await has(p, 'v4-tabbar')) && !(await has(p, 'v4-sidenav')));
  R.check(`${label}: exam-head, cancel, timer, count, submit are there`,
    (await Promise.all(['exam-head', 'cancel', 'timer', 'count', 'submit'].map(id => has(p, id)))).every(Boolean));
  const cards = await count(p, '[data-testid^="q"][data-testid$="-opt0"]');
  R.check(`${label}: ${N} question cards, as many as the running exam's ids`, cards === N, String(cards));
  const opts = await count(p, '[data-testid^="q0-opt"]');
  R.check(`${label}: the first card has the options of its question in data/mcq`, opts === QS[0].options.length, `${opts} vs ${QS[0].options.length}`);
  const info = await textOf(p, 'exam-info');
  R.check(`${label}: info line (${N} questions, ${RUN.minutes} min, marks)`,
    !!info && info.includes(`${N} questions`) && info.includes(`${RUN.minutes} min`) && info.includes(`Correct +${RUN.marks.correct}`) && info.includes(`Wrong ${RUN.marks.wrong}`), info);
  await ratingChip(label, p);
}

async function phone(browser) {
  const p = await newPage(browser, { seed: ['snapshot', 'running'], ...PHONE });
  await openV4(p, 'exam');
  await p.waitForSelector('[data-testid="q0-opt0"]', { timeout: 15000 }).catch(() => {});
  await common('phone', p);
  const c = await chrome(p);
  R.check('phone: exam bars 52 + 64 px, together at most 116 px', c.examTop === 52 && c.examBottom === 64 && c.examTop + c.examBottom <= 116, JSON.stringify(c));
  R.check('phone: count reads "Questions 0/N"', (await textOf(p, 'count')) === `Questions 0/${N}`, await textOf(p, 'count'));

  await clickId(p, 'q0-opt1'); await wait(200);
  let S = await running(p);
  R.check('phone: tapping an option selects it (data-state sel) and saves it in the running exam',
    (await optState(p, 0, 1)) === 'sel' && S && S.answers[RUN.ids[0]] === 1, JSON.stringify(S && S.answers));
  R.check('phone: count reads "Questions 1/N"', (await textOf(p, 'count')) === `Questions 1/${N}`, await textOf(p, 'count'));
  await clickId(p, 'q0-opt1'); await wait(200);
  S = await running(p);
  R.check('phone: tapping the same option again clears it', (await optState(p, 0, 1)) === 'none' && S && S.answers[RUN.ids[0]] === undefined);
  await clickId(p, 'q0-opt0'); await wait(200);

  await clickId(p, 'count'); await wait(400);
  R.check('phone: "Questions" opens the navigator sheet with one cell per question',
    await has(p, 'v4-navsheet') && (await count(p, '[data-testid^="qnav-"]')) === N);
  const green = await p.$eval('[data-testid="qnav-0"]', e => getComputedStyle(e).backgroundColor !== getComputedStyle(document.querySelector('[data-testid="qnav-1"]')).backgroundColor).catch(() => false);
  R.check('phone: the answered question is marked in the navigator', green);
  await clickId(p, `qnav-${N - 1}`); await wait(700);
  const inView = await p.$eval(`[data-testid="q${N - 1}"]`, e => { const b = e.getBoundingClientRect(); return b.top < window.innerHeight && b.bottom > 0; }).catch(() => false);
  R.check('phone: a navigator cell closes the sheet and scrolls to its question', !(await has(p, 'v4-navsheet-body')) && inView);
  R.check('phone: the timer is in view after scrolling to the end', await timerInView(p));

  await clickId(p, 'cancel');
  const t = await dialogText(p).catch(() => '');
  R.check('phone: Cancel asks "Cancel this exam?"', t.includes('Cancel this exam?'), short(t));
  await dialogCancel(p); await wait(200);
  R.check('phone: "Keep going" keeps the exam', !!(await running(p)) && pathOf(p) === '/v4/exam', pathOf(p));
  await clickId(p, 'cancel');
  await dialogOk(p);
  const want = `/v4/mcq/care/${RUN.scope.topic}`;
  await waitFor(p, async () => pathOf(p).startsWith(want));
  R.check(`phone: confirming the cancel drops the exam and goes back to its scope (${want}...)`, pathOf(p).startsWith(want) && !(await running(p)), pathOf(p));
  ok('phone: no errors, no native dialogs', p);
  await p.close();
}

async function desktop(browser) {
  const p = await newPage(browser, { seed: ['snapshot', 'running'], ...DESKTOP });
  await openV4(p, 'exam');
  await p.waitForSelector('[data-testid="q0-opt0"]', { timeout: 15000 }).catch(() => {});
  await common('desktop', p);
  R.check('desktop: the side panel holds the timer, the navigator and Submit',
    await has(p, 'v4-exam-panel') && (await p.$$eval('[data-testid="v4-exam-panel"] [data-testid^="qnav-"]', l => l.length)) === N
    && !!(await p.$('[data-testid="v4-exam-panel"] [data-testid="submit"]')));
  for (const width of [1024, DESKTOP.width, 1600]) {
    await p.setViewport({ width, height: DESKTOP.height }); await wait(300);
    const b = await p.evaluate(() => {
      const r = s => { const e = document.querySelector(s); return e && e.getBoundingClientRect(); };
      const m = r('#v4-main'), s = r('[data-testid="v4-exam-panel"]');
      return m && s && { main: Math.round(m.width), panel: Math.round(s.width), total: Math.round(s.right - m.left), right: Math.round(s.right) };
    });
    const room = Math.min(width, 1280) - 48;   // the grid width without its two 24 px gutters; 20 px spare for a scrollbar
    R.check(`desktop ${width}: questions and the 300 px panel fill the grid width`, !!b && b.panel === 300 && b.total <= room && b.total >= room - 20
      && b.main === b.total - 324 && b.right <= width, JSON.stringify(b));
  }
  await p.setViewport({ ...DESKTOP }); await wait(300);
  R.check('desktop: the timer is in view after scrolling to the end', await timerInView(p));
  const submitVisible = await p.$eval('[data-testid="submit"]', e => { const b = e.getBoundingClientRect(); return b.top >= 0 && b.bottom <= window.innerHeight; }).catch(() => false);
  R.check('desktop: Submit stays in view after scrolling (sticky panel)', submitVisible);
  const navVisible = await p.$eval('[data-testid="qnav-0"]', e => { const b = e.getBoundingClientRect(); return b.top >= 0 && b.bottom <= window.innerHeight; }).catch(() => false);
  R.check('desktop: the navigator stays visible after scrolling (sticky panel)', navVisible);
  const misses = await focusRing(p, 6);
  R.check('desktop: keyboard focus shows a ring', !misses.length, misses.join(', '));

  const before = (await results(p)).length;
  await clickId(p, 'q0-opt0'); await wait(200);
  await clickId(p, 'qnav-1'); await wait(300);
  await clickId(p, 'submit');
  const t = await dialogText(p).catch(() => '');
  const blank = N - 1;
  R.check(`desktop: Submit asks "Submit the exam?" with ${blank} unanswered`, t.includes('Submit the exam?') && t.includes(`${blank} question${blank === 1 ? '' : 's'} still unanswered`), short(t));
  await dialogOk(p);
  await waitFor(p, async () => pathOf(p).startsWith('/v4/result/'));
  const after = await results(p);
  const last = after[after.length - 1];
  R.check('desktop: the result is saved and /v4/result/<file> opens', pathOf(p).startsWith('/v4/result/') && after.length === before + 1 && !(await running(p))
    && !!last && pathOf(p) === `/v4/result/${last.file}`, `${pathOf(p)} ${after.length}/${before}`);
  R.check('desktop: the saved result has the answered question and the right title', !!last && last.exam_title === RUN.title && last.answers.length === N
    && last.answers.filter(a => a.status !== 'skipped').length === 1 && !last.auto_submitted);
  ok('desktop: no errors, no native dialogs', p);
  await p.close();
}

async function autoSubmit(browser) {
  const p = await newPage(browser, { seed: ['snapshot'], ...PHONE });
  await openV4(p, '');
  await p.evaluate((k, v) => { const o = JSON.parse(v); o.startedAt = Date.now() - o.minutes * 60000 - 2000; localStorage.setItem(k, JSON.stringify(o)); }, RUNNING_KEY, JSON.stringify(RUN));
  await openV4(p, 'exam');
  await waitFor(p, async () => pathOf(p).startsWith('/v4/result/'));
  const last = (await results(p)).pop();
  R.check('auto-submit: an exam whose time ran out is submitted and its v4 result opens', pathOf(p).startsWith('/v4/result/') && !!last && last.auto_submitted === true && !(await running(p)), pathOf(p));
  ok('auto-submit: no errors', p);
  await p.close();
}

async function none(browser) {
  const p = await newPage(browser, { seed: ['snapshot'], ...PHONE });
  await openV4(p, 'exam');
  await waitFor(p, async () => pathOf(p) === '/v4');
  R.check('no running exam: /v4/exam goes to the v4 home', pathOf(p) === '/v4', pathOf(p));
  ok('no running exam: no errors', p);
  await p.close();
}

async function dark(browser) {
  const p = await newPage(browser, { seed: ['snapshot', 'running', 'dark'], ...PHONE });
  await openV4(p, 'exam');
  await p.waitForSelector('[data-testid="q0-opt0"]', { timeout: 15000 }).catch(() => {});
  R.check('dark: the exam is dark', await isDarkUi(p));
  const bad = await contrast(p, ['[data-testid="exam-head"] [dir="auto"]', '[data-testid="exam-info"]', '[data-testid="exam-hint"]', '[data-testid="exam-rating"] [dir="auto"]', '[data-testid="count"] [dir="auto"]']);
  R.check('dark: header, rating, info, hint and count text pass AA', !bad.length, bad.join(' ; '));
  const kit = await contrast(p, ['[data-testid="v4-exam-bottom"] [data-testid="submit"] [dir="auto"]']);
  if (kit.length) R.warn('dark: the kit primary Btn (Submit) is below AA (kit/Btn.tsx, foundation)', kit.join(' ; '));
  R.check('dark: no sideways scroll', await noHScroll(p));
  ok('dark: no errors', p);
  await p.close();
}

const browser = await launch();
try {
  for (const t of [phone, desktop, autoSubmit, none, dark]) {
    try { await t(browser); } catch (e) { R.check(`${t.name}: ran to the end`, false, short(e && e.stack || e, 400)); }
  }
} finally {
  await shutdown(browser);
}
process.exit(R.done('v4-x1') ? 1 : 0);
