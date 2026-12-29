import {
  APP_URL, LS_KEY, ORIGIN, SNAPSHOT, WRUNNING_KEY, clickId, decodedPath, dialogCancel, dialogOk, dialogText, launch, newPage, noNativeDialogs, openNew,
  readKey, reporter, short, shutdown, wait,
} from './harness.mjs';
import { BASE_PATH, port } from './server.mjs';

/* /v3 Written: Subject Care (subtopic list + "Take an exam with these"), its ticks, reading mode with exam and practice
   tags under the question-source setting, written job solutions, the classic written paths that now lead into v3, and
   the in-app Cancel dialog of the written exam reached through them (with the site bar, the path bar and the exam header
   under it), and the path bar of the care pages with its links. Run: SITE_DIR=<site> PORT=<port> node tests/v3-written.mjs */

const R = reporter();
const SUB = 'NoSQL, NewSQL & Modern Databases';
const PSUB = 'Computer Network Security';
const DATA = `http://127.0.0.1:${port()}${BASE_PATH}/data/`;
const snap = JSON.parse(SNAPSHOT);
const enc = encodeURIComponent;

/* a progress state: the snapshot with extra settings and extra written grades (key order as the app writes it) */
const stateWith = (settings = {}, written = []) =>
  JSON.stringify({ ...snap, settings: { ...snap.settings, ...settings }, written: [...snap.written, ...written] });

async function seeded(browser, values, opts = {}) {
  const p = await newPage(browser, opts);
  await p.evaluateOnNewDocument((values, origin) => {
    try {
      if (location.origin !== origin || window.top !== window || sessionStorage.getItem('__seeded')) return;
      sessionStorage.setItem('__seeded', '1');
      for (const [k, v] of Object.entries(values)) {
        if (k === 'livemcq-written-running') {
          const o = JSON.parse(v);
          o.startedAt = Date.now();
          localStorage.setItem(k, JSON.stringify(o));
        } else localStorage.setItem(k, v);
      }
    } catch { /* storage blocked */ }
  }, values, ORIGIN);
  return p;
}

const count = (p, sel) => p.$$eval(sel, els => els.length);
const text = (p, sel) => p.$eval(sel, e => e.innerText).catch(() => '');
const pathOf = p => decodedPath(p.url()).slice(BASE_PATH.length);
async function waitPath(p, want, timeout = 15000) {
  const end = Date.now() + timeout;
  while (Date.now() < end) {
    if (pathOf(p) === want) return true;
    await wait(150);
  }
  return false;
}
const crumbs = p => p.$$eval('[data-testid="crumbs"] [data-testid="crumb"]', els => els.map(e => e.innerText.trim())).catch(() => []);
const same = (a, b) => a.length === b.length && a.every((x, i) => x === b[i]);
async function clickCrumb(p, label) {
  const ok = await p.$$eval('[data-testid="crumbs"] [data-testid="crumb"]', (els, l) => {
    const e = els.find(x => x.innerText.trim() === l);
    if (e) e.click();
    return !!e;
  }, label);
  if (!ok) throw new Error(`no crumb "${label}"`);
}
function clean(p, name) {
  R.check(`${name}: no page errors`, !p.errors.length, p.errors.slice(0, 2).join(' | '));
  R.check(`${name}: no native dialogs`, noNativeDialogs(p), p.nativeDialogs.join(' | '));
}

const browser = await launch();
try {
  const get = f => fetch(DATA + f).then(r => r.json());
  const db = await get('written/database.json');
  const nosql = db.filter(q => q.sub === SUB);
  const ms = await get('written/ms-office.json');
  R.check('data: the NoSQL subtopic has 2 questions', nosql.length === 2, String(nosql.length));
  const cns = (await get('written/computer-network-security.json')).filter(q => q.sub === PSUB);
  R.check('data: practice written questions carry source "practice" and their tag', cns.length > 0 && cns.every(q => q.source === 'practice' && q.tag),
    String(cns.length));
  R.check('data: previous-year written questions have no source field', db.every(q => !('source' in q)));

  /* 1. Subject Care subtopic page: the list as classic, the exam button, the count dialog, the start */
  {
    const p = await seeded(browser, { [LS_KEY]: stateWith({ wMinPerQ: 2 }) });
    await openNew(p, `v3/written/care/database/${enc(SUB)}`);
    await p.waitForSelector('[data-testid="wq1"]', { timeout: 15000 }).catch(() => {});
    R.check('care: lists both questions', await count(p, '[data-testid="wq0"]') === 1 && await count(p, '[data-testid="wq1"]') === 1 && !(await count(p, '[data-testid="wq2"]')));
    const v3q = [await text(p, '[data-testid="wq0"]'), await text(p, '[data-testid="wq1"]')];
    R.check('care: the questions show their text', nosql.every((q, i) => v3q[i] && v3q[i].length > 10), short(v3q[0], 80));
    const c = await seeded(browser, { [LS_KEY]: stateWith({ wMinPerQ: 2 }) });
    await openNew(c, `w/database/${enc(SUB)}`);
    R.check('classic /w/<t>/<s>: goes to the v3 subtopic page', await waitPath(c, `/v3/written/care/database/${SUB}`), pathOf(c));
    await c.waitForSelector('[data-testid="wq1"]', { timeout: 15000 }).catch(() => {});
    const classic = [await text(c, '[data-testid="wq0"]'), await text(c, '[data-testid="wq1"]')];
    R.check('classic /w/<t>/<s>: the same questions as the v3 page', v3q[0] && v3q[0] === classic[0] && v3q[1] === classic[1], short(classic[0], 80));
    R.check('classic /w/<t>/<s>: has the v3 exam button', !!(await count(c, '[data-testid="v3w-exam"]')));
    clean(c, 'classic subtopic');
    await c.close();

    R.check('care: cover box shows', !!(await count(p, '[data-testid="v3w-cover"]')));
    await clickId(p, 'v3w-exam');
    await p.waitForSelector('[data-testid="v3-count-time"]', { visible: true, timeout: 10000 }).catch(() => {});
    const t = await text(p, '[data-testid="v3-count-time"]');
    R.check('count dialog: 2 questions × 2 min = 4 min', t.includes('2 questions × 2 min = 4 min'), t);
    await clickId(p, 'v3-count-ok');
    R.check('start: lands on /v3/written/exam', await waitPath(p, '/v3/written/exam'), pathOf(p));
    const run = JSON.parse((await readKey(p, WRUNNING_KEY)) || 'null');
    R.check('start: running written exam saved (2 ids, 4 min, ws: id)',
      !!run && run.ids.length === 2 && run.minutes === 4 && String(run.id).startsWith('ws:')
        && nosql.every(q => run.ids.includes(q.id)), short(JSON.stringify(run), 200));
    clean(p, 'care');
    await p.close();
  }

  /* 2. ticks and % badges from seeded grades */
  {
    const at = new Date().toISOString();
    const grades = [...nosql, ...ms].map(q => ({ id: q.id, grade: 'ok', at }));
    const p = await seeded(browser, { [LS_KEY]: stateWith({}, grades) });
    await openNew(p, 'v3/written/care');
    await p.waitForSelector('[data-testid="v3w-topic-database"]', { timeout: 15000 }).catch(() => {});
    R.check('care tiles: a subject all got right has ✓', !!(await count(p, '[data-testid="v3w-topic-ms-office"] [data-testid="tile-badge"]')));
    R.check('care tiles: a started subject has a % badge', !!(await count(p, '[data-testid="v3w-topic-database"] [data-testid="tile-progress"]')));
    R.check('care tiles: an untouched subject has neither',
      !(await count(p, '[data-testid="v3w-topic-image-processing"] [data-testid="tile-badge"], [data-testid="v3w-topic-image-processing"] [data-testid="tile-progress"]')));
    await openNew(p, 'v3/written/care/database');
    await p.waitForSelector('[data-testid="v3w-sub-0"]', { timeout: 15000 }).catch(() => {});
    const subs = await p.$$eval('[data-testid^="v3w-sub-"]', els => els.filter(e => /^v3w-sub-\d+$/.test(e.getAttribute('data-testid')))
      .map(e => ({ title: (e.querySelector('[data-testid$="-title"]') || e).innerText, tick: !!e.querySelector('[data-testid="tile-badge"]') })));
    const hit = subs.find(s => s.title === SUB);
    R.check('subtopic tiles: biggest first, NoSQL has ✓', subs[0] && subs[0].title === 'SQL Queries' && !!hit && hit.tick, short(JSON.stringify(subs.slice(0, 2))));
    await openNew(p, `v3/written/care/database/${enc(SUB)}`);
    await p.waitForSelector('[data-testid="v3w-done"]', { timeout: 15000 }).catch(() => {});
    R.check('care: a subtopic all got right says so', !!(await count(p, '[data-testid="v3w-done"]')));
    clean(p, 'ticks');
    await p.close();
  }

  /* 3. reading mode */
  {
    const p = await seeded(browser, { [LS_KEY]: stateWith() }, { width: 1200 });
    await openNew(p, `v3/written/read/database/${enc(SUB)}`);
    await p.waitForSelector('[data-testid="wr-q1"]', { timeout: 15000 }).catch(() => {});
    R.check('read: both questions shown', await count(p, '[data-testid="wr-q0"]') === 1 && await count(p, '[data-testid="wr-q1"]') === 1);
    R.check('read: exam tag pills', await count(p, '[data-testid="wr-exam"]') > 0);
    const side = await p.evaluate(() => {
      const q = document.querySelector('[data-testid="wr-q0"]');
      const tags = q && q.querySelector('[data-testid="wr-tags"]');
      const md = q && tags && tags.previousElementSibling;
      if (!tags || !md) return false;
      const a = md.getBoundingClientRect(), b = tags.getBoundingClientRect();
      return b.left >= a.right - 1 && b.top < a.bottom;
    });
    R.check('read: on a wide screen the tags sit to the right of the question', side);
    R.check('read: the answer starts collapsed', !(await count(p, '[data-testid="wr-model0"]')));
    await clickId(p, 'wr-ans0-summary');
    await p.waitForSelector('[data-testid="wr-model0"]', { timeout: 10000 }).catch(() => {});
    await wait(300);
    const ans = await text(p, '[data-testid="wr-model0"]');
    R.check('read: opening it shows the model answer', ans.length > 20 && !ans.includes('Loading'), short(ans, 80));
    await openNew(p, `v3/written/read/computer-network-security/${enc(PSUB)}`);
    await p.waitForSelector('[data-testid="wr-q0"]', { timeout: 15000 }).catch(() => {});
    const pt = await p.$$eval('[data-testid="wr-practice"]', els => els.map(e => e.innerText));
    R.check('read (both): practice questions carry their practice tag', pt.length === cns.length && pt.every(x => x.includes(cns[0].tag)), short(pt[0] || ''));
    clean(p, 'read both');
    await p.close();

    const narrow = await seeded(browser, { [LS_KEY]: stateWith() }, { width: 420, height: 860, mobile: true });
    await openNew(narrow, `v3/written/read/database/${enc(SUB)}`);
    await narrow.waitForSelector('[data-testid="wr-tags"]', { timeout: 15000 }).catch(() => {});
    const below = await narrow.evaluate(() => {
      const q = document.querySelector('[data-testid="wr-q0"]');
      const tags = q && q.querySelector('[data-testid="wr-tags"]');
      const md = q && tags && tags.previousElementSibling;
      return !!md && tags.getBoundingClientRect().top >= md.getBoundingClientRect().bottom - 1;
    });
    R.check('read: on a phone the tags sit below the question', below);
    clean(narrow, 'read phone');
    await narrow.close();

    const prev = await seeded(browser, { [LS_KEY]: stateWith({ questionSource: 'previous' }) });
    await openNew(prev, `v3/written/read/computer-network-security/${enc(PSUB)}`);
    await prev.waitForSelector('[data-testid="wr-empty"]', { timeout: 15000 }).catch(() => {});
    R.check('read (previous): practice questions and tags hidden', !(await count(prev, '[data-testid="wr-practice"]')) && !!(await count(prev, '[data-testid="wr-empty"]')));
    clean(prev, 'read previous');
    await prev.close();

    const prac = await seeded(browser, { [LS_KEY]: stateWith({ questionSource: 'practice' }) });
    await openNew(prac, 'v3/written/read');
    await prac.waitForSelector('[data-testid^="v3w-topic-"]', { timeout: 20000 }).catch(() => {});
    const topics = await prac.$$eval('[data-testid^="v3w-topic-"]', els => els.map(e => e.getAttribute('data-testid')).filter(x => !/-(title|note)$/.test(x)));
    R.check('read (practice): only subjects with practice questions', topics.length === 1 && topics[0] === 'v3w-topic-computer-network-security', topics.join(','));
    await openNew(prac, `v3/written/read/database/${enc(SUB)}`);
    await prac.waitForSelector('[data-testid="wr-empty"]', { timeout: 15000 }).catch(() => {});
    R.check('read (practice): previous-year questions hidden', !!(await count(prac, '[data-testid="wr-empty"]')));
    clean(prac, 'read practice');
    await prac.close();
  }

  /* 4. written job solutions, and the classic hub redirect while in v3 */
  {
    const p = await seeded(browser, { [LS_KEY]: stateWith() });
    await openNew(p, 'v3/written/jobs');
    await p.waitForSelector('[data-testid="job-row"]', { timeout: 15000 }).catch(() => {});
    const counts = await p.$$eval('[data-testid="job-count"]', els => els.map(e => e.innerText.trim()));
    R.check('jobs: rows show written counts only', counts.length > 0 && counts.every(c => /^[1-9]\d* written$/.test(c)), counts.slice(0, 3).join(','));
    const href = await p.$eval('[data-testid="job-row"] a', a => a.getAttribute('href')).catch(() => '');
    R.check('jobs: rows link to /v3/written/job/', href.includes('/v3/written/job/'), href);
    await p.goto(new URL(href, APP_URL).href, { waitUntil: 'domcontentloaded' });
    await p.waitForSelector('[data-testid="wr-q0"]', { timeout: 15000 }).catch(() => {});
    R.check('job: its written questions in reading mode', !!(await count(p, '[data-testid="wr-q0"]')));
    await p.goto(APP_URL + '/written', { waitUntil: 'domcontentloaded' });
    R.check('v3: /written goes to /v3/written', await waitPath(p, '/v3/written'), pathOf(p));
    await p.waitForSelector('[data-testid="v3w-hub"]', { timeout: 10000 }).catch(() => {});
    R.check('v3 hub: three tiles', await count(p, '[data-testid="v3w-care-tile"], [data-testid="v3w-read-tile"], [data-testid="v3w-jobs-tile"]') === 3);
    clean(p, 'jobs');
    await p.close();
  }

  /* 5. the classic written exam paths (/wgrade self-marking, /wrunning paper) now open the v3 runner; its Cancel asks in
     the app, keeps the exam on "Keep going", and on "Cancel exam" drops it and leaves (a custom exam has no subtopic: home) */
  {
    const running = JSON.stringify({ id: 'w-custom', title: 'Written — test exam', minutes: 30, marks: 10, ids: nosql.map(q => q.id), startedAt: 0 });
    for (const from of ['wgrade', 'wrunning']) {
      const p = await seeded(browser, { [LS_KEY]: stateWith(), [WRUNNING_KEY]: running });
      await openNew(p, from);
      R.check(`classic /${from}: goes to the v3 written exam`, await waitPath(p, '/v3/written/exam'), pathOf(p));
      await p.waitForSelector('[data-testid="v3x-paper"]', { visible: true, timeout: 15000 }).catch(() => {});
      R.check(`classic /${from}: the v3 paper shows with its timer`, !!(await count(p, '[data-testid="v3x-paper"]')) && !!(await count(p, '[data-testid="exam-head"] [data-testid="timer"]')));
      R.check(`classic /${from}: no classic Cancel buttons`, !(await count(p, '[data-testid="wgcancel"], [data-testid="wcancel"]')));
      const lay = await p.evaluate(() => {
        const box = id => { const e = document.querySelector(`[data-testid="${id}"]`); return e ? e.getBoundingClientRect() : null; };
        const c = box('crumbs'), h = box('exam-head');
        return { top: !!box('top'), under: !!(c && h && Math.abs(h.top - c.bottom) <= 2), crumbsBottom: c && c.bottom, headTop: h && h.top };
      });
      R.check(`classic /${from}: the site bar stays and the exam header sits right under the path bar`, lay.top && lay.under, JSON.stringify(lay));
      const path = await crumbs(p);
      R.check(`classic /${from}: a custom exam's path is Home › Written › Written exam`, same(path, ['Home', 'Written', 'Written exam']), path.join(' › '));
      await clickId(p, 'v3x-cancel');
      const keep = await dialogText(p).catch(() => '');
      R.check(`classic /${from}: Cancel asks in the app`, /Cancel this exam/.test(keep) && /Nothing will be saved/.test(keep), short(keep));
      await dialogCancel(p);
      await wait(300);
      R.check(`classic /${from}: "Keep going" keeps the exam`, pathOf(p) === '/v3/written/exam' && !!(await readKey(p, WRUNNING_KEY)), pathOf(p));
      await clickId(p, 'v3x-cancel');
      await dialogOk(p);
      R.check(`classic /${from}: cancel leaves to home`, await waitPath(p, ''), pathOf(p));
      R.check(`classic /${from}: running exam dropped`, !(await readKey(p, WRUNNING_KEY)));
      clean(p, from);
      await p.close();
    }
  }

  /* 6. the path bar of the care pages: every step a link, the subtopic "-" reads "Others", a step leads to its page */
  {
    const p = await seeded(browser, { [LS_KEY]: stateWith() });
    await openNew(p, `v3/written/care/database/${enc(SUB)}`);
    await p.waitForSelector('[data-testid="crumbs"]', { timeout: 15000 }).catch(() => {});
    let path = await crumbs(p);
    R.check('crumbs: the subtopic page shows Home › Written Subject Care › Database › <sub>', same(path, ['Home', 'Written Subject Care', 'Database', SUB]), path.join(' › '));
    const cur = await p.$$eval('[data-testid="crumbs"] [data-testid="crumb"]', els => els.map(e => e.getAttribute('aria-current')));
    R.check('crumbs: only the last step is the current page', cur.every((c, i) => (c === 'page') === (i === cur.length - 1)), JSON.stringify(cur));
    await clickCrumb(p, 'Database');
    R.check('crumbs: the subject step goes to the subject page', await waitPath(p, '/v3/written/care/database'), pathOf(p));
    await p.waitForSelector('[data-testid="v3w-sub-0"]', { timeout: 15000 }).catch(() => {});
    R.check('crumbs: the subject page lists its subtopics', !!(await count(p, '[data-testid="v3w-sub-0"]')));
    path = await crumbs(p);
    R.check('crumbs: the subject page shows Home › Written Subject Care › Database', same(path, ['Home', 'Written Subject Care', 'Database']), path.join(' › '));
    await clickCrumb(p, 'Written Subject Care');
    R.check('crumbs: the Subject Care step goes to the care page', await waitPath(p, '/v3/written/care'), pathOf(p));
    await openNew(p, 'v3/written/care/database/-');
    await p.waitForSelector('[data-testid="crumbs"]', { timeout: 15000 }).catch(() => {});
    path = await crumbs(p);
    R.check('crumbs: the subtopic "-" reads Others', same(path, ['Home', 'Written Subject Care', 'Database', 'Others']), path.join(' › '));
    await clickCrumb(p, 'Home');
    R.check('crumbs: the Home step goes home', await waitPath(p, ''), pathOf(p));
    R.check('crumbs: home has no path bar', await p.waitForFunction(() => !document.querySelector('[data-testid="crumbs"]'), { timeout: 5000 }).then(() => true, () => false));
    clean(p, 'crumbs');
    await p.close();
  }
} finally {
  await shutdown(browser);
}
process.exit(R.done('v3 written') ? 1 : 0);
