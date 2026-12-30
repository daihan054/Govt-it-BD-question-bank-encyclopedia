import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { siteDir } from './server.mjs';
import {
  LS_KEY, RUNNING_KEY, clickId, dialogOk, dialogText, launch, newPage, noNativeDialogs, readKey, reporter, settle,
  short, shutdown, wait,
} from './harness.mjs';
import { DESKTOP, PHONE, count, dataJson, focusRing, h1Count, has, isDarkUi, issues, noHScroll, openV4, pathOf, tapTargets, textOf } from './v4-kit.mjs';

/* v4 MCQ hub and Subject Care (agent M1): the hub's four segments, the subject list (IT / General, counts and statuses
   from index.json), the subject page (All questions + subtopics, the x/y meter), the subtopic practice page (tap an option
   to see the answer, pager, count sheet, the retake of the wrong and unanswered, the exam-history delete in the ⋯ sheet),
   and the tree tick after a full exam: subtopic ✓; the question-source setting (lists, counts, meters and ticks count only
   the chosen source, and an exam on the hidden source ticks nothing). Phone 390 and desktop 1280, dark mode.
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

const pool = dataJson('pool.json');
const SRC = ['previous', 'practice'];
/* a subtopic with gradable questions of both sources, for the source-setting checks */
const [CT, CS] = (() => {
  for (const [t, subs] of Object.entries(pool)) for (const [s, pair] of Object.entries(subs)) if (pair[0].length && pair[1].length && !/[/%#?]/.test(s)) return [t, s];
  return [null, null];
})();
const ctIdx = CT && index.mcq.topics.find(t => t.topic === CT);
const scopedResult = (topic, sub, id, at) => ({
  exam_id: 'custom', exam_title: `${topic} — ${sub}`, submitted_at: at, time_used_sec: 10, time_limit_sec: 60, auto_submitted: false,
  marks: { correct: 1, wrong: -0.25 }, score: 1, max_score: 1, correct: 1, wrong: 0, skipped: 0,
  answers: [{ id, n: 1, topic, chosen: 0, correct_idx: 0, status: 'correct', q: 'q', options: ['a', 'b'] }],
  scope: { topic, sub }, file: `custom_src_${id}.json`,
});
const srcState = (src, results) => JSON.stringify({ results, practice: [], written: [], writtenResults: [], drafts: {}, bookmarks: [], settings: { questionSource: src }, course: {} });
async function srcPage(browser, value) {
  const p = await newPage(browser, DESKTOP);
  await p.evaluateOnNewDocument((k, v) => {
    try {
      if (sessionStorage.getItem('__m1_src')) return;
      sessionStorage.setItem('__m1_src', '1');
      localStorage.setItem(k, v);
    } catch { /* storage blocked */ }
  }, LS_KEY, value);
  return p;
}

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

/* desktop widths: the header is two rows (title + actions, breadcrumbs + source chip) even with the longest subtopic name,
   the lists use columns, and nothing leaves its card from 1024 to 1920 */
async function wide(browser) {
  const p = await newPage(browser, { seed: ['snapshot'], ...DESKTOP });
  const long = index.mcq.topics.flatMap(t => t.subs.filter(s => both(s.e) > 0 && !/[/%#?]/.test(s.sub)).map(s => ({ t: t.topic, s: s.sub })))
    .sort((a, b) => b.s.length - a.s.length)[0];
  const columns = id => p.$$eval(`[data-testid="${id}"]`, l => new Set(l.map(e => Math.round(e.getBoundingClientRect().left))).size);
  for (const width of [1024, 1280, 1525, 1920]) {
    await p.setViewport({ ...DESKTOP, width, height: 900 });
    for (const [name, path] of [['short', subPath], ['long', `mcq/care/${long.t}/${encodeURIComponent(long.s)}`]]) {
      await openV4(p, path);
      await p.waitForSelector('[data-testid="asExam"]', { visible: true, timeout: 15000 }).catch(() => {});
      await p.waitForSelector('[data-testid="q0"]', { timeout: 15000 }).catch(() => {});
      const g = await p.evaluate(() => {
        const r = id => {
          const b = document.querySelector(`[data-testid="${id}"]`)?.getBoundingClientRect();
          return b && { l: b.left, r: b.right, t: b.top, b: b.bottom, w: b.width };
        };
        return { head: r('v4-header'), h1: r('v4-h1'), exam: r('asExam'), crumbs: r('crumbs'), chip: r('v4-src-mcq'), card: r('q0'), more: r('care-more') || r('asExam') };
      });
      const all = Object.values(g).every(Boolean);
      const mid = r => (r.t + r.b) / 2;
      R.check(`${width} ${name} title: the exam button (then ⋯) is on the title's row, at the right edge, not over the title`, all && Math.abs(mid(g.exam) - mid(g.h1)) <= 2
        && g.exam.l >= g.h1.r && Math.abs(g.more.r - g.head.r) <= 2, JSON.stringify(g));
      if (name === 'short') R.check(`${width}: the source chip shares the breadcrumb row`, all && Math.abs(mid(g.chip) - mid(g.crumbs)) <= 2 && g.chip.l >= g.crumbs.r, JSON.stringify(g));
      R.check(`${width} ${name} title: the question card fills the content width, up to 1120 px`, all && g.card.w <= 1120
        && g.card.w >= Math.min(1060, width - 340), String(g.card && g.card.w));
      R.check(`${width} ${name} title: no sideways scroll`, await noHScroll(p));
    }
    for (const [path, id, min, max] of [['mcq/care', 'subject-tile', 2, 3], [`mcq/care/${TOPIC}`, 'sub-tile', width >= 1280 ? 2 : 1, 2]]) {
      await openV4(p, path);
      await p.waitForSelector(`[data-testid="${id}"]`, { timeout: 15000 }).catch(() => {});
      const n = await columns(id);
      R.check(`${width} ${path}: ${min} to ${max} columns, no sideways scroll`, n >= min && n <= max && (await noHScroll(p)), String(n));
    }
  }
  ok('desktop widths: no errors', p);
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

/* with "previous" or "practice": the subject and subtopic rows, their counts and meters hold only that source, and a
   correct exam answer on the other source marks nothing started; with "both" the same exam shows the % */
async function source(browser) {
  if (!CT) { R.warn('source: no subtopic with gradable questions of both sources'); return; }
  const row = (p, id, name) => p.$$eval(`[data-testid="${id}"]`, (l, name) => l.filter(e => e.innerText.split('\n').some(x => x.trim() === name))
    .map(e => ({ text: e.innerText, state: e.querySelector('[data-testid$="-status"]')?.dataset.state })), name);
  for (const [k, src] of SRC.entries()) {
    const subjects = index.mcq.topics.filter(t => t.subs.some(x => x.n[k] > 0));
    const examable = index.mcq.topics.filter(t => t.subs.some(x => x.e[k] > 0)).length;
    const subs = ctIdx.subs.filter(x => x.n[k] > 0).length;
    const need = ctIdx.subs.filter(x => x.e[k] > 0).length;
    const topicN = ctIdx.subs.reduce((a, x) => a + x.n[k], 0);
    const subN = ctIdx.subs.find(x => x.sub === CS).n[k];
    const other = pool[CT][CS][1 - k][0];
    const p = await srcPage(browser, srcState(src, [scopedResult(CT, CS, other, '2026-12-01T10:00:00.000Z')]));
    await openV4(p, 'mcq/care');
    await p.waitForSelector('[data-testid="subject-tile"]', { timeout: 15000 }).catch(() => {});
    await p.waitForSelector('[data-testid="care-progress"]', { timeout: 15000 }).catch(() => {});
    R.check(`source ${src} care: one row per subject with ${src} questions (${subjects.length})`, (await count(p, '[data-testid="subject-tile"]')) === subjects.length,
      String(await count(p, '[data-testid="subject-tile"]')));
    const meter = await textOf(p, 'care-progress');
    R.check(`source ${src} care: "0 / ${examable} subjects complete"`, !!meter && meter.includes(`0 / ${examable} subjects complete`), String(meter));
    const mine = await p.$$eval('[data-testid="subject-tile"]', (l, t) => l.filter(e => (e.closest('a')?.getAttribute('href') || '').endsWith('/v4/mcq/care/' + t))
      .map(e => ({ text: e.innerText, state: e.querySelector('[data-testid="subject-tile-status"]')?.dataset.state })), CT);
    R.check(`source ${src} care: ${CT} says ${topicN} questions and the ${SRC[1 - k]} exam leaves it Not started`,
      mine.length === 1 && mine[0].text.includes(`${topicN} question`) && mine[0].state === 'none', JSON.stringify(mine));
    await openV4(p, `mcq/care/${CT}`);
    await p.waitForSelector('[data-testid="sub-tile"]', { timeout: 15000 }).catch(() => {});
    await p.waitForSelector('[data-testid="topic-progress"]', { timeout: 15000 }).catch(() => {});
    R.check(`source ${src} subject: one row per subtopic with ${src} questions (${subs}), All questions says ${topicN}`,
      (await count(p, '[data-testid="sub-tile"]')) === subs && ((await textOf(p, 'tile-all')) || '').includes(`${topicN} question`),
      `${await count(p, '[data-testid="sub-tile"]')} ${await textOf(p, 'tile-all')}`);
    R.check(`source ${src} subject: the meter counts ${need} examable subtopics`, ((await textOf(p, 'topic-progress')) || '').includes(`0/${need} subtopics`),
      String(await textOf(p, 'topic-progress')));
    const sr = await row(p, 'sub-tile', CS);
    R.check(`source ${src} subject: ${CS} says ${subN} questions, Not started, no "correct in exams" note`,
      sr.length === 1 && sr[0].text.includes(`${subN} question`) && sr[0].state === 'none' && !/correct in exams/.test(sr[0].text), JSON.stringify(sr));
    R.check(`source ${src} subject: All questions is Not started`, (await p.$eval('[data-testid="tile-all-status"]', e => e.dataset.state).catch(() => null)) === 'none');
    await openV4(p, `mcq/care/${CT}/${encodeURIComponent(CS)}`);
    await p.waitForSelector('[data-testid="practice-count"]', { timeout: 15000 }).catch(() => {});
    await p.waitForSelector('[data-testid="cover-meter"]', { timeout: 10000 }).catch(() => {});
    const g = pool[CT][CS][k].length;
    const pills = JSON.parse(readFileSync(join(siteDir(), 'data/mcq', CT + '.json'), 'utf8')).filter(q => q.sub === CS && q.source === src).slice(0, 20)
      .reduce((a, q) => a + (q.source === 'practice' && q.tag ? q.tag.split('], [').length : 0), 0);
    R.check(`source ${src} sub: ${subN} questions listed, ${pills} practice set pills`, ((await textOf(p, 'practice-count')) || '').startsWith(`${subN} question`)
      && (await count(p, '[data-testid="q0"]')) === 1 && (await count(p, '[data-testid="practice-tag"]')) === pills,
      `${await textOf(p, 'practice-count')} | ${await count(p, '[data-testid="practice-tag"]')}`);
    R.check(`source ${src} sub: coverage "Answered 0/${g}" and the retake holds the ${g} ${src} questions, not the ${SRC[1 - k]} one`,
      ((await textOf(p, 'cover-meter')) || '').includes(`Answered 0/${g} questions`) && ((await textOf(p, 'leftNote')) || '').includes(`${g} not answered yet`)
      && !/wrong/.test((await textOf(p, 'leftNote')) || ''), `${await textOf(p, 'cover-meter')} | ${await textOf(p, 'leftNote')}`);
    ok(`source ${src}: no errors, failed requests or native dialogs`, p);
    await p.close();
  }
  const p = await srcPage(browser, srcState('both', [scopedResult(CT, CS, pool[CT][CS][1][0], '2026-12-01T10:00:00.000Z')]));
  await openV4(p, `mcq/care/${CT}`);
  await p.waitForSelector('[data-testid="sub-tile"]', { timeout: 15000 }).catch(() => {});
  await wait(800);
  const sr = await row(p, 'sub-tile', CS);
  R.check(`source both: the same practice exam shows ${CS} started (%)`, sr.length === 1 && sr[0].state === 'partial', JSON.stringify(sr));
  await p.close();
}

/* an "All questions" exam (scope sub '') whose answers on one subtopic are all wrong starts that subtopic (0%), the subject,
   and the Subject Care section on the hub: the tiles agree with the subtopic page's "x wrong" card */
const [AT, AS] = (() => {
  for (const t of index.mcq.topics) {
    const subs = t.subs.filter(s => s.e[0] > 0 && !/[/%#?]/.test(s.sub));
    if (subs.length >= 2 && pool[t.topic]) return [t.topic, subs[0].sub];
  }
  return [null, null];
})();
/* a subject with no practice questions, for the empty state under the practice source */
const NO_PRACTICE = index.mcq.topics.find(t => t.subs.some(s => s.n[0] > 0) && t.subs.every(s => s.n[1] === 0));
const rowOf = (p, id, name) => p.$$eval(`[data-testid="${id}"]`, (l, name) => l.filter(e => e.innerText.split('\n').some(x => x.trim() === name))
  .map(e => ({ text: e.innerText, state: e.querySelector('[data-testid$="-status"]')?.dataset.state })), name);
async function allExamStarts(browser) {
  if (!AT) { R.check('all-questions exam: a subject with two examable subtopics exists', false); return; }
  const ids = pool[AT][AS][0];
  const r = {
    ...scopedResult(AT, '', ids[0], '2026-12-02T10:00:00.000Z'), exam_title: `${AT} — All questions`, correct: 0, wrong: ids.length, score: -0.25 * ids.length,
    answers: ids.map((id, n) => ({ id, n: n + 1, topic: AT, chosen: 0, correct_idx: 1, status: 'wrong', q: 'q', options: ['a', 'b'] })), file: 'custom_all_wrong.json',
  };
  const p = await srcPage(browser, srcState('previous', [r]));
  await openV4(p, `mcq/care/${AT}`);
  await p.waitForSelector('[data-testid="sub-tile"]', { timeout: 15000 }).catch(() => {});
  await wait(800);
  const sr = await rowOf(p, 'sub-tile', AS);
  R.check(`all-questions exam: ${AS}, all answered wrong there, reads started (0%), not Not started`,
    sr.length === 1 && sr[0].state === 'partial' && /\b0%/.test(sr[0].text), JSON.stringify(sr));
  await openV4(p, `mcq/care/${AT}/${encodeURIComponent(AS)}`);
  await p.waitForSelector('[data-testid="leftNote"]', { timeout: 10000 }).catch(() => {});
  R.check(`all-questions exam: the ${AS} page lists the ${ids.length} wrong`, ((await textOf(p, 'leftNote')) || '').includes(`${ids.length} wrong`), String(await textOf(p, 'leftNote')));
  await openV4(p, 'mcq');
  await p.waitForSelector('[data-testid="hub-care-status"]', { timeout: 15000 }).catch(() => {});
  await wait(800);
  const hub = await p.$eval('[data-testid="hub-care-status"]', e => e.dataset.state).catch(() => null);
  R.check('all-questions exam: the hub Subject Care row reads started, as its subject does', hub === 'partial', String(hub));
  ok('all-questions exam: no errors', p);
  await p.close();

  if (!NO_PRACTICE) return;
  const q = await srcPage(browser, srcState('practice', []));
  await openV4(q, `mcq/care/${NO_PRACTICE.topic}`);
  await q.waitForSelector('[data-testid="care-empty"]', { timeout: 15000 }).catch(() => {});
  R.check(`practice source: ${NO_PRACTICE.topic} (no practice questions) shows an empty state, not a 0-question "All questions" row`,
    (await has(q, 'care-empty')) && !(await has(q, 'tile-all')), String(await textOf(q, 'care-empty')));
  await openV4(q, 'mcq/care/no-such-subject');
  await q.waitForSelector('[data-testid="care-empty"]', { timeout: 15000 }).catch(() => {});
  R.check('an unknown subject shows the empty state', (await has(q, 'care-empty')) && !(await has(q, 'tile-all')));
  ok('practice source empty subject: no errors', q);
  await q.close();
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
  await wide(browser);
  await phone(browser);
  await source(browser);
  await allExamStarts(browser);
  await dark(browser);
  failed = R.done('v4 m1');
} catch (e) {
  console.error('V4 M1 CRASHED', e);
  failed = 1;
} finally {
  await shutdown(browser);
}
process.exit(failed ? 1 : 0);
