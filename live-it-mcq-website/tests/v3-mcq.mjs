import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { siteDir } from './server.mjs';
import {
  APP_URL, RUNNING_KEY, clickId, decodedPath, dialogOk, dialogText, launch, newPage, noNativeDialogs, openNew, readKey, reporter, settle,
  short, shutdown, wait,
} from './harness.mjs';

/* v3 MCQ (the main site): Subject Care with the count dialog and the retake loop up to the green tick, the running exam's
   header under the site bar and the path with the timer (desktop and phone, also for a retake from the result page), the
   path (breadcrumbs) on the subtopic and exam pages, cancelling an exam,
   reading mode, job solutions, and the old classic paths redirected into v3. Run: SITE_DIR=<build> PORT=<port> node tests/v3-mcq.mjs */

const R = reporter();
const TOPIC = 'ms-office', SUB = 'MS PowerPoint';
const MIXED = ['c-programming', 'Recursion'];
const bank = JSON.parse(readFileSync(join(siteDir(), 'data/mcq', TOPIC + '.json'), 'utf8'));
const byId = new Map(bank.map(q => [q.id, q]));
const gradable = bank.filter(q => q.sub === SUB && q.answer !== null && q.options.length > 1);
const PER_Q = 36;

const issues = page => [...page.errors.map(e => 'error: ' + e), ...page.failed.map(f => 'request: ' + f)];
const navLabels = p => p.$$eval('[data-testid="navlink"]', a => a.map(x => x.innerText.trim()));
const here = p => decodedPath(p.url());
const at = path => decodedPath(APP_URL + path);
const subPath = (kind, t, s) => `/v3/mcq/${kind}/${t}/${encodeURIComponent(s)}`;
const count = (p, sel) => p.$$eval(sel, l => l.length);

async function waitPath(p, test, timeout = 15000) {
  const end = Date.now() + timeout;
  while (Date.now() < end) {
    if (test(here(p))) return true;
    await wait(150);
  }
  return false;
}

async function running(p) {
  const raw = await readKey(p, RUNNING_KEY);
  return raw ? JSON.parse(raw) : null;
}

async function examCards(p, n) {
  await p.waitForSelector(`[data-testid="q${n - 1}"]`, { timeout: 15000 }).catch(() => {});
  return count(p, '[data-testid^="q"][data-testid$="-opt0"]');
}

async function pickOpt(p, k, i) {
  await clickId(p, `q${k}-opt${i}`);
  await wait(120);
}

/* answer the running exam: plan(q) = option index, or null to leave it blank */
async function answerAll(p, plan) {
  const S = await running(p);
  for (let k = 0; k < S.ids.length; k++) {
    const i = plan(byId.get(S.ids[k]), k);
    if (i !== null) await pickOpt(p, k, i);
  }
  return S;
}

const mmss = t => { const m = /(\d+):(\d\d)/.exec(t || ''); return m ? +m[1] * 60 + +m[2] : NaN; };

/* the path bar: crumb labels, whether each crumb is a link with the site's blue (the same computed color as a navlink) */
async function crumbs(p) {
  await p.waitForSelector('[data-testid="crumbs"] [data-testid="crumb"]', { visible: true, timeout: 15000 }).catch(() => {});
  return p.evaluate(() => {
    const nav = document.querySelector('[data-testid="navlink"]');
    const blue = nav ? getComputedStyle(nav).color : null;
    const list = [...document.querySelectorAll('[data-testid="crumbs"] [data-testid="crumb"]')];
    return {
      blue, labels: list.map(e => e.innerText.trim()),
      links: list.map(e => e.tagName === 'A' && !!e.getAttribute('href')),
      colors: list.map(e => getComputedStyle(e).color),
      hrefs: list.map(e => decodeURIComponent(e.getAttribute('href') || '')),
      current: list.map(e => e.getAttribute('aria-current')),
    };
  });
}

function checkCrumbs(label, c, want) {
  R.check(`${label}: the path is ${want.join(' › ')}`, JSON.stringify(c.labels) === JSON.stringify(want), c.labels.join(' › '));
  R.check(`${label}: every crumb is a link in the site's blue (same as a navlink)`, c.labels.length > 0 && !!c.blue && c.links.every(Boolean)
    && c.colors.every(x => x === c.blue), JSON.stringify({ blue: c.blue, colors: c.colors, links: c.links }));
  R.check(`${label}: only the last crumb is the current page`, c.current.length > 0 && c.current.slice(0, -1).every(x => !x) && c.current[c.current.length - 1] === 'page',
    JSON.stringify(c.current));
}

/* click the crumb with this label; true when the page then shows the path */
async function clickCrumb(p, text, path) {
  const ok = await p.evaluate(t => {
    const el = [...document.querySelectorAll('[data-testid="crumbs"] [data-testid="crumb"]')].find(e => e.innerText.trim() === t);
    if (el) el.click();
    return !!el;
  }, text);
  return ok && waitPath(p, x => x === at(path));
}

/* the running exam's UI: the site bar stays, the path bar under it ends with › Exam, exam-head sits right under the path bar
   (also after scrolling to the bottom), the timer inside it on the right and counting down, no timer in the bottom bar,
   no answered / unanswered filter */
async function examUi(p, label) {
  await p.waitForSelector('[data-testid="exam-head"] [data-testid="timer"]', { visible: true, timeout: 15000 }).catch(() => {});
  const look = () => p.evaluate(() => {
    const q = s => document.querySelector(`[data-testid="${s}"]`);
    const head = q('exam-head'), timer = q('timer'), cr = q('crumbs');
    const h = head && head.getBoundingClientRect(), t = timer && timer.getBoundingClientRect(), c = cr && cr.getBoundingClientRect();
    return {
      top: !!q('top'), head: !!head, headTop: h ? Math.round(h.top) : null, crumbsBottom: c ? Math.round(c.bottom) : null, headW: h ? Math.round(h.width) : 0, vw: innerWidth,
      inHead: !!(head && timer && head.contains(timer)), timerMid: t ? Math.round(t.left + t.width / 2) : null, headMid: h ? Math.round(h.left + h.width / 2) : null,
      timers: document.querySelectorAll('[data-testid="timer"]').length, barTimer: !!document.querySelector('[data-testid="bar"] [data-testid="timer"]'),
      filters: ['exfilter', 'f-all', 'f-answered', 'f-blank'].filter(id => q(id)), text: timer ? timer.innerText : '',
    };
  });
  const under = x => x.headTop !== null && x.crumbsBottom !== null && Math.abs(x.headTop - x.crumbsBottom) <= 2;
  const a = await look();
  R.check(`${label}: the site bar is shown during the exam`, a.top && a.head, JSON.stringify(a));
  R.check(`${label}: exam-head sits right under the path bar, the full width`, under(a) && a.headW >= a.vw - 2, JSON.stringify(a));
  R.check(`${label}: the timer is inside exam-head, in its right half`, a.inHead && a.timerMid > a.headMid, JSON.stringify(a));
  R.check(`${label}: the bottom bar has no timer (only one timer on the page)`, !a.barTimer && a.timers === 1, JSON.stringify(a));
  R.check(`${label}: no answered / unanswered filter`, !a.filters.length, a.filters.join(','));
  R.check(`${label}: the bottom bar keeps count, Submit and Cancel`, !!(await p.$('[data-testid="bar"] [data-testid="count"]'))
    && !!(await p.$('[data-testid="bar"] [data-testid="submit"]')) && !!(await p.$('[data-testid="bar"] [data-testid="cancel"]')));
  const c = await crumbs(p);
  R.check(`${label}: the path ends with › Exam`, c.labels.length > 1 && c.labels[0] === 'Home' && c.labels[c.labels.length - 1] === 'Exam', c.labels.join(' › '));
  R.check(`${label}: every crumb is a blue link`, !!c.blue && c.links.every(Boolean) && c.colors.every(x => x === c.blue), JSON.stringify({ blue: c.blue, colors: c.colors }));
  const scrolled = await p.evaluate(() => {
    let moved = 0;
    window.scrollTo(0, document.documentElement.scrollHeight);
    moved = Math.max(moved, window.scrollY);
    for (const el of document.querySelectorAll('*')) {
      if (el.scrollHeight > el.clientHeight + 20 && /(auto|scroll)/.test(getComputedStyle(el).overflowY)) {
        el.scrollTop = el.scrollHeight;
        moved = Math.max(moved, el.scrollTop);
      }
    }
    return moved;
  });
  await wait(300);
  const b = await look();
  R.check(`${label}: after scrolling to the bottom exam-head has not moved and keeps the timer`, scrolled > 0 && under(b) && b.headTop === a.headTop && b.inHead,
    `scrolled=${scrolled} ${JSON.stringify(b)}`);
  await wait(2300);
  const d = await look();
  R.check(`${label}: the timer counts down`, mmss(d.text) < mmss(a.text), `${a.text} -> ${d.text}`);
}

const SUB_PATH = ['Home', 'MCQ Subject Care', 'MS Office', SUB];

/* the care subtopic page's path: Home › MCQ Subject Care › <Subject> › <Sub>, all blue links; MCQ Subject Care opens the care page */
async function subCrumbs(p, label) {
  checkCrumbs(label, await crumbs(p), SUB_PATH);
  R.check(`${label}: clicking "MCQ Subject Care" opens /v3/mcq/care`, await clickCrumb(p, 'MCQ Subject Care', '/v3/mcq/care'), p.url());
  await p.waitForSelector('[data-testid="subject-tile"]', { timeout: 15000 }).catch(() => {});
  R.check(`${label}: the care page shows its subject tiles`, (await count(p, '[data-testid="subject-tile"]')) > 10);
}

/* the running exam's path: the exam's subtopic scope › Exam; clicking the subject crumb opens that subject */
async function examCrumbs(p, label) {
  checkCrumbs(label, await crumbs(p), [...SUB_PATH, 'Exam']);
  R.check(`${label}: clicking the subject crumb opens /v3/mcq/care/${TOPIC}`, await clickCrumb(p, 'MS Office', `/v3/mcq/care/${TOPIC}`), p.url());
  await p.waitForSelector('[data-testid="sub-tile"]', { timeout: 15000 }).catch(() => {});
  R.check(`${label}: the subject page shows its subtopic tiles`, (await count(p, '[data-testid="sub-tile"]')) > 2);
}

async function submit(p) {
  await clickId(p, 'submit');
  const text = await dialogText(p).catch(() => '');
  await dialogOk(p);
  const ok = await waitPath(p, x => x.startsWith(at('/result/')));
  await settle(p);
  return { ok, text };
}

async function careFlow(browser) {
  const p = await newPage(browser, { seed: ['snapshot'], width: 1280, height: 860 });
  R.check(`fixture: ${TOPIC} / ${SUB} has 3 to 6 gradable questions`, gradable.length >= 3 && gradable.length <= 6, String(gradable.length));

  await openNew(p, 'v3/mcq');
  const links = await navLabels(p);
  R.check('v3 mcq: the bar shows the main links, no v3 badge, no classic link', !(await p.$('[data-testid="logo-badge"]')) && !(await p.$('[data-testid="classic"]'))
    && JSON.stringify(links) === JSON.stringify(['Home', 'MCQ', 'Written', 'Study', 'Search', 'Exam History', 'Profile']), links.join(','));
  R.check('v3 mcq: the hub has Subject Care, Reading mode and Job Solutions',
    !!(await p.$('[data-testid="hub-care"]')) && !!(await p.$('[data-testid="hub-read"]')) && !!(await p.$('[data-testid="hub-jobs"]')));

  const careText = await openNew(p, 'v3/mcq/care');
  const subjects = await count(p, '[data-testid="subject-tile"]');
  R.check('care: subject tiles load (IT and General)', subjects > 10 && careText.includes('IT Subjects') && careText.includes('General'), String(subjects));
  const hrefs = await p.$$eval('a[href]', a => a.map(x => decodeURIComponent(x.getAttribute('href'))));
  R.check('care: subject tiles link to /v3/mcq/care/<topic>', hrefs.some(h => h.endsWith('/v3/mcq/care/' + TOPIC)), short(hrefs.filter(h => h.includes('care')).join(','), 200));

  await openNew(p, `v3/mcq/care/${TOPIC}`);
  const subHrefs = await p.$$eval('a[href]', a => a.map(x => decodeURIComponent(x.getAttribute('href'))));
  R.check('care: subtopic tiles load and link to /v3/mcq/care/<topic>/<sub>', (await count(p, '[data-testid="sub-tile"]')) > 2
    && subHrefs.some(h => h.endsWith(`/v3/mcq/care/${TOPIC}/${SUB}`)) && subHrefs.some(h => h.endsWith(`/v3/mcq/care/${TOPIC}/all`)), short(subHrefs.join(','), 200));

  await openNew(p, subPath('care', TOPIC, SUB).slice(1));
  R.check('care sub: the classic practice list shows', (await count(p, '[data-testid^="q"][data-testid$="-opt0"]')) > 0);
  await subCrumbs(p, 'care sub path (1280)');
  await openNew(p, subPath('care', TOPIC, SUB).slice(1));
  await clickId(p, 'asExam');
  await p.waitForSelector('[data-testid="v3-count"]', { visible: true, timeout: 10000 }).catch(() => {});
  R.check('care sub: "Take an exam with these" opens the count dialog, not the exam', !!(await p.$('[data-testid="v3-count"]')) && here(p) === at(subPath('care', TOPIC, SUB)), p.url());
  await clickId(p, 'v3-count-some');
  await p.waitForSelector('[data-testid="v3-count-n"]', { visible: true, timeout: 5000 });
  await p.click('[data-testid="v3-count-n"]', { clickCount: 3 });
  await p.keyboard.press('Backspace');
  await p.keyboard.type('2');
  await wait(200);
  const time = await p.$eval('[data-testid="v3-count-time"]', e => e.innerText);
  R.check('count dialog: the time is n × the per-question time', time.includes(`2 questions × ${PER_Q} s`), time);
  await clickId(p, 'v3-count-ok');
  await waitPath(p, x => x === at('/exam'));
  const shown = await examCards(p, 2);
  let S = await running(p);
  R.check('exam: "Some, 2" starts an exam of 2 questions', here(p) === at('/exam') && shown === 2 && S && S.ids.length === 2, `${p.url()} cards=${shown}`);
  R.check('exam: the time is 2 × the per-question time', !!S && Math.abs(S.minutes - (2 * PER_Q) / 60) < 1e-9, S && String(S.minutes));
  R.check('exam: it keeps the subtopic scope', !!S && S.scope && S.scope.topic === TOPIC && S.scope.sub === SUB, JSON.stringify(S && S.scope));
  R.check('exam: Cancel is visible', !!(await p.$('[data-testid="cancel"]')));
  await examUi(p, 'exam from "Take an exam with these" (1280)');

  await answerAll(p, (q, k) => (k === 0 ? (q.answer + 1) % q.options.length : null));
  let sub = await submit(p);
  R.check('exam: submit asks in the in-app dialog, then shows the result', sub.ok && /unanswered/.test(sub.text), `${p.url()} | ${short(sub.text, 80)}`);
  await p.waitForSelector('[data-testid="retrycard"]', { timeout: 10000 }).catch(() => {});
  R.check('result: the retake card is there', !!(await p.$('[data-testid="retrycard"]')) && !!(await p.$('[data-testid="retry"]')));

  await clickId(p, 'retry');
  await waitPath(p, x => x === at('/exam'));
  await examCards(p, gradable.length);
  S = await running(p);
  R.check('retake: the exam holds every wrong and untouched question', !!S && S.ids.length === gradable.length, S && String(S.ids.length));
  await examUi(p, 'exam from the retake card (1280)');
  await answerAll(p, q => q.answer);
  sub = await submit(p);
  R.check('retake: submitted', sub.ok, p.url());

  await openNew(p, `v3/mcq/care/${TOPIC}`);
  const ticked = await p.$$eval('[data-testid="sub-tile"]', (l, name) => l.filter(e => e.innerText.includes(name)).map(e => !!e.querySelector('[data-testid="tile-badge"]')), SUB);
  R.check('care: the subtopic tile now shows the green ✓', ticked.length === 1 && ticked[0], JSON.stringify(ticked));

  await openNew(p, subPath('care', TOPIC, SUB).slice(1));
  await clickId(p, 'asExam');
  await p.waitForSelector('[data-testid="v3-count"]', { visible: true, timeout: 10000 }).catch(() => {});
  await clickId(p, 'v3-count-ok');
  await waitPath(p, x => x === at('/exam'));
  await examCards(p, gradable.length);
  await examCrumbs(p, 'exam path (1280)');
  await openNew(p, 'exam');
  await examCards(p, gradable.length);
  R.check('exam path (1280): back on /exam the running exam is still there', here(p) === at('/exam') && !!(await running(p)), p.url());
  await clickId(p, 'cancel');
  const cText = await dialogText(p).catch(() => '');
  await dialogOk(p);
  const back = await waitPath(p, x => x === at(subPath('care', TOPIC, SUB)));
  R.check('cancel: asks "Cancel this exam?" in the in-app dialog', /Cancel this exam\?/.test(cText), short(cText, 80));
  R.check('cancel: goes back to the subtopic the exam came from', back, p.url());
  R.check('cancel: the running exam is dropped', !(await readKey(p, RUNNING_KEY)));

  await openNew(p, 'subjects');
  const moved = await waitPath(p, x => x === at('/v3/mcq/care'));
  R.check('v3: /subjects redirects to /v3/mcq/care', moved, p.url());

  R.check('care flow: no native dialogs', noNativeDialogs(p), p.nativeDialogs.join(' | '));
  R.check('care flow: no page errors or failed requests', !issues(p).length, short(issues(p).join(' | '), 400));
  await p.close();
}

async function readAndJobs(browser) {
  const p = await newPage(browser, { seed: ['snapshot'] });
  await openNew(p, 'v3/mcq/read');
  R.check('read: subject tiles load, without ticks', (await count(p, '[data-testid="subject-tile"]')) > 10 && !(await p.$('[data-testid="tile-badge"]')));
  await openNew(p, `v3/mcq/read/${MIXED[0]}`);
  const rh = await p.$$eval('a[href]', a => a.map(x => decodeURIComponent(x.getAttribute('href'))));
  R.check('read: subtopic tiles link to /v3/mcq/read/<topic>/<sub>', rh.some(h => h.endsWith(`/v3/mcq/read/${MIXED[0]}/${MIXED[1]}`)), short(rh.join(','), 200));

  await openNew(p, subPath('read', ...MIXED).slice(1));
  await p.waitForSelector('[data-testid="q0"]', { timeout: 15000 }).catch(() => {});
  R.check('read: the MCQs show with the answer, no exam button', !!(await p.$('[data-testid="q0"]')) && !!(await p.$('[data-testid="expl"]')) && !(await p.$('[data-testid="asExam"]')));
  R.check('read: options cannot be picked', await p.$eval('[data-testid="q0-opt0"]', e => e.getAttribute('aria-disabled') === 'true' || e.hasAttribute('disabled')).catch(() => false));
  const practice = await count(p, '[data-testid="practice-tag"]');
  R.check('read: a practice question shows its tag when the source is both', practice > 0, String(practice));
  const before = await p.$eval('[data-testid="expl-details"]', e => e.innerText.length).catch(() => -1);
  await clickId(p, 'expl-details-summary');
  await p.waitForFunction(n => { const e = document.querySelector('[data-testid="expl-details"]'); return e && e.innerText.length > n + 40; }, { timeout: 15000 }, before).catch(() => {});
  const after = await p.$eval('[data-testid="expl-details"]', e => e.innerText).catch(() => '');
  R.check('read: the explanation opens with its text', before >= 0 && after.length > before + 40 && !after.includes('No explanation'), short(after, 100));

  await openNew(p, 'v3/mcq/jobs');
  const counts = await p.$$eval('[data-testid="job-count"]', l => l.map(e => e.innerText.trim()));
  R.check('jobs: rows show MCQ counts only', counts.length > 0 && counts.every(c => /^\d+ MCQ$/.test(c)), short(counts.slice(0, 5).join(',')));
  const first = await p.$eval('[data-testid="job-row"] a[href]', a => a.getAttribute('href')).catch(() => '');
  R.check('jobs: a row links to /v3/mcq/job/<name>', decodeURIComponent(first).includes('/v3/mcq/job/'), first);
  await p.$eval('[data-testid="job-row"] a[href]', a => a.click());
  await waitPath(p, x => x.startsWith(at('/v3/mcq/job/')));
  await p.waitForSelector('[data-testid="q0"]', { timeout: 15000 }).catch(() => {});
  R.check('job: the page lists its MCQs', !!(await p.$('[data-testid="q0"]')), p.url());
  if (await p.$('[data-testid="asExam"]')) {
    await clickId(p, 'asExam');
    await p.waitForSelector('[data-testid="v3-count"]', { visible: true, timeout: 10000 }).catch(() => {});
    R.check('job: the exam button opens the count dialog', !!(await p.$('[data-testid="v3-count"]')));
    await clickId(p, 'v3-count-cancel');
  }
  R.check('read/jobs: no native dialogs', noNativeDialogs(p), p.nativeDialogs.join(' | '));
  R.check('read/jobs: no page errors or failed requests', !issues(p).length, short(issues(p).join(' | '), 400));
  await p.close();
}

/* the same exam UI on a phone: an exam from "Take an exam with these", then the retake from the result page */
async function phone(browser) {
  const p = await newPage(browser, { seed: ['snapshot'], width: 390, height: 800, mobile: true });
  await openNew(p, subPath('care', TOPIC, SUB).slice(1));
  await subCrumbs(p, 'phone care sub path (390)');
  await openNew(p, subPath('care', TOPIC, SUB).slice(1));
  await clickId(p, 'asExam');
  await p.waitForSelector('[data-testid="v3-count"]', { visible: true, timeout: 10000 }).catch(() => {});
  await clickId(p, 'v3-count-ok');
  await waitPath(p, x => x === at('/exam'));
  await examCards(p, gradable.length);
  await examUi(p, 'phone exam from "Take an exam with these" (390)');
  await answerAll(p, (q, k) => (k === 0 ? (q.answer + 1) % q.options.length : null));
  const sub = await submit(p);
  await p.waitForSelector('[data-testid="retry"]', { timeout: 10000 }).catch(() => {});
  const retry = await p.$eval('[data-testid="retrycard"]', e => e.innerText).catch(() => '');
  R.check('phone: the result shows "Retake the N wrong & unanswered"', sub.ok && new RegExp(`Retake the ${gradable.length} wrong & unanswered`).test(retry), short(retry, 120));
  await clickId(p, 'retry');
  await waitPath(p, x => x === at('/exam'));
  await examCards(p, gradable.length);
  await examUi(p, 'phone exam from the retake card (390)');
  await examCrumbs(p, 'phone exam path (390)');
  R.check('phone: no native dialogs, no page errors', noNativeDialogs(p) && !issues(p).length, short([...p.nativeDialogs, ...issues(p)].join(' | '), 300));
  await p.close();
}

/* the classic paths are redirected into v3: the old subtopic page opens the v3 one (count dialog, no direct exam), and an
   exam with no subtopic scope (a job exam) cancels to the home page */
async function classicRedirects(browser) {
  const p = await newPage(browser, { seed: ['snapshot'] });
  await openNew(p, `topic/${TOPIC}/${encodeURIComponent(SUB)}`);
  const moved = await waitPath(p, x => x === at(subPath('care', TOPIC, SUB)));
  R.check('classic: /topic/<t>/<s> redirects to /v3/mcq/care/<t>/<s>', moved, p.url());
  await clickId(p, 'asExam');
  await p.waitForSelector('[data-testid="v3-count"]', { visible: true, timeout: 10000 }).catch(() => {});
  R.check('classic: "Take an exam with these" there opens the count dialog, not the exam', !!(await p.$('[data-testid="v3-count"]')) && here(p) !== at('/exam'), p.url());
  await clickId(p, 'v3-count-cancel');

  await openNew(p, 'v3/mcq/jobs');
  await p.$eval('[data-testid="job-row"] a[href]', a => a.click());
  await waitPath(p, x => x.startsWith(at('/v3/mcq/job/')));
  await clickId(p, 'asExam');
  await p.waitForSelector('[data-testid="v3-count"]', { visible: true, timeout: 10000 }).catch(() => {});
  await clickId(p, 'v3-count-ok');
  await waitPath(p, x => x === at('/exam'));
  const S = await running(p);
  R.check('job exam: it has no subtopic scope', !!S && !(S.scope && S.scope.topic), JSON.stringify(S && S.scope));
  await clickId(p, 'cancel');
  await dialogOk(p);
  const home = await waitPath(p, x => x === at('') || x === at('/'));
  await p.waitForSelector('[data-testid="v3-mcq-care"]', { timeout: 15000 }).catch(() => {});
  R.check('job exam: Cancel goes to the home page, the exam dropped', home && !(await readKey(p, RUNNING_KEY)) && !!(await p.$('[data-testid="v3-mcq-care"]')), p.url());
  R.check('classic: no native dialogs, no page errors', noNativeDialogs(p) && !issues(p).length, short([...p.nativeDialogs, ...issues(p)].join(' | '), 300));
  await p.close();
}

const browser = await launch();
let failed = 0;
try {
  await careFlow(browser);
  await readAndJobs(browser);
  await phone(browser);
  await classicRedirects(browser);
  failed = R.done('v3 mcq');
} catch (e) {
  console.error('V3 MCQ CRASHED', e);
  failed = 1;
} finally {
  await shutdown(browser);
}
process.exit(failed ? 1 : 0);
