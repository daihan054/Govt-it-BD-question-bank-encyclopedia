import { LS_KEY, SNAPSHOT, clickId, launch, newPage, noNativeDialogs, reporter, short, shutdown, wait } from './harness.mjs';
import { DESKTOP, PHONE, SITE_TITLE, count, dataJson, focusRing, h1Count, has, isDarkUi, issues, noHScroll, openV4, pathOf, tapTargets, textOf } from './v4-kit.mjs';

/* v4 Written hub and Subject Care (src/features/v4/written/care): the hub's four sections with the section ticks and the
   running-exam card, the subject list (IT / General, counts, ✓ / %, "X / Y subjects complete"), the subject page
   (subtopic rows biggest first, ✓ / %), and the subtopic page (cover meter / ✓ banner, left note, Reading mode link,
   sticky "Take an exam with these" with the count sheet, and the question list: draft, Show / Hide answer, self-grade
   that opens the next one, star, pager). Every expectation comes from the built data/*.json. Phone 390 and desktop
   1280: one H1, page title, no sideways scroll, 44 px tap targets, focus ring, dark mode, no errors.
   Run: SITE_DIR=<build> PORT=8826 node tests/v4-w1.mjs */

const R = reporter();
const snap = JSON.parse(SNAPSHOT);
const index = dataJson('index.json');
const TOPICS = index.written.topics;
const GENERAL = ['gk', 'bangla', 'english', 'math'];
const qCount = n => `${n} question${n === 1 ? '' : 's'}`;
const enc = encodeURIComponent;
const subParam = s => (s ? enc(s) : '-');
const at = new Date().toISOString();
const graded = ids => JSON.stringify({ ...snap, written: [...snap.written, ...ids.map(id => ({ id, grade: 'ok', at }))] });

const small = [...TOPICS].filter(t => t.n > 1 && t.subs.length > 1).sort((a, b) => a.n - b.n)[0];
const smallQs = dataJson(`written/${small.topic}.json`);
const bigTopic = TOPICS.find(t => t.subs.some(s => s.n > 20));
const bigSub = bigTopic.subs.find(s => s.n > 20);

const ok = (name, page, extra = []) => R.check(name, !issues(page).length && !extra.length && noNativeDialogs(page), short([...issues(page), ...extra].join(' | '), 300));
const statusOf = (page, id) => page.$eval(`[data-testid="${id}-status"]`, e => e.getAttribute('data-state')).catch(() => null);
const aria = (page, id) => page.$eval(`[data-testid="${id}-status"]`, e => e.getAttribute('aria-label')).catch(() => null);

async function seeded(browser, state, view, extra = []) {
  const p = await newPage(browser, { seed: extra, ...view });
  if (state) {
    await p.evaluateOnNewDocument((k, v) => {
      if (sessionStorage.getItem('__w1')) return;
      sessionStorage.setItem('__w1', '1');
      localStorage.setItem(k, v);
    }, LS_KEY, state);
  }
  return p;
}

/* the checks every screen gets */
async function frame(p, tag, title) {
  R.check(`${tag}: one H1`, (await h1Count(p)) === 1, String(await h1Count(p)));
  if (title) R.check(`${tag}: document title`, (await p.title()).includes(SITE_TITLE) && (await p.title()).startsWith(title), await p.title());
  R.check(`${tag}: no sideways scroll`, await noHScroll(p));
  const t = await tapTargets(p);
  R.check(`${tag}: tap targets are at least 44x44`, !t.length, t.join(', '));
}

async function hub(browser, view, vn) {
  const p = await seeded(browser, null, view, ['snapshot', 'wrunning']);
  await openV4(p, 'written');
  await p.waitForSelector('[data-testid="v3w-care-tile"]', { timeout: 15000 }).catch(() => {});
  await frame(p, `${vn} hub`, 'Written');
  R.check(`${vn} hub: five sections (with Custom Exam)`, (await count(p, '[data-testid="v3w-hub"] [role="link"]')) === 5);
  R.check(`${vn} hub: the running written exam card links to /v4/written/exam`, await has(p, 'v3w-running')
    && (await p.$eval('[data-testid="v3w-running-go"]', e => e.getAttribute('href'))).endsWith('/v4/written/exam'));
  R.check(`${vn} hub: Subject Care and Reading mode carry a status badge`, !!(await aria(p, 'v3w-care-tile')) && !!(await aria(p, 'v3w-read-tile')));
  const hrefs = await p.$$eval('[data-testid="v3w-hub"] [role="link"]', l => l.map(e => decodeURIComponent(e.getAttribute('href'))));
  R.check(`${vn} hub: links stay in /v4`, hrefs.every(h => h.includes('/v4/written/') || h.includes('/v4/weak/written')), hrefs.join(' '));
  R.check(`${vn} hub: the written source chip`, await has(p, 'v4-src-written'));
  if (vn === 'desktop') {
    const f = await focusRing(p, 6);
    R.check('desktop hub: focus ring on every Tab stop', !f.length, f.join(', '));
  }
  ok(`${vn} hub: no errors`, p);
  await p.close();
}

async function subjects(browser, view, vn) {
  const p = await seeded(browser, graded(smallQs.map(q => q.id)), view);
  await openV4(p, 'written/care');
  await p.waitForSelector('[data-testid="care-progress"]', { timeout: 15000 }).catch(() => {});
  await frame(p, `${vn} subjects`, 'Written Subject Care');
  const rows = await p.$$eval('[data-testid^="v3w-topic-"][role="link"]', l => l.map(e => e.getAttribute('data-testid').slice(10)));
  R.check(`${vn} subjects: one row per written subject in index.json`, rows.length === TOPICS.length && TOPICS.every(t => rows.includes(t.topic)),
    `${rows.length} / ${TOPICS.length}`);
  const it = await p.$$eval('[data-testid="wc-it"] [data-testid^="v3w-topic-"][role="link"]', l => l.map(e => e.getAttribute('data-testid').slice(10)));
  R.check(`${vn} subjects: IT subjects first, General apart`, it.length && it.every(k => !GENERAL.includes(k))
    && it.length === TOPICS.filter(t => !GENERAL.includes(t.topic)).length, it.join(','));
  const meta = await textOf(p, `v3w-topic-${small.topic}`);
  R.check(`${vn} subjects: the row counts its questions and the got-right`, meta.includes(qCount(small.n)) && meta.includes(`got ${small.n} right`), meta);
  R.check(`${vn} subjects: the fully got-right subject has ✓`, (await statusOf(p, `v3w-topic-${small.topic}`)) === 'done');
  const cp = (await textOf(p, 'care-progress')) || '';
  R.check(`${vn} subjects: "1 / N subjects complete"`, cp.includes(`1 / ${TOPICS.length} subjects complete`), cp);
  await clickId(p, `v3w-topic-${small.topic}`);
  await p.waitForSelector('[data-testid="v3w-subs"]', { timeout: 15000 }).catch(() => {});
  R.check(`${vn} subjects: a row opens its subject page`, pathOf(p) === `/v4/written/care/${small.topic}`, pathOf(p));
  ok(`${vn} subjects: no errors`, p);
  await p.close();
}

async function subject(browser, view, vn) {
  const first = smallQs.filter(q => q.sub === small.subs[0].sub).map(q => q.id);
  const p = await seeded(browser, graded(first), view);
  await openV4(p, `written/care/${small.topic}`);
  await p.waitForSelector('[data-testid="v3w-subs"]', { timeout: 15000 }).catch(() => {});
  await frame(p, `${vn} subject`);
  const want = [...new Map(smallQs.map(q => [q.sub, 0])).keys()].map(s => [s, smallQs.filter(q => q.sub === s).length])
    .sort((a, b) => b[1] - a[1]);
  const n = await count(p, '[data-testid^="v3w-sub-"][role="link"]');
  R.check(`${vn} subject: one row per subtopic`, n === want.length, `${n} / ${want.length}`);
  const metas = await p.$$eval('[data-testid^="v3w-sub-"][role="link"]', l => l.map(e => e.innerText));
  R.check(`${vn} subject: biggest first, with counts`, want.every(([, c], i) => metas[i] && metas[i].includes(qCount(c))), metas.join(' | '));
  const firstRow = want.findIndex(([s]) => s === small.subs[0].sub);
  R.check(`${vn} subject: the got-right subtopic has ✓, the others not`, (await statusOf(p, `v3w-sub-${firstRow}`)) === 'done'
    && (await statusOf(p, `v3w-sub-${firstRow === 0 ? 1 : 0}`)) !== 'done');
  R.check(`${vn} subject: header meter counts the complete subtopics`, ((await textOf(p, 'wc-subs-progress')) || '').includes(`1 / ${want.length} subtopics complete`));
  R.check(`${vn} subject: Reading mode link`, decodeURIComponent(await p.$eval('[data-testid="v3w-other"]', e => e.getAttribute('href'))).endsWith(`/v4/written/read/${small.topic}`));
  ok(`${vn} subject: no errors`, p);
  await p.close();
}

async function sub(browser, view, vn) {
  const p = await seeded(browser, SNAPSHOT, view);
  const path = `written/care/${bigTopic.topic}/${subParam(bigSub.sub)}`;
  await openV4(p, path);
  await p.waitForSelector('[data-testid="wq0"]', { timeout: 15000 }).catch(() => {});
  await frame(p, `${vn} sub`, bigSub.sub);
  R.check(`${vn} sub: the count line from the data`, ((await textOf(p, 'wc-count')) || '').startsWith(qCount(bigSub.n)));
  R.check(`${vn} sub: 20 questions a page`, (await count(p, '[data-testid^="wq"][data-testid$="-star"]')) === 20);
  R.check(`${vn} sub: pager "Page 1 of N"`, (await textOf(p, 'pageno')) === `Page 1 of ${Math.ceil(bigSub.n / 20)}`, await textOf(p, 'pageno'));
  R.check(`${vn} sub: cover meter from the progress`, await has(p, 'v3w-cover') && ((await textOf(p, 'v3w-meter')) || '').includes(`/${bigSub.n}`));
  R.check(`${vn} sub: Reading mode link`, decodeURIComponent(await p.$eval('[data-testid="v3w-read"]', e => e.getAttribute('href')))
    .endsWith(`/v4/written/read/${bigTopic.topic}/${bigSub.sub}`));
  if (vn === 'phone') {
    const sticky = await p.$eval('[data-testid="v4-sticky"]', e => getComputedStyle(e).position).catch(() => null);
    R.check('phone sub: "Take an exam with these" is sticky', sticky === 'sticky', String(sticky));
  }

  await clickId(p, 'wans0-head');
  await p.waitForSelector('[data-testid="draft0"]', { timeout: 8000 }).catch(() => {});
  await p.type('[data-testid="draft0"]', 'my key points');
  await wait(600);
  const st = JSON.parse(await p.evaluate(k => localStorage.getItem(k), LS_KEY));
  const q0 = await p.$eval('[data-testid="wq0"]', e => e.innerText);
  R.check(`${vn} sub: the draft is saved`, Object.values(st.drafts || {}).includes('my key points'));
  await clickId(p, 'show0');
  await p.waitForSelector('[data-testid="model0"]', { timeout: 15000 }).catch(() => {});
  R.check(`${vn} sub: Show answer loads the model answer`, ((await textOf(p, 'model0')) || '').length > 20);
  await clickId(p, 'hide0');
  await wait(300);
  R.check(`${vn} sub: Hide answer brings back Show answer`, !(await has(p, 'model0')) && await has(p, 'show0'));
  await clickId(p, 'show0');
  await p.waitForSelector('[data-testid="g0-ok"]', { timeout: 15000 }).catch(() => {});
  const before = (JSON.parse(await p.evaluate(k => localStorage.getItem(k), LS_KEY)).written || []).length;
  await clickId(p, 'g0-ok');
  await wait(500);
  const after = JSON.parse(await p.evaluate(k => localStorage.getItem(k), LS_KEY)).written || [];
  R.check(`${vn} sub: self-grade is saved`, after.length === before + 1 && after[after.length - 1].grade === 'ok', short(q0, 60));
  R.check(`${vn} sub: grading closes this one and opens the next`, !(await has(p, 'draft0')) && await has(p, 'draft1'));
  R.check(`${vn} sub: the card shows "Now: Got it"`, await has(p, 'wnow0'));
  await clickId(p, 'wq0-star');
  await wait(300);
  R.check(`${vn} sub: star bookmarks the question`, (JSON.parse(await p.evaluate(k => localStorage.getItem(k), LS_KEY)).bookmarks || []).length === (snap.bookmarks || []).length + 1);

  await clickId(p, 'next');
  await wait(500);
  R.check(`${vn} sub: Next goes to page 2`, (await textOf(p, 'pageno')) === `Page 2 of ${Math.ceil(bigSub.n / 20)}`);

  const where = await p.$eval('[data-testid="v3w-exam"]', e => (e.closest('[data-testid="v4-header"]') ? 'header'
    : e.closest('[data-testid="v4-sticky"]') ? 'sticky' : 'other')).catch(() => 'missing');
  R.check(`${vn} sub: "Take an exam" sits ${vn === 'desktop' ? 'top right in the header' : 'in the sticky bottom bar'}`,
    where === (vn === 'desktop' ? 'header' : 'sticky'), where);
  await clickId(p, 'v3w-exam');
  await p.waitForSelector('[data-testid="v4-count-ok"]', { visible: true, timeout: 8000 }).catch(() => {});
  R.check(`${vn} sub: the count sheet opens with the subtopic's total`, ((await textOf(p, 'v4-count')) || '').includes(String(bigSub.n)));
  R.check(`${vn} sub: the "unread first" note after a start`, ((await textOf(p, 'v4-count')) || '').includes('unread questions come first'));
  await clickId(p, 'v4-count-ok');
  await p.waitForFunction(() => location.pathname.endsWith('/v4/written/exam'), { timeout: 10000 }).catch(() => {});
  R.check(`${vn} sub: Start opens the v4 written exam`, pathOf(p) === '/v4/written/exam', pathOf(p));
  const run = await p.evaluate(() => localStorage.getItem('livemcq-written-running'));
  R.check(`${vn} sub: a written exam is running`, !!run, short(run || '', 80));
  ok(`${vn} sub: no errors`, p);
  await p.close();
}

async function done(browser) {
  const subQs = smallQs.filter(q => q.sub === small.subs[0].sub);
  const p = await seeded(browser, graded(subQs.map(q => q.id)), PHONE);
  await openV4(p, `written/care/${small.topic}/${subParam(small.subs[0].sub)}`);
  await p.waitForSelector('[data-testid="v3w-done"]', { timeout: 15000 }).catch(() => {});
  R.check('done: every question got right shows the ✓ banner', ((await textOf(p, 'v3w-done')) || '').includes(`all ${subQs.length} questions`));
  ok('done: no errors', p);
  await p.close();
}

async function dark(browser) {
  const p = await seeded(browser, SNAPSHOT, PHONE, ['dark']);
  for (const path of ['written', 'written/care', `written/care/${small.topic}`, `written/care/${small.topic}/${subParam(small.subs[0].sub)}`]) {
    await openV4(p, path);
    await wait(400);
    R.check(`dark ${path}: dark theme, no sideways scroll, one H1`, await isDarkUi(p) && await noHScroll(p) && (await h1Count(p)) === 1);
  }
  ok('dark: no errors', p);
  await p.close();
}

async function failing(browser) {
  const p = await newPage(browser, { seed: ['snapshot'], ...PHONE });
  await p.setRequestInterception(true);
  p.on('request', r => (r.url().includes('/data/index.json') ? r.respond({ status: 404, body: '' }) : r.continue()));
  await openV4(p, 'written/care');
  await p.waitForSelector('[data-testid="v4-error"]', { timeout: 20000 }).catch(() => {});
  R.check('error: a failed index.json shows the error state with retry', await has(p, 'v4-error'));
  await p.close();
}

const browser = await launch();
try {
  for (const [view, vn] of [[PHONE, 'phone'], [DESKTOP, 'desktop']]) {
    for (const t of [hub, subjects, subject, sub]) {
      try { await t(browser, view, vn); } catch (e) { R.check(`${vn} ${t.name}: ran to the end`, false, short(e && e.stack || e, 400)); }
    }
  }
  for (const t of [done, dark, failing]) {
    try { await t(browser); } catch (e) { R.check(`${t.name}: ran to the end`, false, short(e && e.stack || e, 400)); }
  }
} finally {
  await shutdown(browser);
}
process.exit(R.done('v4-w1') ? 1 : 0);
