import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  clickId, decodedPath, dialogCancel, dialogOk, dialogText, launch, LS_KEY, newPage, noNativeDialogs, openNew, readKey, reporter, settle, short,
  shutdown, wait, WRUNNING_KEY,
} from './harness.mjs';
import { BASE_PATH, siteDir } from './server.mjs';

/* The v3 written exam runner (/v3/written/exam): paper with timer and photo slots, upload without timer, then AI marking
   one question at a time, with the model replaced by window.__LIVEMCQ_AI_FAKE__ (honoured only on test hosts).
   While it runs the site bar and the path bar stay, and the exam header sits right under the path bar outside the page's
   scroll view, with the timer on its right (paper) or "Time used" (upload, mark), on a desktop and on a phone.
   No request may reach Google. */

const R = reporter();
const FIXTURE = fileURLToPath(new URL('./fixtures/khata.jpg', import.meta.url));
const TOPIC = 'database';
const SUB = 'NoSQL, NewSQL & Modern Databases';
const EXAM_ID = 'ws:' + encodeURIComponent(TOPIC) + ':' + encodeURIComponent(SUB);
const RUN_KEY = 'livemcq-v3-wexam';
const EVIL = ' <img src=https://x onerror="window.__pwned=1"> <script>window.__pwned=1</script> <a href="https://evil.example/">click</a>';

const REPLY = {
  readable: 'yes',
  transcription: 'NoSQL databases store data without fixed tables.',
  rubric: [
    { point: 'Definition', max: 4, awarded: 3, status: 'partial', evidence: 'without fixed tables' },
    { point: 'Differences', max: 4, awarded: 3, status: 'partial', evidence: 'schema' },
    { point: 'Comparison table', max: 2, awarded: 1, status: 'missing', evidence: '' },
  ],
  marks_awarded: 7,
  full_marks: 10,
  marks_reason: 'Main points are there but the comparison is thin.' + EVIL,
  relevance: 'On the question.',
  structure: 'No conclusion.',
  data_refs: 'Name real systems such as MongoDB.',
  three_changes: ['Add a comparison table', 'Give examples', 'Add a conclusion'],
  red_ink: [],
  page_marks: [],
  missing_points: ['Comparison table' + EVIL, 'CAP theorem'],
  improved_answer: 'A NoSQL database ...',
  confidence: 0.7,
  flags: [],
};

const IDS = JSON.parse(readFileSync(join(siteDir(), 'data', 'written', `${TOPIC}.json`), 'utf8')).filter(q => q.sub === SUB).slice(0, 2).map(q => q.id);
if (IDS.length !== 2) throw new Error(`need 2 questions in ${TOPIC} / ${SUB}, found ${IDS.length}`);
const underCrumbs = b => b.head && b.crumbsBottom !== null && Math.abs(b.top - b.crumbsBottom) <= 2;

const RUNNING = { id: EXAM_ID, title: `Written: Database › ${SUB}`, minutes: 18, marks: 10, ids: IDS, startedAt: 0 };
const CARE_PATH = ['Home', 'Written Subject Care', 'Database', SUB];
const EXAM_PATH = [...CARE_PATH, 'Written exam'];

async function examPage(browser, fake, { seed = true, width = 420, height = 900, mobile = true } = {}) {
  const p = await newPage(browser, { seed: ['snapshot'], width, height, mobile });
  p.google = [];
  await p.setRequestInterception(true);
  p.on('request', r => {
    if (/(^https?:\/\/[^/]*googleapis\.com)|recaptcha/i.test(r.url())) {
      p.google.push(r.url());
      r.abort().catch(() => {});
    } else r.continue().catch(() => {});
  });
  await p.evaluateOnNewDocument(f => {
    const calls = [];
    window.__callTimes = [];
    calls.push = function push(x) {
      window.__callTimes.push(Date.now());
      return Array.prototype.push.call(this, x);
    };
    window.__LIVEMCQ_AI_FAKE__ = Object.assign({ calls }, f);
  }, { signedIn: true, config: { enabled: true }, reply: REPLY, ...fake });
  if (seed) {
    await p.evaluateOnNewDocument(run => {
      try {
        if (window.top !== window) return;
        if (sessionStorage.getItem('__wseed')) return;
        sessionStorage.setItem('__wseed', '1');
        localStorage.setItem('livemcq-written-running', JSON.stringify({ ...run, startedAt: Date.now() }));
      } catch { /* storage blocked */ }
    }, RUNNING);
  }
  return p;
}

const text = (p, id) => p.$eval(`[data-testid="${id}"]`, e => e.innerText.trim()).catch(() => '');
const has = async (p, id) => !!(await p.$(`[data-testid="${id}"]`));
const until = (p, id, timeout = 20000) => p.waitForSelector(`[data-testid="${id}"]`, { visible: true, timeout }).then(() => true, () => false);
const calls = p => p.evaluate(() => window.__LIVEMCQ_AI_FAKE__.calls.length);
const idbCount = p => p.evaluate(() => new Promise(res => {
  const r = indexedDB.open('livemcq-photos');
  r.onsuccess = () => {
    const db = r.result;
    if (!db.objectStoreNames.contains('pages')) { db.close(); return res(0); }
    const c = db.transaction('pages').objectStore('pages').count();
    c.onsuccess = () => { db.close(); res(c.result); };
    c.onerror = () => { db.close(); res(-1); };
  };
  r.onerror = () => res(-1);
}));

async function addPhoto(p, i) {
  if (!(await has(p, `v3x-file-${i}`))) await clickId(p, `v3x-photo-${i}`);
  const input = await p.waitForSelector(`[data-testid="v3x-file-${i}"]`, { timeout: 15000 });
  await input.uploadFile(FIXTURE);
  return until(p, `v3x-thumb-${i}-0`);
}

async function toUpload(p) {
  await clickId(p, 'v3x-submit');
  await dialogOk(p);
  return until(p, 'v3x-upload');
}

async function finish(p) {
  if (await has(p, 'v3x-consent')) await clickId(p, 'v3x-consent');
  await clickId(p, 'v3x-finish');
  return until(p, 'v3x-mark');
}

const secsOf = t => {
  const m = /^(\d+):(\d{2})$/.exec(t);
  return m ? Number(m[1]) * 60 + Number(m[2]) : NaN;
};

/* the path bar's links: their labels, and which one is marked as the current page */
const crumbs = p => p.$$eval('[data-testid="crumbs"] [data-testid="crumb"]', els => els.map(e => e.innerText.trim())).catch(() => []);
const crumbCurrent = p => p.$$eval('[data-testid="crumbs"] [data-testid="crumb"]', els => els.map(e => e.getAttribute('aria-current'))).catch(() => []);
const same = (a, b) => a.length === b.length && a.every((x, i) => x === b[i]);

/* click the path bar link with this label */
async function clickCrumb(p, label) {
  const ok = await p.$$eval('[data-testid="crumbs"] [data-testid="crumb"]', (els, l) => {
    const e = els.find(x => x.innerText.trim() === l);
    if (e) e.click();
    return !!e;
  }, label);
  if (!ok) throw new Error(`no crumb "${label}"`);
}

/* where the exam header and its timer are, where the path bar ends, and whether the site bar or a bottom-bar timer is on the page */
const headBox = p => p.evaluate(() => {
  const head = document.querySelector('[data-testid="exam-head"]');
  const crumbs = document.querySelector('[data-testid="crumbs"]');
  const timer = document.querySelector('[data-testid="timer"]');
  const r = head && head.getBoundingClientRect();
  const t = timer && timer.getBoundingClientRect();
  return {
    head: !!head, top: r ? r.top : null, width: r ? r.width : null, vw: window.innerWidth,
    crumbsBottom: crumbs ? crumbs.getBoundingClientRect().bottom : null,
    headText: head ? head.innerText.trim() : '', bar: !!document.querySelector('[data-testid="top"]'),
    timerInHead: !!(head && timer && head.contains(timer)), timerVisible: !!(t && t.width > 0 && t.height > 0),
    timerLeft: t ? t.left : null, timerRight: t ? t.right : null,
    barTimer: !!document.querySelector('[data-testid="bar"] [data-testid="timer"]'),
  };
});

/* scroll the page to its end, whether the window or the page's own scroll view scrolls; returns how far it moved */
async function toBottom(p) {
  const moved = await p.evaluate(() => {
    const els = [document.scrollingElement, ...document.querySelectorAll('div')].filter(e => {
      if (e.scrollHeight <= e.clientHeight + 20) return false;
      if (e === document.scrollingElement) return true;
      return /(auto|scroll)/.test(getComputedStyle(e).overflowY);
    });
    let most = 0;
    for (const e of els) {
      const before = e.scrollTop;
      e.scrollTop = e.scrollHeight;
      most = Math.max(most, e.scrollTop - before);
    }
    return most;
  });
  await wait(400);
  return moved;
}

function common(p, name) {
  R.check(`${name}: no request went to Google`, !p.google.length, p.google.join(' '));
  R.check(`${name}: no native dialogs`, noNativeDialogs(p), p.nativeDialogs.join(' | '));
  R.check(`${name}: no page errors`, !p.errors.length, short(p.errors.join(' | '), 300));
}

async function main(browser) {
  const p = await examPage(browser, { delayMs: 300 });
  await openNew(p, 'v3/written/exam');
  R.check('main: the paper phase shows', await until(p, 'v3x-paper'), short(await p.evaluate(() => document.body.innerText), 200));
  R.check('main: the paper has a timer', await has(p, 'timer'), await text(p, 'timer'));
  R.check('main: each question has a photo slot button', (await has(p, 'v3x-photo-0')) && (await has(p, 'v3x-photo-1')));
  R.check('main: the privacy note shows', /stay on this device/.test(await text(p, 'v3x-privacy')), await text(p, 'v3x-privacy'));
  R.check('main: a photo is added to Q1', await addPhoto(p, 0));
  const src = await p.$eval('[data-testid="v3x-thumb-0-0"] img', e => e.getAttribute('src')).catch(() => '');
  R.check('main: the thumbnail is a data: JPEG', src.startsWith('data:image/jpeg;base64,'), src.slice(0, 40));

  await p.reload({ waitUntil: 'domcontentloaded' });
  await settle(p);
  R.check('main: after a reload the photo is still there', await until(p, 'v3x-thumb-0-0'));
  R.check('main: after a reload it is still the paper phase', await has(p, 'v3x-paper'));
  R.check('main: one page is in IndexedDB', (await idbCount(p)) === 1, String(await idbCount(p)));

  R.check('main: submit goes to the upload phase', await toUpload(p));
  R.check('main: the upload phase has no timer', !(await has(p, 'timer')));
  R.check('main: the upload phase shows both questions with slots', (await has(p, 'v3x-slot-0')) && (await has(p, 'v3x-slot-1')));
  R.check('main: Q1 keeps its photo', await has(p, 'v3x-thumb-0-0'));

  R.check('main: finish goes to the mark phase', await finish(p));
  R.check('main: Q1 gets AI marks', await until(p, 'v3x-marks-0'), await text(p, 'v3x-mark'));
  await wait(1500);
  R.check('main: exactly one AI call (Q2 has no photo)', (await calls(p)) === 1, String(await calls(p)));
  R.check('main: the marks are 7 / 10', (await text(p, 'v3x-marks-0')) === '7 / 10', await text(p, 'v3x-marks-0'));
  R.check('main: progress says 1/1 marked', (await text(p, 'v3x-progress')) === '1/1 marked', await text(p, 'v3x-progress'));
  const miss = await text(p, 'v3x-miss-0');
  R.check('main: what was missing shows', /Comparison table/.test(miss) && /CAP theorem/.test(miss), miss);
  R.check('main: Q2 says it has no photo', await has(p, 'v3x-nophoto-1'));
  await clickId(p, 'v3x-model-0-summary');
  await wait(500);
  R.check('main: the model answer opens', (await text(p, 'v3x-model-0')).length > 40, short(await text(p, 'v3x-model-0'), 80));
  await clickId(p, 'v3x-feedback-0-summary');
  R.check('main: the full AI feedback shows the result card', await until(p, 'ai-result', 10000));
  R.check('main: the paper analysis shows', await has(p, 'v3x-analysis'), short(await text(p, 'v3x-analysis'), 120));
  const safe = await p.evaluate(() => {
    const root = document.querySelector('[data-testid="v3x-q-0"]');
    const imgs = [...root.querySelectorAll('img')].map(i => i.getAttribute('src') || '');
    return {
      links: root.querySelectorAll('a[href^="https://evil"]').length, scripts: root.querySelectorAll('script').length,
      foreign: imgs.filter(s => s.startsWith('https://x')).length, pwned: window.__pwned === 1,
      literal: root.innerText.includes('<img src=https://x'),
    };
  });
  R.check('main: AI text stays plain text', !safe.links && !safe.scripts && !safe.foreign && !safe.pwned && safe.literal, JSON.stringify(safe));

  await p.type('[data-testid="v3x-own-0"]', '8');
  await wait(300);
  R.check('main: own marks override the AI marks', (await text(p, 'v3x-total')).startsWith('Total 8 / 20'), await text(p, 'v3x-total'));
  R.check('main: the AI marks stay visible', (await text(p, 'v3x-marks-0')) === '7 / 10' && (await has(p, 'v3x-overridden-0')));

  const before = JSON.parse(await readKey(p, LS_KEY)).written.length;
  await clickId(p, 'v3x-save');
  await p.waitForFunction(() => location.pathname.includes('/wresult/'), { timeout: 15000 }).catch(() => {});
  await settle(p);
  R.check('main: save opens the written result', decodedPath(p.url()).includes('/wresult/'), p.url());
  const state = JSON.parse(await readKey(p, LS_KEY));
  const res = state.writtenResults[state.writtenResults.length - 1];
  R.check('main: the result has 8 for Q1 with the AI summary, 0 for Q2',
    !!res && res.exam_id === EXAM_ID && res.answers[0].got === 8 && res.answers[0].ai && res.answers[0].ai.got === 7 && res.answers[1].got === 0 && !res.answers[1].ai,
    short(JSON.stringify(res && res.answers.map(a => [a.got, a.grade, a.ai && a.ai.got])), 200));
  const events = state.written.slice(before);
  R.check('main: one grade event, for Q1 only', events.length === 1 && events[0].id === IDS[0] && events[0].exam === EXAM_ID && events[0].grade === 'ok' && !!events[0].ai,
    short(JSON.stringify(events), 300));
  R.check('main: the result page shows the next-exam card with 1 unread', await until(p, 'wretrycard', 15000) && /1 unread|1 not read yet/.test(await text(p, 'wretrycard')),
    await text(p, 'wretrycard'));
  R.check('main: the running exam and runner state are cleared', !(await readKey(p, WRUNNING_KEY)) && !(await readKey(p, RUN_KEY)));
  R.check('main: no photo is left in IndexedDB', (await idbCount(p)) === 0, String(await idbCount(p)));
  common(p, 'main');
  await p.close();
}

async function dailyQuota(browser) {
  const p = await examPage(browser, { error: 'daily_quota' });
  await openNew(p, 'v3/written/exam');
  await addPhoto(p, 0);
  await toUpload(p);
  await finish(p);
  R.check('daily quota: the runner stops and offers to mark later', await until(p, 'v3x-later'), await text(p, 'v3x-mark'));
  R.check('daily quota: "Mark later with AI" and "Mark it myself"',
    /Mark later with AI/.test(await text(p, 'v3x-later-btn')) && /Mark it myself/.test(await text(p, 'v3x-self-btn')));
  await wait(500);
  R.check('daily quota: one call, not retried', (await calls(p)) === 1, String(await calls(p)));
  await p.evaluateOnNewDocument(() => { delete window.__LIVEMCQ_AI_FAKE__.error; });
  await p.reload({ waitUntil: 'domcontentloaded' });
  await settle(p);
  R.check('daily quota: a reload resumes in the mark phase', await until(p, 'v3x-mark'));
  R.check('daily quota: the kept photo is marked once the quota is back', await until(p, 'v3x-marks-0'), await text(p, 'v3x-mark'));
  R.check('daily quota: progress 1/1', (await text(p, 'v3x-progress')) === '1/1 marked', await text(p, 'v3x-progress'));
  common(p, 'daily quota');
  await p.close();
}

async function unreadable(browser) {
  const p = await examPage(browser, { error: 'unreadable', failTimes: 1, delayMs: 600 });
  await openNew(p, 'v3/written/exam');
  await addPhoto(p, 0);
  await addPhoto(p, 1);
  await toUpload(p);
  await finish(p);
  R.check('unreadable: Q2 is marked', await until(p, 'v3x-marks-1', 30000), await text(p, 'v3x-mark'));
  R.check('unreadable: Q1 is flagged', await has(p, 'v3x-flag-0') && /cannot be read/.test(await text(p, 'v3x-flag-0')), await text(p, 'v3x-q-0'));
  const t = await p.evaluate(() => window.__callTimes.slice());
  R.check('unreadable: two calls, never two in flight', t.length === 2 && t[1] - t[0] >= 600, JSON.stringify(t.map(x => x - t[0])));
  R.check('unreadable: progress 1/2', (await text(p, 'v3x-progress')) === '1/2 marked', await text(p, 'v3x-progress'));
  await clickId(p, 'v3x-send-0');
  R.check('unreadable: re-sending Q1 marks it', await until(p, 'v3x-marks-0', 30000), await text(p, 'v3x-q-0'));
  const sent = await p.evaluate(() => window.__LIVEMCQ_AI_FAKE__.calls.map(c => c.question));
  R.check('unreadable: only Q1 was sent again', sent.length === 3 && sent[2] === sent[0] && sent[1] !== sent[0], String(sent.length));
  R.check('unreadable: progress 2/2', (await text(p, 'v3x-progress')) === '2/2 marked', await text(p, 'v3x-progress'));
  common(p, 'unreadable');
  await p.close();
}

async function busy(browser) {
  const p = await examPage(browser, { error: 'busy', failTimes: 1, retryMs: 2500 });
  await openNew(p, 'v3/written/exam');
  await addPhoto(p, 0);
  await toUpload(p);
  await finish(p);
  await until(p, 'v3x-retry', 10000);
  const note = await text(p, 'v3x-retry');
  R.check('busy: a retry note with a countdown', /busy/.test(note) && /retrying by itself in \d+ s/.test(note), note);
  R.check('busy: the retry gives the result', await until(p, 'v3x-marks-0', 15000), await text(p, 'v3x-mark'));
  R.check('busy: one failed call and one retry', (await calls(p)) === 2, String(await calls(p)));
  common(p, 'busy');
  await p.close();
}

async function cancel(browser) {
  const p = await examPage(browser, {});
  await openNew(p, 'v3/written/exam');
  await addPhoto(p, 0);
  await toUpload(p);
  await clickId(p, 'v3x-cancel');
  const msg = await dialogText(p).catch(() => '');
  R.check('cancel: the in-app dialog asks', /Cancel this exam\?/.test(msg) && /Nothing will be saved/.test(msg), msg);
  await dialogOk(p);
  await p.waitForFunction(() => !location.pathname.endsWith('/written/exam'), { timeout: 10000 }).catch(() => {});
  await settle(p);
  const path = decodedPath(p.url());
  R.check('cancel: back to the subtopic page', path.endsWith(`/v3/written/care/${TOPIC}/${SUB}`), path);
  R.check('cancel: the running exam and runner state are cleared', !(await readKey(p, WRUNNING_KEY)) && !(await readKey(p, RUN_KEY)));
  R.check('cancel: the photos are gone', (await idbCount(p)) === 0, String(await idbCount(p)));
  common(p, 'cancel');
  await p.close();
}

async function idle(browser) {
  const p = await examPage(browser, {}, { seed: false });
  await openNew(p, 'v3/written/exam');
  await p.waitForFunction(() => !location.pathname.endsWith('/written/exam'), { timeout: 10000 }).catch(() => {});
  R.check('no exam: the page goes home', decodedPath(p.url()) === BASE_PATH, p.url());
  R.check('no exam: no page errors', !p.errors.length, short(p.errors.join(' | '), 300));
  await p.close();
}

/* the site bar, the path bar and the exam header right under it in every phase, on a desktop and on a phone, Cancel in
   the paper and mark phases, and the path bar's subject link on the subtopic page Cancel leads back to */
async function layout(browser) {
  for (const [name, width, height, mobile] of [['desktop', 1280, 860, false], ['phone', 390, 800, true]]) {
    const n = `layout ${name}`;
    const p = await examPage(browser, {}, { width, height, mobile });
    await openNew(p, 'v3/written/exam');
    R.check(`${n}: the paper phase shows`, await until(p, 'v3x-paper'));
    await clickId(p, 'v3x-photo-0');
    await clickId(p, 'v3x-photo-1');
    await wait(300);
    let b = await headBox(p);
    R.check(`${n}: the site bar stays on the page`, b.bar);
    R.check(`${n}: the exam header sits right under the path bar`, underCrumbs(b), JSON.stringify(b));
    const path = await crumbs(p);
    R.check(`${n}: the path bar shows the exam's subtopic and "Written exam"`, same(path, EXAM_PATH), path.join(' › '));
    const cur = await crumbCurrent(p);
    R.check(`${n}: only the last step is the current page`, cur.length === EXAM_PATH.length && cur.every((c, i) => (c === 'page') === (i === cur.length - 1)),
      JSON.stringify(cur));
    const top0 = b.top;
    R.check(`${n}: the header shows the exam title`, (await text(p, 'exam-head-title')).startsWith('Written:'), await text(p, 'exam-head-title'));
    R.check(`${n}: the timer is in the header, in its right half`,
      b.timerInHead && b.timerVisible && b.timerLeft >= b.vw / 2 && b.timerRight <= b.vw + 1, JSON.stringify(b));
    R.check(`${n}: the bottom bar has no timer`, !b.barTimer && (await has(p, 'v3x-submit')) && (await has(p, 'v3x-cancel')));
    const t0 = await text(p, 'timer');
    await wait(2300);
    const t1 = await text(p, 'timer');
    R.check(`${n}: the timer counts down from 18:00`, secsOf(t0) <= 18 * 60 && secsOf(t0) > 17 * 60 && secsOf(t1) < secsOf(t0), `${t0} -> ${t1}`);
    R.check(`${n}: photos added to both answers`, (await addPhoto(p, 0)) && (await addPhoto(p, 1)));
    const y = await toBottom(p);
    b = await headBox(p);
    R.check(`${n}: the paper scrolls`, y > 0, String(y));
    R.check(`${n}: after scrolling to the bottom the header and timer have not moved`,
      Math.abs(b.top - top0) <= 1 && underCrumbs(b) && b.timerInHead && b.timerVisible, JSON.stringify(b));

    await clickId(p, 'v3x-cancel');
    await dialogText(p).catch(() => '');
    await dialogCancel(p);
    await wait(300);
    R.check(`${n}: Cancel on the paper, then "Keep going", stays on the paper`,
      (await has(p, 'v3x-paper')) && !!(await readKey(p, WRUNNING_KEY)) && (await has(p, 'timer')));

    R.check(`${n}: submit goes to the upload phase`, await toUpload(p));
    b = await headBox(p);
    R.check(`${n}: upload: the header under the path bar shows "Time used", no timer, the site bar stays`,
      underCrumbs(b) && /Time used \d+:\d{2}/.test(b.headText) && !(await has(p, 'timer')) && b.bar, JSON.stringify(b));
    const up0 = b.top;
    await toBottom(p);
    b = await headBox(p);
    R.check(`${n}: upload: the header does not move when scrolled`, underCrumbs(b) && Math.abs(b.top - up0) <= 1, JSON.stringify(b));

    R.check(`${n}: finish goes to the mark phase`, await finish(p));
    await until(p, 'v3x-marks-1', 30000);
    b = await headBox(p);
    R.check(`${n}: mark: the header under the path bar shows "Time used", no timer, the site bar stays`,
      underCrumbs(b) && /Time used \d+:\d{2}/.test(b.headText) && !(await has(p, 'timer')) && b.bar, JSON.stringify(b));

    await clickId(p, 'v3x-cancel');
    const msg = await dialogText(p).catch(() => '');
    R.check(`${n}: Cancel in the mark phase asks in the app`, /Cancel this exam\?/.test(msg) && /Nothing will be saved/.test(msg), msg);
    await dialogOk(p);
    await p.waitForFunction(() => !location.pathname.endsWith('/written/exam'), { timeout: 10000 }).catch(() => {});
    await settle(p);
    const back = decodedPath(p.url());
    R.check(`${n}: cancel from the mark phase goes back to the subtopic page`, back.endsWith(`/v3/written/care/${TOPIC}/${SUB}`), back);
    R.check(`${n}: the site bar is still there`, await until(p, 'top', 10000));
    R.check(`${n}: nothing is left behind`, !(await readKey(p, WRUNNING_KEY)) && !(await readKey(p, RUN_KEY)) && (await idbCount(p)) === 0);
    await p.waitForSelector('[data-testid="crumbs"]', { timeout: 10000 }).catch(() => {});
    const care = await crumbs(p);
    R.check(`${n}: the subtopic page's path bar shows the subtopic`, same(care, CARE_PATH), care.join(' › '));
    await clickCrumb(p, 'Database');
    await p.waitForFunction(() => /\/v3\/written\/care\/database\/?$/.test(location.pathname), { timeout: 10000 }).catch(() => {});
    R.check(`${n}: the subject link in the path goes to the subject page`, /\/v3\/written\/care\/database\/?$/.test(decodedPath(p.url())) && (await until(p, 'v3w-sub-0', 10000)),
      p.url());
    common(p, n);
    await p.close();
  }
}

/* "Take an exam with these" on the written care page: the count dialog, then the runner with the header timer under the path bar */
async function fromCare(browser) {
  for (const [name, width, height, mobile] of [['desktop', 1280, 860, false], ['phone', 390, 800, true]]) {
    const n = `from care ${name}`;
    const p = await examPage(browser, {}, { seed: false, width, height, mobile });
    await openNew(p, `v3/written/care/${encodeURIComponent(TOPIC)}/${encodeURIComponent(SUB)}`);
    await p.waitForSelector('[data-testid="crumbs"]', { timeout: 10000 }).catch(() => {});
    const care = await crumbs(p);
    R.check(`${n}: the care page's path bar shows the subtopic`, same(care, CARE_PATH), care.join(' › '));
    await clickId(p, 'v3w-exam');
    R.check(`${n}: the count dialog opens`, await until(p, 'v3-count-ok', 10000));
    await clickId(p, 'v3-count-ok');
    await p.waitForFunction(() => location.pathname.endsWith('/written/exam'), { timeout: 15000 }).catch(() => {});
    R.check(`${n}: lands on the runner`, decodedPath(p.url()).endsWith('/v3/written/exam') && (await until(p, 'v3x-paper')), p.url());
    R.check(`${n}: the header timer is visible`, await until(p, 'timer', 10000));
    const b = await headBox(p);
    R.check(`${n}: the timer sits in the header under the path bar, on the right, and the site bar stays`,
      underCrumbs(b) && b.timerInHead && b.timerVisible && b.timerLeft >= b.vw / 2 && b.bar && !b.barTimer, JSON.stringify(b));
    const path = await crumbs(p);
    R.check(`${n}: the runner's path bar ends with "Written exam"`, same(path, EXAM_PATH), path.join(' › '));
    const t0 = secsOf(await text(p, 'timer'));
    await wait(2300);
    R.check(`${n}: the timer counts down`, secsOf(await text(p, 'timer')) < t0, String(t0));
    common(p, n);
    await p.close();
  }
}

const browser = await launch();
try {
  for (const t of [main, layout, fromCare, dailyQuota, unreadable, busy, cancel, idle]) {
    try {
      await t(browser);
    } catch (e) {
      R.check(`${t.name}: ran to the end`, false, short(e && e.stack || e, 400));
    }
  }
} finally {
  await shutdown(browser);
}
process.exit(R.done('v3-wexam') ? 1 : 0);
