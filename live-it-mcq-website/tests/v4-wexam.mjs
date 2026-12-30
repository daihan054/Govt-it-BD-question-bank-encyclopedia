import { fileURLToPath } from 'node:url';
import {
  clickId, dialogCancel, dialogOk, dialogText, launch, LS_KEY, newPage, noNativeDialogs, readKey, reporter, settle, short, shutdown, wait,
  WRUNNING_KEY,
} from './harness.mjs';
import { DESKTOP, PHONE, dataJson, focusRing, h1Count, has, isDarkUi, noHScroll, pathOf, tapTargets, textOf, timerInView } from './v4-kit.mjs';
import { APP_URL, ORIGIN, SNAPSHOT } from './harness.mjs';

/* The v4 written exam (/v4/written/exam: paper with the timer, photos, AI marking one at a time) and the v4 written
   result (/v4/wresult/<file>), on the same hooks as v3. The AI model is replaced by window.__LIVEMCQ_AI_FAKE__ (honoured
   on test hosts only); no request may reach Google. The next exam a result offers follows the Written source setting.
   Phone 390 and desktop 1280, dark mode, tap targets, one H1.
   Run: SITE_DIR=<build> PORT=8828 node tests/v4-wexam.mjs */

const R = reporter();
const FIXTURE = fileURLToPath(new URL('./fixtures/khata.jpg', import.meta.url));
const TOPIC = 'database';
const SUB = 'NoSQL, NewSQL & Modern Databases';
const EXAM_ID = 'ws:' + encodeURIComponent(TOPIC) + ':' + encodeURIComponent(SUB);
const RUN_KEY = 'livemcq-v3-wexam';
const EVIL = ' <img src=https://x onerror="window.__pwned=1"> <script>window.__pwned=1</script> <a href="https://evil.example/">click</a>';
const REPLY = {
  readable: 'yes', transcription: 'NoSQL databases store data without fixed tables.',
  rubric: [
    { point: 'Definition', max: 4, awarded: 3, status: 'partial', evidence: 'without fixed tables' },
    { point: 'Differences', max: 4, awarded: 3, status: 'partial', evidence: 'schema' },
    { point: 'Comparison table', max: 2, awarded: 1, status: 'missing', evidence: '' },
  ],
  marks_awarded: 7, full_marks: 10, marks_reason: 'Main points are there but the comparison is thin.' + EVIL,
  relevance: 'On the question.', structure: 'No conclusion.', data_refs: 'Name real systems such as MongoDB.',
  three_changes: ['Add a comparison table', 'Give examples', 'Add a conclusion'], red_ink: [], page_marks: [],
  missing_points: ['Comparison table' + EVIL, 'CAP theorem'], improved_answer: 'A NoSQL database ...', confidence: 0.7, flags: [],
};

const SUBQS = dataJson(`written/${TOPIC}.json`).filter(q => q.sub === SUB);
const IDS = SUBQS.slice(0, 2).map(q => q.id);
if (IDS.length !== 2) throw new Error(`need 2 questions in ${TOPIC} / ${SUB}`);
const RUNNING = { id: EXAM_ID, title: `Written: Database › ${SUB}`, minutes: 18, marks: 10, ids: IDS, startedAt: 0 };

async function examPage(browser, fake, { seed = true, view = PHONE, dark = false, leftSecs = null } = {}) {
  const p = await newPage(browser, { seed: dark ? ['snapshot', 'dark'] : ['snapshot'], ...view });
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
    window.__inflight = 0;
    calls.push = function push(x) {
      window.__callTimes.push(Date.now());
      return Array.prototype.push.call(this, x);
    };
    window.__LIVEMCQ_AI_FAKE__ = Object.assign({ calls }, f);
  }, { signedIn: true, config: { enabled: true }, reply: REPLY, ...fake });
  if (seed) {
    await p.evaluateOnNewDocument((run, left) => {
      try {
        if (window.top !== window || sessionStorage.getItem('__wseed')) return;
        sessionStorage.setItem('__wseed', '1');
        const startedAt = left === null ? Date.now() : Date.now() - (run.minutes * 60 - left) * 1000;
        localStorage.setItem('livemcq-written-running', JSON.stringify({ ...run, startedAt }));
      } catch { /* storage blocked */ }
    }, RUNNING, leftSecs);
  }
  return p;
}

const text = (p, id) => textOf(p, id).then(t => (t || '').trim());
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
const secsOf = t => { const m = /^(\d+):(\d{2})$/.exec(t); return m ? Number(m[1]) * 60 + Number(m[2]) : NaN; };

async function open(p, path) {
  await p.goto(APP_URL + '/' + path, { waitUntil: 'domcontentloaded', timeout: 30000 });
  await p.waitForSelector('[data-testid="v4-shell"]', { timeout: 20000 }).catch(() => {});
  await settle(p);
  await wait(300);
}

async function addPhoto(p, i) {
  if (!(await has(p, `v3x-file-${i}`))) await clickId(p, `v3x-photo-${i}`);
  const input = await p.waitForSelector(`[data-testid="v3x-file-${i}"]`, { timeout: 15000 });
  await input.uploadFile(FIXTURE);
  return until(p, `v3x-thumb-${i}-0`);
}
async function toUpload(p) {
  await clickId(p, 'submit');
  const msg = await dialogText(p).catch(() => '');
  await dialogOk(p);
  return { ok: await until(p, 'v3x-upload'), msg };
}
async function finish(p) {
  if (await has(p, 'v3x-consent')) await clickId(p, 'v3x-consent');
  await clickId(p, 'v3x-finish');
  return until(p, 'v3x-mark');
}

function common(p, name) {
  const failed = p.failed.filter(f => !/googleapis|recaptcha/.test(f));
  R.check(`${name}: no request went to Google`, !p.google.length, p.google.join(' '));
  R.check(`${name}: no native dialogs`, noNativeDialogs(p), p.nativeDialogs.join(' | '));
  R.check(`${name}: no page errors or failed requests`, !p.errors.length && !failed.length, short([...p.errors, ...failed].join(' | '), 300));
}
async function looks(p, name) {
  R.check(`${name}: one H1`, (await h1Count(p)) === 1, String(await h1Count(p)));
  R.check(`${name}: no sideways scroll`, await noHScroll(p));
  const small = await tapTargets(p);
  R.check(`${name}: tap targets at least 44x44`, !small.length, small.join(', '));
}

async function main(browser) {
  const n = 'main phone';
  const p = await examPage(browser, { delayMs: 300 });
  await open(p, 'v4/written/exam');
  R.check(`${n}: the paper shows in the exam frame`, await until(p, 'v3x-paper') && await has(p, 'v4-exam') && !(await has(p, 'v4-tabbar')),
    short(await p.evaluate(() => document.body.innerText), 200));
  for (const id of ['exam-head', 'cancel', 'timer', 'count', 'submit', 'v4x-steps', 'v3x-privacy', 'v3x-photo-0', 'v3x-photo-1']) {
    R.check(`${n}: has ${id}`, await has(p, id));
  }
  const t0 = await text(p, 'timer');
  R.check(`${n}: the timer starts from the exam's minutes`, secsOf(t0) <= RUNNING.minutes * 60 && secsOf(t0) > RUNNING.minutes * 60 - 60, t0);
  R.check(`${n}: full marks from the exam`, (await p.evaluate(() => document.body.innerText)).includes(`Full marks ${IDS.length * RUNNING.marks}`));
  await looks(p, `${n} paper`);
  R.check(`${n}: a photo is added to Q1`, await addPhoto(p, 0));
  R.check(`${n}: the thumbnail is a data: JPEG`, (await p.$eval('[data-testid="v3x-thumb-0-0"] img', e => e.getAttribute('src')).catch(() => '')).startsWith('data:image/jpeg'));
  R.check(`${n}: the count says 1 of 2 photographed`, /1\/2/.test(await text(p, 'count')), await text(p, 'count'));
  const small = await tapTargets(p);
  R.check(`${n}: photo controls are 44 px`, !small.length, small.join(', '));
  R.check(`${n}: the timer stays in view when scrolled`, await timerInView(p));
  await clickId(p, 'count');
  R.check(`${n}: the question navigator opens`, await until(p, 'qnav-1', 8000));
  await clickId(p, 'qnav-1');
  await wait(400);

  await p.reload({ waitUntil: 'domcontentloaded' });
  await settle(p);
  R.check(`${n}: after a reload the photo is still there`, await until(p, 'v3x-thumb-0-0'));
  R.check(`${n}: one page is in IndexedDB`, (await idbCount(p)) === 1, String(await idbCount(p)));

  const up = await toUpload(p);
  R.check(`${n}: submit asks "Submit your paper?" in the app`, /Submit your paper\?/.test(up.msg), up.msg);
  R.check(`${n}: submit goes to the photo step`, up.ok);
  R.check(`${n}: the photo step has no timer and shows the time used`, !(await has(p, 'timer')) && /Time used \d+:\d{2}/.test(await text(p, 'v3x-head-used')));
  R.check(`${n}: both slots show, Q1 keeps its photo`, await has(p, 'v3x-slot-0') && await has(p, 'v3x-slot-1') && await has(p, 'v3x-thumb-0-0'));
  R.check(`${n}: "1/2 answers have photos"`, (await text(p, 'v3x-withphotos')) === '1/2 answers have photos', await text(p, 'v3x-withphotos'));
  R.check(`${n}: the consent shows before marking`, await has(p, 'v3x-consent'));
  await looks(p, `${n} upload`);

  R.check(`${n}: finish goes to the marking step`, await finish(p));
  R.check(`${n}: Q1 gets AI marks`, await until(p, 'v3x-marks-0'), await text(p, 'v3x-mark'));
  await wait(1500);
  R.check(`${n}: exactly one AI call (Q2 has no photo)`, (await calls(p)) === 1, String(await calls(p)));
  R.check(`${n}: marks 7 / 10, progress 1/1`, (await text(p, 'v3x-marks-0')) === '7 / 10' && (await text(p, 'v3x-progress')) === '1/1 marked');
  const miss = await text(p, 'v3x-miss-0');
  R.check(`${n}: what was missing shows`, /Comparison table/.test(miss) && /CAP theorem/.test(miss), miss);
  R.check(`${n}: Q2 says it has no photo`, await has(p, 'v3x-nophoto-1'));
  await clickId(p, 'v3x-model-0-head');
  await wait(800);
  R.check(`${n}: the model answer opens`, ((await text(p, 'v3x-model-0-body')) || '').length > 40);
  R.check(`${n}: the paper analysis shows`, await has(p, 'v3x-analysis'));
  await looks(p, `${n} mark`);
  await clickId(p, 'v3x-feedback-0-head');
  R.check(`${n}: the full AI feedback shows the result card`, await until(p, 'ai-result', 10000));
  const safe = await p.evaluate(() => {
    const root = document.querySelector('[data-testid="v3x-q-0"]');
    const imgs = [...root.querySelectorAll('img')].map(i => i.getAttribute('src') || '');
    return {
      links: root.querySelectorAll('a[href^="https://evil"]').length, scripts: root.querySelectorAll('script').length,
      foreign: imgs.filter(s => s.startsWith('https://x')).length, pwned: window.__pwned === 1, literal: root.innerText.includes('<img src=https://x'),
    };
  });
  R.check(`${n}: AI text stays plain text`, !safe.links && !safe.scripts && !safe.foreign && !safe.pwned && safe.literal, JSON.stringify(safe));

  await p.type('[data-testid="v3x-own-0"]', '8');
  await wait(300);
  R.check(`${n}: own marks override the AI marks`, (await text(p, 'v3x-total')).startsWith('Total 8 / 20') && await has(p, 'v3x-overridden-0'), await text(p, 'v3x-total'));
  await p.reload({ waitUntil: 'domcontentloaded' });
  await settle(p);
  await until(p, 'v3x-own-0');
  const own = await p.$eval('[data-testid="v3x-own-0"]', e => e.value);
  const lit0 = await p.$$eval('[data-testid^="v3x-g-0-"]', l => l.filter(e => e.getAttribute('aria-checked') === 'true').map(e => e.innerText));
  R.check(`${n}: after a reload own marks 8 still read 8, no preset button lit`, own === '8' && !lit0.length && (await text(p, 'v3x-total')).startsWith('Total 8 / 20'),
    `${own} [${lit0}] ${await text(p, 'v3x-total')}`);
  await clickId(p, 'v3x-g-1-part');
  await wait(300);
  R.check(`${n}: the self-grade control marks Q2 Partial (5)`, (await text(p, 'v3x-total')).startsWith('Total 13 / 20')
    && (await p.$eval('[data-testid="v3x-g-1-part"]', e => e.getAttribute('aria-checked'))) === 'true', await text(p, 'v3x-total'));

  const before = JSON.parse(await readKey(p, LS_KEY)).written.length;
  await clickId(p, 'v3x-save');
  await p.waitForFunction(() => location.pathname.includes('/v4/wresult/'), { timeout: 15000 }).catch(() => {});
  await settle(p);
  R.check(`${n}: save opens the v4 written result`, pathOf(p).startsWith('/v4/wresult/'), pathOf(p));
  const state = JSON.parse(await readKey(p, LS_KEY));
  const res = state.writtenResults[state.writtenResults.length - 1];
  R.check(`${n}: the saved result: 8 with the AI summary, then 5`, !!res && res.exam_id === EXAM_ID && res.answers[0].got === 8 && res.answers[0].ai
    && res.answers[1].got === 5 && !res.answers[1].ai, short(JSON.stringify(res && res.answers.map(a => [a.got, a.grade])), 200));
  R.check(`${n}: two grade events`, state.written.length - before === 2, String(state.written.length - before));
  R.check(`${n}: running exam, runner state and photos are cleared`, !(await readKey(p, WRUNNING_KEY)) && !(await readKey(p, RUN_KEY)) && (await idbCount(p)) === 0);
  common(p, n);
  await resultChecks(p, 'result phone', res);
  await p.close();
  return res;
}

async function resultChecks(p, n, res) {
  R.check(`${n}: the hero total`, (await text(p, 'wtot')) === `${res.score}/${res.max_score}`, await text(p, 'wtot'));
  R.check(`${n}: the H1 is the exam title`, (await text(p, 'v4-h1')) === res.exam_title, await text(p, 'v4-h1'));
  for (const id of ['wres-analysis', 'wres-topics', 'wres-qs', 'wres-aipill-1', 'wres-ai-1', 'wretrycard', 'wleftnote', 'wretry']) {
    R.check(`${n}: has ${id}`, await until(p, id, 15000));
  }
  R.check(`${n}: no AI pill on the self-marked answer`, !(await has(p, 'wres-aipill-2')));
  const card = await text(p, 'wretrycard');
  R.check(`${n}: the next-exam card counts the subtopic from the data (${SUBQS.length} questions)`, card.includes(`/${SUBQS.length}`), card);
  R.check(`${n}: topic link goes to the v4 subject page`, await p.$eval('[data-testid="wres-topics"] a', a => a.getAttribute('href')).then(h => /\/v4\/written\/care\/database$/.test(h), () => false));
  await looks(p, n);
  const sizes = await p.$$eval('[data-testid^="wsize-"]', l => l.map(e => e.getAttribute('data-testid')));
  R.check(`${n}: the size picker`, sizes.length >= 1, sizes.join(','));
  const lit = await p.$$eval('[data-testid^="wsize-"]', l => l.filter(e => e.getAttribute('aria-checked') === 'true').map(e => e.innerText.trim()));
  const offered = [...(await text(p, 'wretry')).matchAll(/(\d+) (weak|unread)/g)].reduce((a, m) => a + Number(m[1]), 0);
  R.check(`${n}: the size picker lights the size of the exam it offers`, lit.length === 1 && Number(lit[0]) === offered, `[${lit}] ${offered}`);
  const pickSize = sizes.length > 1 ? sizes[1] : sizes[0];
  await clickId(p, pickSize);
  await wait(200);
  const label = await text(p, 'wretry');
  const want = [...label.matchAll(/(\d+) (weak|unread)/g)].reduce((a, m) => a + Number(m[1]), 0);
  await clickId(p, 'wretry');
  await p.waitForFunction(() => location.pathname.endsWith('/v4/written/exam'), { timeout: 15000 }).catch(() => {});
  R.check(`${n}: the next exam opens in the v4 runner`, pathOf(p) === '/v4/written/exam' && await until(p, 'v3x-paper'), pathOf(p));
  const run = JSON.parse((await readKey(p, WRUNNING_KEY)) || '{}');
  R.check(`${n}: it holds the questions the card offered`, Array.isArray(run.ids) && run.ids.length === want && run.ids.every(id => SUBQS.some(q => q.id === id)),
    `${label} -> ${run.ids && run.ids.length}`);
  await clickId(p, 'cancel');
  await dialogOk(p);
  await wait(800);
}

/* the result page at every desktop width: it fills the content area, the five stat tiles share one row inside the card,
   the paper analysis tiles stay inside theirs, and the answers go two by two once there is room */
async function desktopWidths(p, n) {
  for (const width of [1024, 1100, 1280, 1525, 1920]) {
    await p.setViewport({ width, height: DESKTOP.height });
    await wait(400);
    const m = await p.evaluate(() => {
      const box = e => { const b = e.getBoundingClientRect(); return { l: b.left, r: b.right, t: b.top, w: b.width }; };
      const at = id => document.querySelector(`[data-testid="${id}"]`);
      const nav = at('top'); /* the side navigation column */
      return {
        hero: box(at('v4x-hero')), tiles: [...at('v4x-tiles').children].map(box),
        paper: box(at('wres-analysis')), stats: [...at('wres-analysis').querySelectorAll('[data-testid="stat"]')].map(box),
        cards: [...document.querySelectorAll('[data-testid^="v4x-q-"]')].map(box), nav: nav ? nav.getBoundingClientRect().width : 0,
      };
    });
    const inside = (list, card) => list.length === 5 && list.every(b => b.w > 0 && b.l >= card.l && b.r <= card.r);
    R.check(`${n} ${width}: the five stat tiles are inside the card, in one row`, inside(m.tiles, m.hero)
      && m.tiles.every(b => Math.abs(b.t - m.tiles[0].t) <= 1), JSON.stringify([m.hero, m.tiles]));
    R.check(`${n} ${width}: the paper analysis tiles are inside their card`, inside(m.stats, m.paper), JSON.stringify([m.paper, m.stats]));
    const area = Math.min(1120, width - m.nav) - 48;
    R.check(`${n} ${width}: the page fills the content area, at most 1120 px`, m.nav > 0 && m.hero.w <= 1120 && m.hero.w >= area - 24, `${m.hero.w} of ${area}`);
    if (width >= 1280) {
      R.check(`${n} ${width}: two answers side by side`, m.cards.length === 2 && Math.abs(m.cards[0].t - m.cards[1].t) <= 1
        && m.cards[1].l >= m.cards[0].r, JSON.stringify(m.cards));
    }
    R.check(`${n} ${width}: no sideways scroll`, await noHScroll(p));
  }
  await p.setViewport(DESKTOP);
  await wait(300);
}

async function desktop(browser) {
  const n = 'desktop dark';
  const p = await examPage(browser, {}, { view: DESKTOP, dark: true });
  await open(p, 'v4/written/exam');
  R.check(`${n}: dark mode`, await isDarkUi(p));
  R.check(`${n}: the side panel with the timer, navigator and Submit`, await until(p, 'v4-exam-panel') && await has(p, 'qnav-0') && await has(p, 'qnav-1')
    && await has(p, 'timer') && await has(p, 'submit'));
  await looks(p, `${n} paper`);
  const ring = await focusRing(p, 6);
  R.check(`${n}: focus ring`, !ring.length, ring.join(', '));
  await clickId(p, 'qnav-1');
  await wait(300);
  R.check(`${n}: the timer stays in view`, await timerInView(p));
  await addPhoto(p, 0);
  await toUpload(p);
  const qw = await p.$eval('[data-testid="v3x-q-0"]', e => e.getBoundingClientRect().width).catch(() => 0);
  R.check(`${n}: the photo step fills the page, at most 1120 px`, qw >= 1040 && qw <= 1120, String(qw));
  await finish(p);
  await until(p, 'v3x-marks-0');
  await looks(p, `${n} mark`);
  await clickId(p, 'v3x-save');
  const msg = await dialogText(p).catch(() => '');
  R.check(`${n}: saving with an unmarked answer is free of prompts (photo-less answers count 0)`, msg === '' || /Save the result now\?/.test(msg), msg);
  if (msg) await dialogOk(p);
  await p.waitForFunction(() => location.pathname.includes('/v4/wresult/'), { timeout: 15000 }).catch(() => {});
  await settle(p);
  R.check(`${n}: the result opens`, await until(p, 'wtot'));
  await looks(p, `${n} result`);
  await desktopWidths(p, `${n} result`);
  common(p, n);
  await p.close();
}

async function autoSubmit(browser) {
  const n = 'auto-submit';
  const p = await examPage(browser, {}, { leftSecs: 3 });
  await open(p, 'v4/written/exam');
  R.check(`${n}: the paper submits itself when time is up`, await until(p, 'v3x-upload', 15000));
  R.check(`${n}: no dialog was needed`, !(await has(p, 'dlg-ok')));
  common(p, n);
  await p.close();
}

async function gates(browser) {
  const n = 'signed out';
  const p = await examPage(browser, { signedIn: false });
  await open(p, 'v4/written/exam');
  await addPhoto(p, 0);
  await toUpload(p);
  R.check(`${n}: the sign-in gate shows`, await until(p, 'v3x-gate') && await has(p, 'v3x-signin'), await text(p, 'v3x-gate'));
  R.check(`${n}: no consent box while signed out`, !(await has(p, 'v3x-consent')));
  R.check(`${n}: finishing does not promise AI marks`, (await text(p, 'v3x-finish')) === 'Finish & mark myself', await text(p, 'v3x-finish'));
  await clickId(p, 'v3x-finish');
  await until(p, 'v3x-mark');
  await wait(800);
  R.check(`${n}: no AI call`, (await calls(p)) === 0);
  R.check(`${n}: the answer is "Not sent", not "Waiting for AI"`, (await text(p, 'v3x-status-0')) === 'Not sent', await text(p, 'v3x-status-0'));
  await p.type('[data-testid="v3x-own-0"]', '৭');
  await wait(300);
  R.check(`${n}: own marks typed in Bengali digits count`, (await text(p, 'v3x-total')).startsWith('Total 7 / 20'), await text(p, 'v3x-total'));
  common(p, n);
  await p.close();
}

async function quota(browser) {
  const n = 'daily quota';
  const p = await examPage(browser, { error: 'daily_quota' });
  await open(p, 'v4/written/exam');
  await addPhoto(p, 0);
  await toUpload(p);
  await finish(p);
  R.check(`${n}: offers to mark later`, await until(p, 'v3x-later') && /Mark later with AI/.test(await text(p, 'v3x-later-btn')) && await has(p, 'v3x-self-btn'));
  await wait(500);
  R.check(`${n}: one call, not retried`, (await calls(p)) === 1, String(await calls(p)));
  await clickId(p, 'v3x-later-btn');
  await p.waitForFunction(() => !location.pathname.endsWith('/written/exam'), { timeout: 10000 }).catch(() => {});
  R.check(`${n}: "Mark later" goes to the v4 home and keeps the exam`, pathOf(p) === '/v4' && !!(await readKey(p, WRUNNING_KEY)), pathOf(p));
  common(p, n);
  await p.close();
}

async function unreadable(browser) {
  const n = 'unreadable';
  const p = await examPage(browser, { error: 'unreadable', failTimes: 1, delayMs: 600 });
  await open(p, 'v4/written/exam');
  await addPhoto(p, 0);
  await addPhoto(p, 1);
  await toUpload(p);
  await finish(p);
  R.check(`${n}: Q2 is marked`, await until(p, 'v3x-marks-1', 30000));
  R.check(`${n}: Q1 is flagged`, await has(p, 'v3x-flag-0'));
  const t = await p.evaluate(() => window.__callTimes.slice());
  R.check(`${n}: two calls, never two in flight`, t.length === 2 && t[1] - t[0] >= 600, JSON.stringify(t.map(x => x - t[0])));
  await clickId(p, 'v3x-send-0');
  R.check(`${n}: re-sending Q1 marks it`, await until(p, 'v3x-marks-0', 30000));
  R.check(`${n}: progress 2/2`, (await text(p, 'v3x-progress')) === '2/2 marked', await text(p, 'v3x-progress'));
  common(p, n);
  await p.close();
}

/* a browser whose createImageBitmap cannot decode the photo falls back to an <img> (through a data: URL, as the CSP has
   no blob: images); sending an answer again refreshes "How AI read your answer" */
async function resend(browser) {
  const n = 'resend';
  const p = await examPage(browser, { reply: { ...REPLY, transcription: 'FIRST READING' } });
  await p.evaluateOnNewDocument(() => { window.createImageBitmap = () => Promise.reject(new Error('unsupported')); });
  await open(p, 'v4/written/exam');
  R.check(`${n}: the photo opens through the <img> fallback`, await addPhoto(p, 0), await text(p, 'v3x-slot-err-0'));
  await toUpload(p);
  await finish(p);
  await until(p, 'v3x-marks-0');
  await clickId(p, 'v3x-feedback-0-head');
  await until(p, 'ai-result', 10000);
  await clickId(p, 'ai-read-summary');
  const read = () => p.$eval('[data-testid="ai-transcript"]', e => e.value).catch(() => null);
  R.check(`${n}: the first reading shows`, (await read()) === 'FIRST READING', await read());
  await p.evaluate(r => { window.__LIVEMCQ_AI_FAKE__.reply = r; }, { ...REPLY, transcription: 'SECOND READING' });
  await clickId(p, 'ai-reset');
  await clickId(p, 'v3x-send-0');
  await p.waitForFunction(() => window.__LIVEMCQ_AI_FAKE__.calls.length === 2 && !document.querySelector('[data-testid="v3x-sending"]'), { timeout: 30000 }).catch(() => {});
  await wait(500);
  if (!(await has(p, 'ai-transcript'))) await clickId(p, 'ai-read-summary');
  R.check(`${n}: after sending again the new reading shows`, (await read()) === 'SECOND READING', await read());
  common(p, n);
  await p.close();
}

async function cancel(browser) {
  const n = 'cancel';
  const p = await examPage(browser, {});
  await open(p, 'v4/written/exam');
  await addPhoto(p, 0);
  await clickId(p, 'cancel');
  await dialogText(p).catch(() => '');
  await dialogCancel(p);
  await wait(300);
  R.check(`${n}: "Keep going" stays on the paper`, await has(p, 'v3x-paper') && await has(p, 'timer'));
  await toUpload(p);
  await clickId(p, 'cancel');
  const msg = await dialogText(p).catch(() => '');
  R.check(`${n}: the in-app dialog asks`, /Cancel this exam\?/.test(msg) && /Nothing will be saved/.test(msg), msg);
  await dialogOk(p);
  await p.waitForFunction(() => !location.pathname.endsWith('/written/exam'), { timeout: 10000 }).catch(() => {});
  await settle(p);
  R.check(`${n}: back to the v4 subtopic page`, pathOf(p) === `/v4/written/care/${TOPIC}/${SUB}`, pathOf(p));
  R.check(`${n}: nothing is left behind`, !(await readKey(p, WRUNNING_KEY)) && !(await readKey(p, RUN_KEY)) && (await idbCount(p)) === 0);
  common(p, n);
  await p.close();
}

async function idle(browser) {
  const p = await examPage(browser, {}, { seed: false });
  await open(p, 'v4/written/exam');
  await p.waitForFunction(() => !location.pathname.endsWith('/written/exam'), { timeout: 10000 }).catch(() => {});
  R.check('no exam: goes to the v4 home', pathOf(p) === '/v4', pathOf(p));
  await open(p, 'v4/wresult/nope.json');
  await p.waitForFunction(() => !location.pathname.includes('/wresult/'), { timeout: 10000 }).catch(() => {});
  R.check('unknown result: goes to the v4 written hub', pathOf(p) === '/v4/written', pathOf(p));
  R.check('no exam: no page errors', !p.errors.length, short(p.errors.join(' | '), 300));
  await p.close();
}

/* the Written source setting (Profile > Settings) cuts the result page's next-exam card and the exam it starts: a
   whole-subject result of a subject with both sources counts and draws only the setting's questions */
const MIX = 'computer-network-security';
const MIXQS = dataJson(`written/${MIX}.json`);
const isPractice = q => q.source === 'practice';

async function sourceCut(browser) {
  const prac = MIXQS.filter(isPractice);
  if (!prac.length || prac.length === MIXQS.length) throw new Error(`${MIX} needs both previous and practice written questions`);
  for (const src of ['practice', 'previous']) {
    const n = `source ${src}`;
    const pool = MIXQS.filter(q => isPractice(q) === (src === 'practice'));
    const other = new Set(MIXQS.filter(q => isPractice(q) !== (src === 'practice')).map(q => q.id));
    const q0 = MIXQS.find(q => !isPractice(q));
    const file = 'written_20261230000000000.json';
    const res = {
      exam_id: 'ws:' + encodeURIComponent(MIX) + ':*', exam_title: 'Written: source cut', submitted_at: new Date().toISOString(),
      time_used_sec: 60, time_limit_sec: 540, per_question: 10, max_score: 10, score: 5, file,
      answers: [{ id: q0.id, n: 1, topic: MIX, q: q0.q, marks: 10, got: 5, grade: 'part' }],
    };
    const snap = JSON.parse(SNAPSHOT);
    const value = JSON.stringify({ ...snap, settings: { ...snap.settings, wQuestionSource: src }, writtenResults: [...snap.writtenResults, res] });
    const p = await newPage(browser, { ...PHONE });
    p.google = [];
    await p.evaluateOnNewDocument((v, origin, k) => {
      try {
        if (location.origin !== origin || window.top !== window || sessionStorage.getItem('__wsrc')) return;
        sessionStorage.setItem('__wsrc', '1');
        localStorage.setItem(k, v);
      } catch { /* storage blocked */ }
    }, value, ORIGIN, LS_KEY);
    await open(p, `v4/wresult/${file}`);
    R.check(`${n}: the next-exam card shows`, await until(p, 'wretry', 15000));
    const card = await text(p, 'wretrycard');
    R.check(`${n}: it counts only the ${pool.length} ${src} questions of the subject (of ${MIXQS.length})`, card.includes(`/${pool.length}`), card);
    await clickId(p, 'wretry');
    await p.waitForFunction(() => location.pathname.endsWith('/v4/written/exam'), { timeout: 15000 }).catch(() => {});
    R.check(`${n}: the next exam opens in the v4 runner`, pathOf(p) === '/v4/written/exam' && await until(p, 'v3x-paper'), pathOf(p));
    const run = JSON.parse((await readKey(p, WRUNNING_KEY)) || '{}');
    R.check(`${n}: it holds only ${src} questions`, Array.isArray(run.ids) && run.ids.length > 0 && run.ids.every(id => pool.some(q => q.id === id)) && !run.ids.some(id => other.has(id)),
      JSON.stringify(run.ids));
    common(p, n);
    await p.close();
  }
}

const browser = await launch();
try {
  for (const t of [main, desktop, autoSubmit, gates, quota, unreadable, resend, cancel, idle, sourceCut]) {
    try {
      await t(browser);
    } catch (e) {
      R.check(`${t.name}: ran to the end`, false, short(e && e.stack || e, 400));
    }
  }
} finally {
  await shutdown(browser);
}
process.exit(R.done('v4-wexam') ? 1 : 0);
