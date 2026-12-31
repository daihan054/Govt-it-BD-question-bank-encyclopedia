import { LS_KEY, ORIGIN, SNAPSHOT, clickId, launch, newPage, noNativeDialogs, readKey, reporter, short, shutdown, wait } from './harness.mjs';
import {
  DESKTOP, PHONE, contrast, count, dataJson, focusRing, h1Count, has, isDarkUi, issues, noHScroll, openV4, pathOf, tapTargets, textOf,
} from './v4-kit.mjs';

/* v4 Written Reading mode (agent W2): /v4/written/read (subjects), /v4/written/read/<topic> (subtopics) and
   /v4/written/read/<topic>/<sub> (questions with model answers, the Memorized switch, the All / Not memorized yet filter,
   pages of 20). Tree ticks subtopic -> subject -> "X / Y subjects memorized" from seeded memorized marks, the Written
   source setting cutting every list, count and tick to its questions, phone 390 and desktop 1280 (no sideways scroll,
   44 px targets, one H1, focus ring, dark mode), every expectation worked out from the built data/*.json. Run: SITE_DIR=<site> PORT=8827 node tests/v4-w2.mjs */

const R = reporter();
const snap = JSON.parse(SNAPSHOT);
const enc = encodeURIComponent;

const index = dataJson('index.json');
const topics = index.written.topics.map(t => t.topic);
const W = Object.fromEntries(topics.map(t => [t, dataJson(`written/${t}.json`)]));
const GENERAL = new Set(index.written.topics.filter(t => t.general).map(t => t.topic));
const shown = (q, src) => src === 'both' || (q.source === 'practice' ? 'practice' : 'previous') === src;

/* the progress state: the snapshot, these ids memorized, extra settings */
const state = (ids = [], settings = {}) => {
  const t = Math.floor(Date.now() / 1000);
  return JSON.stringify({ ...snap, settings: { ...snap.settings, ...settings }, memo: Object.fromEntries(ids.map(id => [id, t])) });
};

async function seeded(browser, value, view, dark = false) {
  const p = await newPage(browser, { ...view, seed: dark ? ['dark'] : [] });
  await p.evaluateOnNewDocument((v, origin, k) => {
    try {
      if (location.origin !== origin || window.top !== window || sessionStorage.getItem('__seeded2')) return;
      sessionStorage.setItem('__seeded2', '1');
      localStorage.setItem(k, v);
    } catch { /* storage blocked */ }
  }, value, ORIGIN, LS_KEY);
  return p;
}

const ok = (name, page) => R.check(`${name}: no errors, failed requests or native dialogs`, !issues(page).length && noNativeDialogs(page),
  short(issues(page).join(' | '), 300));
const until = (p, fn, ...a) => p.waitForFunction(fn, { timeout: 15000 }, ...a).then(() => true, () => false);
const rowIds = (p, prefix) => p.$$eval(`[data-testid^="${prefix}"]`, l => l.map(e => e.getAttribute('data-testid')).filter(id => !id.endsWith('-status')));
const stateOf = (p, id) => p.$eval(`[data-testid="${id}-status"]`, e => e.getAttribute('data-state')).catch(() => 'none');

async function layout(p, name) {
  R.check(`${name}: one H1`, (await h1Count(p)) === 1, String(await h1Count(p)));
  R.check(`${name}: no sideways scroll`, await noHScroll(p));
  const small = await tapTargets(p);
  R.check(`${name}: tap targets are at least 44x44`, !small.length, small.slice(0, 6).join(', '));
}

const db = W.database;
/* a Database subtopic with exactly two questions, taken from the data: ported questions make the subtopics grow */
const SUB = [...new Set(db.map(q => q.sub))].find(s => db.filter(q => q.sub === s).length === 2);
const pair = db.filter(q => q.sub === SUB);
const sql = db.filter(q => q.sub === 'SQL Queries');
const ms = W['ms-office'];
R.check('data: a Database subtopic with 2 questions exists', pair.length === 2, String(SUB));

/* subjects page: rows, groups, ticks and "X / Y subjects memorized" */
async function subjects(browser, view, tag) {
  const p = await seeded(browser, state([...pair.map(q => q.id), ...ms.map(q => q.id), sql[0].id]), view);
  await openV4(p, 'written/read');
  await p.waitForSelector('[data-testid="read-progress"]', { timeout: 15000 }).catch(() => {});
  const ids = (await rowIds(p, 'wr-topic-')).map(id => id.slice('wr-topic-'.length));
  const want = topics.filter(t => W[t].length);
  R.check(`${tag} subjects: a row per written subject, from the data`, ids.length === want.length && want.every(t => ids.includes(t)),
    `${ids.length} vs ${want.length}`);
  const inGeneral = await p.$$eval('[data-testid="wr-general"] [data-testid^="wr-topic-"]', l => l.map(e => e.getAttribute('data-testid'))
    .filter(x => !x.endsWith('-status')).map(x => x.slice(9)));
  R.check(`${tag} subjects: the General group holds the general subjects`, inGeneral.length === want.filter(t => GENERAL.has(t)).length
    && inGeneral.every(t => GENERAL.has(t)), inGeneral.join(','));
  const meta = await textOf(p, 'wr-topic-database');
  R.check(`${tag} subjects: a row shows its count and memorized number`, meta.includes(`${db.length} questions`) && meta.includes('3 memorized'), short(meta));
  R.check(`${tag} subjects: a subject all memorized is ✓`, await stateOf(p, 'wr-topic-ms-office') === 'done');
  R.check(`${tag} subjects: a partly memorized subject shows %`, await stateOf(p, 'wr-topic-database') === 'partial');
  R.check(`${tag} subjects: an untouched subject shows not started`, await stateOf(p, 'wr-topic-english') === 'none');
  const label = await p.$eval('[data-testid="wr-topic-database-status"]', e => e.getAttribute('aria-label')).catch(() => '');
  R.check(`${tag} subjects: the status badge has an aria-label`, /% done/.test(label), label);
  const rp = await textOf(p, 'read-progress');
  R.check(`${tag} subjects: "1 / N subjects memorized" with N from the data`, rp === `1 / ${want.length} subjects memorized`, rp);
  const h = await p.$eval('[data-testid="wr-topic-database"]', e => e.getBoundingClientRect().height);
  R.check(`${tag} subjects: rows are whole-row links of 56 px or more`, h >= 56, String(h));
  R.check(`${tag} subjects: the Written source chip`, await has(p, 'v4-src-written'));
  await layout(p, `${tag} subjects`);
  await clickId(p, 'wr-topic-database');
  R.check(`${tag} subjects: a row opens its subject`, await until(p, () => decodeURIComponent(location.pathname).endsWith('/v4/written/read/database')), pathOf(p));
  ok(`${tag} subjects`, p);
  await p.close();
}

/* subject page: subtopics biggest first, their ticks, the subject meter */
async function subject(browser, view, tag) {
  const p = await seeded(browser, state([...pair.map(q => q.id), sql[0].id]), view);
  await openV4(p, 'written/read/database');
  await p.waitForSelector('[data-testid="wr-sub-0"]', { timeout: 15000 }).catch(() => {});
  const n = new Map();
  db.forEach(q => n.set(q.sub, (n.get(q.sub) || 0) + 1));
  const order = [...n].sort((a, b) => b[1] - a[1]).map(([s]) => s || 'Others');
  const titles = await p.$$eval('[data-testid^="wr-sub-"]', l => l.filter(e => /^wr-sub-\d+$/.test(e.getAttribute('data-testid')))
    .map(e => e.innerText.split('\n')[0].trim()));
  R.check(`${tag} subject: every subtopic, biggest first`, titles.length === order.length && titles.every((t, i) => t === order[i]),
    short(titles.join(' | ')));
  const at = s => `wr-sub-${order.indexOf(s)}`;
  R.check(`${tag} subject: a subtopic all memorized is ✓`, await stateOf(p, at(SUB)) === 'done');
  R.check(`${tag} subject: a partly memorized subtopic shows %`, await stateOf(p, at('SQL Queries')) === 'partial');
  const tp = await textOf(p, 'topic-progress');
  R.check(`${tag} subject: the subject meter counts memorized of the subject`, tp === `3 / ${db.length} memorized`, tp);
  R.check(`${tag} subject: the meter is a progressbar`, await has(p, 'topic-meter') && !!(await p.$('[data-testid="topic-meter"] [role="progressbar"]')));
  R.check(`${tag} subject: a link to Subject Care`, (await p.$eval('[data-testid="v3w-other"]', e => e.getAttribute('href'))).endsWith('/v4/written/care/database'));
  const crumbs = await p.$$eval('[data-testid="crumb"]', l => l.map(e => e.innerText.trim()));
  R.check(`${tag} subject: crumbs end with the subject`, crumbs.length === 3 && crumbs[2] === 'Database', crumbs.join(' › '));
  await layout(p, `${tag} subject`);
  await clickId(p, at(SUB));
  R.check(`${tag} subject: a row opens its subtopic`, await until(p, s => decodeURIComponent(location.pathname).endsWith('/v4/written/read/database/' + s), SUB), pathOf(p));
  ok(`${tag} subject`, p);
  await p.close();
}

/* subtopic page: cards, tags, answer, Memorized switch, filter, reload */
async function subtopic(browser, view, tag) {
  const desk = view === DESKTOP;
  const p = await seeded(browser, state(), view);
  await openV4(p, `written/read/database/${enc(SUB)}`);
  await p.waitForSelector('[data-testid="wr-memo1"]', { timeout: 15000 }).catch(() => {});
  R.check(`${tag} sub: one card per question`, await count(p, '[data-testid^="wr-q"][data-memo]') === pair.length);
  R.check(`${tag} sub: exam tags from the data`, await count(p, '[data-testid="wr-exam"]') === pair.reduce((a, q) => a + Math.min(3, (q.exams || []).length), 0));
  const crumbs = await p.$$eval('[data-testid="crumb"]', l => l.map(e => e.innerText.trim()));
  R.check(`${tag} sub: crumbs Home › Written Reading mode › Database › subtopic`, crumbs.length === 4 && crumbs[3] === SUB, crumbs.join(' › '));
  R.check(`${tag} sub: the answer starts closed`, !(await has(p, 'wr-model0')));
  await clickId(p, 'wr-ans0-head');
  await p.waitForSelector('[data-testid="wr-model0"]', { timeout: 15000 }).catch(() => {});
  const ans = (await textOf(p, 'wr-model0')) || '';
  R.check(`${tag} sub: opening it shows the model answer`, ans.length > 20 && !ans.includes('Loading'), short(ans, 60));
  const type = await p.$eval('[data-testid="wr-model0"] [dir="auto"], [data-testid="wr-model0"] p', e => {
    const s = getComputedStyle(e); return { size: parseFloat(s.fontSize), lh: parseFloat(s.lineHeight) / parseFloat(s.fontSize) };
  }).catch(() => null);
  R.check(`${tag} sub: answer text is 17 px or more, line height 1.7 or more`, !!type && type.size >= 17 && type.lh >= 1.7, JSON.stringify(type));
  if (desk) {
    const { w, room } = await p.$eval('[data-testid="wr-q0"]', e => ({
      w: e.getBoundingClientRect().width, room: document.querySelector('[data-testid="wr-page"]').clientWidth - 48,
    }));
    R.check('desktop sub: the card is at most 1072 px and fills the area beside the side navigation', w <= 1072 && w >= 950 && Math.abs(w - room) <= 1,
      `${w} of ${room}`);
    /* the Markdown view loads on demand: until then its text stands in as plain text */
    await p.waitForSelector('[data-testid="wr-model0"] .md', { timeout: 10000 }).catch(() => {});
    const paras = await p.$$eval('[data-testid="wr-model0"] .md > :is(p, ul, ol, blockquote), [data-testid="wr-model0"] > [dir="auto"]', l => l.map(e => e.getBoundingClientRect().width));
    R.check('desktop sub: answer paragraphs (or plain text) are at most 860 px wide', paras.length > 0 && paras.every(x => x <= 860.5), paras.join(', '));
  }
  const memoOf = async () => JSON.parse((await readKey(p, LS_KEY)) || '{}').memo || {};
  const on = k => p.$eval(`[data-testid="wr-memo${k}"]`, e => e.getAttribute('aria-checked')).catch(() => null);
  const memoCount = () => textOf(p, 'memo-count');
  R.check(`${tag} sub: every card has the switch, off, 44 px`, await on(0) === 'false' && await on(1) === 'false'
    && (await p.$eval('[data-testid="wr-memo0"]', e => e.getBoundingClientRect().height)) >= 44);
  R.check(`${tag} sub: the switch sits after the Answer disclosure`, await p.evaluate(() => {
    const a = document.querySelector('[data-testid="wr-ans0"]'), m = document.querySelector('[data-testid="wr-memo0"]');
    return !!a && !!m && m.getBoundingClientRect().top >= a.getBoundingClientRect().bottom - 1;
  }));
  R.check(`${tag} sub: the count starts at 0 / 2`, (await memoCount()) === '0 / 2 memorized', await memoCount());
  await clickId(p, 'wr-memo0');
  R.check(`${tag} sub: marking one counts 1 / 2`, await until(p, () => document.querySelector('[data-testid="memo-count"]')?.innerText === '1 / 2 memorized'), await memoCount());
  R.check(`${tag} sub: the switch follows the store and the card gets its green edge`, await on(0) === 'true'
    && (await p.$eval('[data-testid="wr-q0"]', e => e.getAttribute('data-memo'))) === 'on');
  R.check(`${tag} sub: a toast confirms`, await until(p, () => /Marked as memorized/.test(document.body.innerText)));
  await wait(400);
  let m = await memoOf();
  R.check(`${tag} sub: saved in the progress state`, m[pair[0].id] > 0 && !(pair[1].id in m), JSON.stringify(m));
  await p.reload({ waitUntil: 'domcontentloaded' });
  await p.waitForSelector('[data-testid="memo-count"]', { timeout: 15000 }).catch(() => {});
  R.check(`${tag} sub: kept after a reload`, await until(p, () => document.querySelector('[data-testid="memo-count"]')?.innerText === '1 / 2 memorized')
    && await on(0) === 'true' && await on(1) === 'false');
  await clickId(p, 'memo-left');
  await wait(300);
  R.check(`${tag} sub: "Not memorized yet" shows only the one left`, await count(p, '[data-testid^="wr-q"][data-memo]') === 1
    && (await textOf(p, 'wr-q0')).includes('Question 2'), short(await textOf(p, 'wr-q0'), 60));
  await clickId(p, 'wr-memo0');
  R.check(`${tag} sub: marking it completes the subtopic`, await until(p, () => document.querySelector('[data-testid="memo-count"]')?.innerText === '2 / 2 memorized · all memorized ✓'),
    await memoCount());
  R.check(`${tag} sub: the marked card stays in place`, await count(p, '[data-testid^="wr-q"][data-memo]') === 1 && await on(0) === 'true');
  await clickId(p, 'memo-all');
  await wait(300);
  R.check(`${tag} sub: "All" shows both again`, await count(p, '[data-testid^="wr-q"][data-memo]') === 2);
  await clickId(p, 'memo-left');
  await wait(300);
  R.check(`${tag} sub: nothing left says so`, !(await has(p, 'wr-q0')) && await has(p, 'memo-none'));
  await clickId(p, 'memo-all');
  await p.waitForSelector('[data-testid="wr-memo1"]', { timeout: 5000 }).catch(() => {});
  await clickId(p, 'wr-memo1');
  R.check(`${tag} sub: unmarking counts down`, await until(p, () => document.querySelector('[data-testid="memo-count"]')?.innerText === '1 / 2 memorized'), await memoCount());
  await wait(400);
  m = await memoOf();
  R.check(`${tag} sub: an unmark is kept as a negative time`, m[pair[1].id] < 0 && m[pair[0].id] > 0, JSON.stringify(m));
  R.check(`${tag} sub: Subject Care link`, decodeURIComponent(await p.$eval('[data-testid="v3w-care"]', e => e.getAttribute('href'))).endsWith(`/v4/written/care/database/${SUB}`));
  await p.$eval('[data-testid="wr-star0"]', e => e.click());
  await wait(300);
  R.check(`${tag} sub: the star bookmarks the question`, (JSON.parse((await readKey(p, LS_KEY)) || '{}').bookmarks || []).includes(pair[0].id));
  await layout(p, `${tag} sub`);
  const misses = await focusRing(p, 8);
  R.check(`${tag} sub: keyboard focus shows a ring`, !misses.length, misses.join(', '));
  ok(`${tag} sub`, p);
  await p.close();
}

/* pages of 20, numbering across pages */
async function pages(browser) {
  const big = topics.flatMap(t => {
    const n = new Map();
    W[t].forEach(q => n.set(q.sub, (n.get(q.sub) || 0) + 1));
    return [...n].filter(([, c]) => c > 20).map(([s, c]) => ({ t, s, c }));
  })[0];
  if (!big) { R.check('pages: a subtopic with more than 20 questions exists', false); return; }
  const p = await seeded(browser, state(), PHONE);
  await openV4(p, `written/read/${big.t}/${big.s ? enc(big.s) : '-'}`);
  await p.waitForSelector('[data-testid="pageno"]', { timeout: 15000 }).catch(() => {});
  const all = Math.ceil(big.c / 20);
  R.check('pages: 20 a page, the page count from the data', await count(p, '[data-testid^="wr-q"][data-memo]') === 20 && (await textOf(p, 'pageno')) === `Page 1 of ${all}`,
    await textOf(p, 'pageno'));
  await clickId(p, 'next');
  await until(p, () => /^Page 2/.test(document.querySelector('[data-testid="pageno"]')?.innerText || ''));
  R.check('pages: Next shows page 2, numbering goes on', (await textOf(p, 'wr-q0')).includes('Question 21'), short(await textOf(p, 'wr-q0'), 40));
  const top = await p.$eval('[data-testid="wr-page"]', e => (e.scrollTop ?? 0) + (e.querySelector('*')?.scrollTop ?? 0)).catch(() => 0);
  R.check('pages: a page change goes back to the top', top < 50, String(top));
  ok('pages', p);
  await p.close();
}

/* the Written source setting ('previous', 'practice', 'both') cuts Reading mode to its questions: the subjects and their
   counts, "X / Y subjects memorized", the subtopics, the subtopic list and memorized tally, the practice tags and the
   hub tick */
async function source(browser) {
  const prac = Object.values(W).flat().filter(q => shown(q, 'practice'));
  R.check('data: the written bank has practice questions', prac.length > 0, String(prac.length));
  if (!prac.length) return;
  const pt = prac[0].topic;
  const pn = new Map();
  prac.filter(q => q.topic === pt).forEach(q => pn.set(q.sub, (pn.get(q.sub) || 0) + 1));
  const ps = [...pn].sort((a, b) => b[1] - a[1])[0][0];
  const none = topics.find(t => !W[t].some(q => shown(q, 'practice')));
  for (const src of ['previous', 'practice', 'both']) {
    const keep = q => shown(q, src);
    const want = topics.map(t => [t, W[t].filter(keep).length]).filter(([, n]) => n > 0);
    const p = await seeded(browser, state([], { wQuestionSource: src }), src === 'practice' ? DESKTOP : PHONE);
    await openV4(p, 'written/read');
    await p.waitForSelector('[data-testid="read-progress"]', { timeout: 15000 }).catch(() => {});
    const ids = (await rowIds(p, 'wr-topic-')).map(id => id.slice(9));
    R.check(`source ${src}: only the subjects with ${src} questions`, ids.length === want.length && want.every(([t]) => ids.includes(t)),
      `${ids.length} vs ${want.length}: ${ids.join(',')}`);
    const metas = await Promise.all(want.map(([t]) => textOf(p, `wr-topic-${t}`)));
    const bad = want.filter(([, n], i) => !new RegExp(`(^|\\D)${n} question`).test(metas[i] || '')).map(([t]) => t);
    R.check(`source ${src}: every subject row counts only those`, !bad.length, bad.join(','));
    const rp = await textOf(p, 'read-progress');
    R.check(`source ${src}: "0 / ${want.length} subjects memorized"`, rp === `0 / ${want.length} subjects memorized`, rp);
    R.check(`source ${src}: the chip names the source`, ((await textOf(p, 'v4-src-written')) || '').toLowerCase()
      .includes(src === 'both' ? '' : src === 'practice' ? 'practice' : 'previous'), await textOf(p, 'v4-src-written'));

    const subs = new Set(W[pt].filter(keep).map(q => q.sub));
    await openV4(p, `written/read/${pt}`);
    await p.waitForSelector('[data-testid="wr-sub-0"], [data-testid="wr-empty"]', { timeout: 15000 }).catch(() => {});
    const n = (await rowIds(p, 'wr-sub-')).filter(id => /^wr-sub-\d+$/.test(id)).length;
    R.check(`source ${src}: the subject page lists only its subtopics with ${src} questions`, n === subs.size, `${n} vs ${subs.size}`);

    const inSub = W[pt].filter(q => q.sub === ps && keep(q));
    await openV4(p, `written/read/${pt}/${ps ? enc(ps) : '-'}`);
    await p.waitForSelector('[data-testid="wr-q0"], [data-testid="wr-empty"]', { timeout: 15000 }).catch(() => {});
    if (!inSub.length) {
      R.check(`source ${src}: a subtopic with no ${src} questions is empty`, await has(p, 'wr-empty') && !(await has(p, 'wr-q0')));
    } else {
      const mc = await textOf(p, 'memo-count');
      R.check(`source ${src}: the subtopic tally counts only those`, (mc || '').startsWith(`0 / ${inSub.length} memorized`), mc);
      R.check(`source ${src}: the subtopic lists only those`, (await count(p, '[data-testid^="wr-q"][data-memo]')) === Math.min(20, inSub.length)
        || (await rowIds(p, 'wr-q')).filter(id => /^wr-q\d+$/.test(id)).length === Math.min(20, inSub.length));
      const tag = await has(p, 'wr-practice');
      R.check(`source ${src}: practice tags ${src === 'previous' ? 'are gone' : 'are shown'}`, tag === (src !== 'previous'));
    }
    if (src === 'practice') {
      await openV4(p, `written/read/${none}`);
      await p.waitForSelector('[data-testid="wr-empty"]', { timeout: 15000 }).catch(() => {});
      R.check('source practice: a subject with no practice questions is empty', await has(p, 'wr-empty'));
    }
    ok(`source ${src}`, p);
    await p.close();
  }

  const all = prac.map(q => q.id);
  for (const [src, done] of [['practice', true], ['previous', false]]) {
    const p = await seeded(browser, state(all, { wQuestionSource: src }), PHONE);
    await openV4(p, 'written');
    await p.waitForSelector('[data-testid="v3w-read-tile-status"]', { timeout: 15000 }).catch(() => {});
    if (done) await until(p, () => document.querySelector('[data-testid="v3w-read-tile-status"]')?.getAttribute('data-state') === 'done');
    const st = await stateOf(p, 'v3w-read-tile');
    R.check(`source ${src}: every practice question memorized makes the Reading mode tile ${done ? 'done' : 'not done'}`, (st === 'done') === done, st);
    ok(`source ${src} hub`, p);
    await p.close();
  }
}

/* every written question memorized: every subject ✓ and the section done */
async function full(browser) {
  const ids = dataJson('ids.json').written.map(([id]) => id);
  const p = await seeded(browser, state(ids), DESKTOP);
  await openV4(p, 'written/read');
  await p.waitForSelector('[data-testid="read-progress"]', { timeout: 15000 }).catch(() => {});
  const n = topics.filter(t => W[t].length).length;
  R.check('tree: every subject memorized gives the section its ✓', (await textOf(p, 'read-progress')) === `${n} / ${n} subjects memorized ✓`, await textOf(p, 'read-progress'));
  const states = await p.$$eval('[data-testid^="wr-topic-"][data-testid$="-status"]', l => l.map(e => e.getAttribute('data-state')));
  R.check('tree: every subject row is ✓', states.length === n && states.every(s => s === 'done'), states.join(','));
  await openV4(p, `written/read/database/${enc(SUB)}`);
  await p.waitForSelector('[data-testid="memo-count"]', { timeout: 15000 }).catch(() => {});
  R.check('tree: a subtopic all memorized shows the green banner', (await textOf(p, 'memo-count')).endsWith('all memorized ✓'));
  ok('tree', p);
  await p.close();
}

async function darkAndMisc(browser) {
  const d = await seeded(browser, state([sql[0].id]), PHONE, true);
  await openV4(d, `written/read/database/${enc(SUB)}`);
  await d.waitForSelector('[data-testid="wr-q0"]', { timeout: 15000 }).catch(() => {});
  R.check('dark: the reading page is dark', await isDarkUi(d));
  const bad = await contrast(d, ['[data-testid="memo-count"]', '[data-testid="wr-q0"] [dir="auto"]', '[data-testid="wr-memo0-text"]']);
  R.check('dark: text passes AA', !bad.length, bad.slice(0, 4).join(' ; '));
  await openV4(d, 'written/read');
  await d.waitForSelector('[data-testid^="wr-topic-"]', { timeout: 15000 }).catch(() => {});
  const bad2 = await contrast(d, ['[data-testid^="wr-topic-"] [dir="auto"]', '[data-testid="read-progress"]']);
  R.check('dark: subject rows pass AA', !bad2.length, bad2.slice(0, 4).join(' ; '));
  ok('dark', d);
  await d.close();

  const u = await seeded(browser, state(), PHONE);
  await openV4(u, 'written/read/no-such-subject');
  await u.waitForSelector('[data-testid="wr-empty"]', { timeout: 15000 }).catch(() => {});
  R.check('unknown subject: "No questions here."', await has(u, 'wr-empty'));
  await openV4(u, 'written/read/no-such-subject/x');
  await u.waitForSelector('[data-testid="wr-empty"]', { timeout: 15000 }).catch(() => {});
  R.check('unknown subtopic: "No questions here."', await has(u, 'wr-empty'));
  ok('unknown', u);
  await u.close();
}

/* a page whose data file (matching re) answers 500 */
async function broken(browser, re, path, view = PHONE) {
  const p = await newPage(browser, { ...view });
  await p.setRequestInterception(true);
  p.on('request', r => (re.test(r.url()) ? r.respond({ status: 500, body: '' }) : r.continue()));
  await openV4(p, path);
  await p.waitForSelector('[data-testid="v4-error"], [data-testid^="wr-ans-error"], [data-testid="wr-empty"]', { timeout: 20000 }).catch(() => {});
  return p;
}

/* failed loads show the error state with a retry, never "No questions here." or "(Answer not found)"; a retry that
   then works shows the page */
async function failing(browser) {
  const longest = index.written.topics.flatMap(t => t.subs.map(s => [t.topic, s.sub])).sort((a, b) => b[1].length - a[1].length)[0];
  for (const path of ['written/read', 'written/read/database', `written/read/database/${enc(SUB)}`]) {
    const p = await broken(browser, /\/data\/index\.json/, path);
    R.check(`error: a failed index.json on /${path} shows the error state`, await has(p, 'v4-error') && await has(p, 'v4-error-retry'));
    await p.close();
  }
  for (const path of ['written/read/database', `written/read/database/${enc(SUB)}`]) {
    const p = await broken(browser, /\/data\/written\/database\.json/, path);
    R.check(`error: a failed subject file on /${path} shows the error state, not "No questions here."`,
      await has(p, 'v4-error') && !(await has(p, 'wr-empty')));
    await p.close();
  }
  let fail = true;
  const p = await newPage(browser, { ...PHONE });
  await p.setRequestInterception(true);
  p.on('request', r => (fail && /\/data\/answers\/database\.json/.test(r.url()) ? r.respond({ status: 500, body: '' }) : r.continue()));
  await openV4(p, `written/read/database/${enc(SUB)}`);
  await p.waitForSelector('[data-testid="wr-q0"]', { timeout: 15000 }).catch(() => {});
  await clickId(p, 'wr-ans0-head');
  await p.waitForSelector('[data-testid="wr-ans-error0"]', { timeout: 15000 }).catch(() => {});
  R.check('error: failed model answers show the error state, not "(Answer not found)"', await has(p, 'wr-ans-error0')
    && !(await textOf(p, 'wr-q0')).includes('(Answer not found)'), short(await textOf(p, 'wr-q0')));
  fail = false;
  await clickId(p, 'wr-ans-error0-retry');
  await p.waitForSelector('[data-testid="wr-model0"]', { timeout: 15000 }).catch(() => {});
  R.check('error: Try again then shows the model answer', await has(p, 'wr-model0'), short(await textOf(p, 'wr-q0')));
  await p.close();

  const l = await newPage(browser, { ...PHONE });
  await openV4(l, `written/read/${longest[0]}/${enc(longest[1])}`);
  await l.waitForSelector('[data-testid="wr-subtag"]', { timeout: 15000 }).catch(() => {});
  const fits = await l.$eval('[data-testid="wr-q0"]', c => {
    const cb = c.getBoundingClientRect(); const t = c.querySelector('[data-testid="wr-subtag"]').getBoundingClientRect();
    return t.right <= cb.right + 0.5 && t.left >= cb.left - 0.5;
  }).catch(() => false);
  R.check(`phone: the longest subtopic tag (${longest[1].length} chars) wraps inside its card`, fits);
  await l.close();
}

const browser = await launch();
try {
  for (const [name, t] of [
    ['phone subjects', b => subjects(b, PHONE, 'phone')], ['desktop subjects', b => subjects(b, DESKTOP, 'desktop')],
    ['phone subject', b => subject(b, PHONE, 'phone')], ['desktop subject', b => subject(b, DESKTOP, 'desktop')],
    ['phone sub', b => subtopic(b, PHONE, 'phone')], ['desktop sub', b => subtopic(b, DESKTOP, 'desktop')],
    ['pages', pages], ['source', source], ['full', full], ['dark', darkAndMisc], ['failing', failing],
  ]) {
    try { await t(browser); } catch (e) { R.check(`${name}: ran to the end`, false, short(e && e.stack || e, 400)); }
  }
} finally {
  await shutdown(browser);
}
process.exit(R.done('v4-w2') ? 1 : 0);
