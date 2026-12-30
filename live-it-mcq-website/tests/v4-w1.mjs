import { LS_KEY, SNAPSHOT, clickId, launch, newPage, noNativeDialogs, reporter, short, shutdown, wait } from './harness.mjs';
import { DESKTOP, PHONE, SITE_TITLE, count, dataJson, focusRing, h1Count, has, isDarkUi, issues, noHScroll, openV4, pathOf, tapTargets, textOf } from './v4-kit.mjs';

/* v4 Written hub and Subject Care (src/features/v4/written/care): the hub's four sections with the section ticks and the
   running-exam card, the subject list (IT / General, counts, ✓ / %, "X / Y subjects complete"), the subject page
   (subtopic rows biggest first, ✓ / %), and the subtopic page (cover meter / ✓ banner, left note, Reading mode link,
   sticky "Take an exam with these" with the count sheet, and the question list: draft, Show / Hide answer, self-grade
   that opens the next one, star, pager), and the Written source setting ('previous', 'practice', 'both') cutting the
   subjects, subtopics, counts, count sheet, drawn questions and hub tick to its questions. Every expectation comes from
   the built data/*.json. Phone 390 and desktop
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
const W = Object.fromEntries(TOPICS.map(t => [t.topic, dataJson(`written/${t.topic}.json`)]));
const shown = (q, src) => src === 'both' || (q.source === 'practice' ? 'practice' : 'previous') === src;
const withSrc = (src, ids = []) => JSON.stringify({
  ...snap, settings: { ...snap.settings, wQuestionSource: src }, written: [...snap.written, ...ids.map(id => ({ id, grade: 'ok', at }))],
});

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

/* at each desktop width the element fills the content area (at most max px) and nothing sticks out of its card; ends
   back at DESKTOP */
async function wide(p, tag, id, max, cols) {
  for (const width of [1024, 1280, 1525, 1920]) {
    await p.setViewport({ ...DESKTOP, width });
    await wait(300);
    const m = await p.evaluate(id => {
      const el = document.querySelector(`[data-testid="${id}"]`), main = el?.closest('[data-testid="v4-page"]')?.querySelector('.lm-fade');
      if (!main) return null;
      const st = getComputedStyle(main), box = el.getBoundingClientRect();
      const inner = main.clientWidth - parseFloat(st.paddingLeft) - parseFloat(st.paddingRight);
      const grid = getComputedStyle(el).display === 'grid' ? getComputedStyle(el).gridTemplateColumns.split(' ').length : 0;
      const out = [...el.querySelectorAll('[role="link"], [role="button"], [role="progressbar"], textarea')]
        .filter(e => { const r = e.getBoundingClientRect(); return r.width && (r.right > box.right + 1 || r.left < box.left - 1); }).length;
      return { w: Math.round(box.width), inner: Math.round(inner), grid, out };
    }, id);
    R.check(`${tag} at ${width}: ${id} fills the content area, nothing overflows${cols ? `, ${cols[width]} column(s)` : ''}`,
      !!m && Math.abs(m.w - m.inner) <= 2 && m.inner <= max && m.inner >= Math.min(max - 2, width - 330) && !m.out
      && (!cols || m.grid === cols[width]) && await noHScroll(p), JSON.stringify(m));
  }
  await p.setViewport(DESKTOP);
  await wait(300);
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
    await wide(p, 'desktop hub', 'v3w-hub', 1232, { 1024: 1, 1280: 2, 1525: 2, 1920: 2 });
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
  if (vn === 'desktop') await wide(p, 'desktop subject', 'v3w-subs', 1232, { 1024: 2, 1280: 3, 1525: 3, 1920: 3 });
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

  if (vn === 'desktop') {
    await wide(p, 'desktop sub', 'v3w-cover', 1072);
    await wide(p, 'desktop sub', 'wq0', 1072);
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

/* the Written source setting: Subject Care lists, counts and draws only the questions of that source */
async function source(browser) {
  const prac = Object.values(W).flat().filter(q => shown(q, 'practice'));
  R.check('data: the written bank has practice questions', prac.length > 0, String(prac.length));
  if (!prac.length) return;
  const pt = prac[0].topic;
  const pn = new Map();
  prac.filter(q => q.topic === pt).forEach(q => pn.set(q.sub, (pn.get(q.sub) || 0) + 1));
  const ps = [...pn].sort((a, b) => b[1] - a[1])[0][0];
  const none = TOPICS.find(t => !W[t.topic].some(q => shown(q, 'practice'))).topic;
  for (const src of ['previous', 'practice', 'both']) {
    const keep = q => shown(q, src);
    const want = TOPICS.map(t => [t.topic, W[t.topic].filter(keep).length]).filter(([, n]) => n > 0);
    const p = await seeded(browser, withSrc(src), DESKTOP);
    await openV4(p, 'written/care');
    await p.waitForSelector('[data-testid="care-progress"]', { timeout: 15000 }).catch(() => {});
    const rows = await p.$$eval('[data-testid^="v3w-topic-"][role="link"]', l => l.map(e => e.getAttribute('data-testid').slice(10)));
    R.check(`source ${src}: Subject Care lists only the subjects with ${src} questions`, rows.length === want.length
      && want.every(([t]) => rows.includes(t)), `${rows.length} vs ${want.length}: ${rows.join(',')}`);
    const metas = await Promise.all(want.map(([t]) => textOf(p, `v3w-topic-${t}`)));
    const bad = want.filter(([, n], i) => !new RegExp(`(^|\\D)${qCount(n)}`).test(metas[i] || '')).map(([t]) => t);
    R.check(`source ${src}: every subject row counts only those`, !bad.length, bad.join(','));
    const cp = (await textOf(p, 'care-progress')) || '';
    R.check(`source ${src}: "X / ${want.length} subjects complete"`, cp.includes(`/ ${want.length} subjects complete`), cp);

    const subQs = W[pt].filter(keep);
    const subs = new Set(subQs.map(q => q.sub));
    await openV4(p, `written/care/${pt}`);
    await p.waitForSelector('[data-testid="v3w-subs"], [data-testid="wc-empty"]', { timeout: 15000 }).catch(() => {});
    const n = await count(p, '[data-testid^="v3w-sub-"][role="link"]');
    R.check(`source ${src}: the subject page lists only its subtopics with ${src} questions`, n === subs.size, `${n} vs ${subs.size}`);

    const inSub = W[pt].filter(q => q.sub === ps && keep(q));
    await openV4(p, `written/care/${pt}/${subParam(ps)}`);
    await p.waitForSelector('[data-testid="wq0"], [data-testid="wc-empty"]', { timeout: 15000 }).catch(() => {});
    if (!inSub.length) {
      R.check(`source ${src}: a subtopic with no ${src} questions is empty, with no exam button`, await has(p, 'wc-empty') && !(await has(p, 'v3w-exam')));
    } else {
      R.check(`source ${src}: the subtopic count line counts only those`, ((await textOf(p, 'wc-count')) || '').startsWith(qCount(inSub.length)),
        await textOf(p, 'wc-count'));
      R.check(`source ${src}: the subtopic lists only those`, (await count(p, '[data-testid^="wq"][data-testid$="-star"]')) === Math.min(20, inSub.length));
      await clickId(p, 'v3w-exam');
      await p.waitForSelector('[data-testid="v4-count-ok"]', { visible: true, timeout: 8000 }).catch(() => {});
      R.check(`source ${src}: the count sheet total is the ${src} count`, ((await textOf(p, 'v4-count')) || '').includes(String(inSub.length)));
      await clickId(p, 'v4-count-ok');
      await p.waitForFunction(() => location.pathname.endsWith('/v4/written/exam'), { timeout: 10000 }).catch(() => {});
      const run = JSON.parse(await p.evaluate(() => localStorage.getItem('livemcq-written-running')) || 'null');
      const ok2 = new Set(inSub.map(q => q.id));
      R.check(`source ${src}: the exam draws only ${src} questions`, !!run && run.ids.length > 0 && run.ids.every(id => ok2.has(id)),
        short(run ? run.ids.join(',') : 'none', 120));
      await p.evaluate(() => localStorage.removeItem('livemcq-written-running'));
    }
    if (src === 'practice') {
      await openV4(p, `written/care/${none}`);
      await p.waitForSelector('[data-testid="wc-empty"]', { timeout: 15000 }).catch(() => {});
      R.check('source practice: a subject with no practice questions is empty', await has(p, 'wc-empty'));
    }
    ok(`source ${src}: no errors`, p);
    await p.close();
  }

  const ids = prac.map(q => q.id);
  for (const [src, want] of [['practice', 'done'], ['previous', 'not done']]) {
    const p = await seeded(browser, withSrc(src, ids), PHONE);
    await openV4(p, 'written');
    await p.waitForSelector('[data-testid="v3w-care-tile-status"]', { timeout: 15000 }).catch(() => {});
    if (src === 'practice') await p.waitForFunction(() => document.querySelector('[data-testid="v3w-care-tile-status"]')?.getAttribute('data-state') === 'done',
      { timeout: 10000 }).catch(() => {});
    const st = await statusOf(p, 'v3w-care-tile');
    R.check(`source ${src}: every practice question got right makes the Subject Care tile ${want}`, (st === 'done') === (want === 'done'), String(st));
    ok(`source ${src} hub: no errors`, p);
    await p.close();
  }
}

async function failing(browser) {
  const p = await newPage(browser, { seed: ['snapshot'], ...PHONE });
  await p.setRequestInterception(true);
  p.on('request', r => (r.url().includes('/data/index.json') ? r.respond({ status: 404, body: '' }) : r.continue()));
  await openV4(p, 'written/care');
  await p.waitForSelector('[data-testid="v4-error"]', { timeout: 20000 }).catch(() => {});
  R.check('error: a failed index.json shows the error state with retry', await has(p, 'v4-error'));
  await p.close();

  const subj = small.topic;
  for (const [path, re] of [
    [`written/care/${subj}`, /\/data\/index\.json/],
    [`written/care/${subj}`, new RegExp(`/data/written/${subj}\\.json`)], [`written/care/${subj}/${subParam(small.subs[0].sub)}`, /\/data\/index\.json/],
    [`written/care/${subj}/${subParam(small.subs[0].sub)}`, new RegExp(`/data/written/${subj}\\.json`)],
  ]) {
    const f = await newPage(browser, { ...PHONE });
    await f.setRequestInterception(true);
    f.on('request', r => (re.test(r.url()) ? r.respond({ status: 500, body: '' }) : r.continue()));
    await openV4(f, path);
    await f.waitForSelector('[data-testid="v4-error"], [data-testid="wc-empty"]', { timeout: 20000 }).catch(() => {});
    R.check(`error: a failed ${String(re).includes('index') ? 'index.json' : 'subject file'} on /${path} shows the error state, not "No questions here."`,
      await has(f, 'v4-error-retry') && !(await has(f, 'wc-empty')));
    await f.close();
  }
}

/* a subtopic with only "Partly" / "Didn't know" grades is started: its weak / unread note shows; long subtopic tags wrap
   inside the card on a phone; a practice question's source is a 📘 pill, not a 📝 exam pill */
async function extras(browser) {
  const [s0] = small.subs;
  const inSub = smallQs.filter(q => q.sub === s0.sub);
  const weak = JSON.stringify({ ...snap, written: [...snap.written, { id: inSub[0].id, grade: 'part', at }] });
  const p = await seeded(browser, weak, PHONE);
  await openV4(p, `written/care/${small.topic}/${subParam(s0.sub)}`);
  await p.waitForSelector('[data-testid="v3w-cover"]', { timeout: 15000 }).catch(() => {});
  const left = await textOf(p, 'v3w-left');
  const wantLeft = `1 weak${inSub.length > 1 ? ` · ${inSub.length - 1} not read yet` : ''}`;
  R.check('started: one "Partly" grade alone shows the weak / unread note', left === wantLeft, `${left} vs ${wantLeft}`);
  ok('started: no errors', p);
  await p.close();

  const longest = TOPICS.flatMap(t => t.subs.map(x => [t.topic, x.sub])).sort((a, b) => b[1].length - a[1].length)[0];
  const l = await newPage(browser, { ...PHONE });
  await openV4(l, `written/care/${longest[0]}/${subParam(longest[1])}`);
  await l.waitForSelector('[data-testid="wq-subtag"]', { timeout: 15000 }).catch(() => {});
  const fits = await l.$eval('[data-testid="wq0"]', c => {
    const cb = c.getBoundingClientRect(); const t = c.querySelector('[data-testid="wq-subtag"]').getBoundingClientRect();
    return t.right <= cb.right + 0.5 && t.left >= cb.left - 0.5;
  }).catch(() => false);
  R.check(`phone: the longest subtopic tag (${longest[1].length} chars) wraps inside its card`, fits);
  await l.close();

  const pq = TOPICS.flatMap(t => W[t.topic]).find(q => q.source === 'practice');
  if (pq) {
    const x = await newPage(browser, { ...DESKTOP });
    await openV4(x, `written/care/${pq.topic}/${subParam(pq.sub)}`);
    await x.waitForSelector('[data-testid="wq0"]', { timeout: 15000 }).catch(() => {});
    const tags = await x.$$eval('[data-testid="wq0"] [data-testid="wexams"] > *', l => l.map(e => [e.getAttribute('data-testid'), e.innerText]));
    R.check('practice: a practice question\'s source is a 📘 practice pill, not a 📝 exam pill',
      tags.length > 0 && tags.every(([id, t]) => id === 'practice-tag' && t.startsWith('📘')), JSON.stringify(tags));
    await x.close();
  }
}

const browser = await launch();
try {
  for (const [view, vn] of [[PHONE, 'phone'], [DESKTOP, 'desktop']]) {
    for (const t of [hub, subjects, subject, sub]) {
      try { await t(browser, view, vn); } catch (e) { R.check(`${vn} ${t.name}: ran to the end`, false, short(e && e.stack || e, 400)); }
    }
  }
  for (const t of [done, source, dark, failing, extras]) {
    try { await t(browser); } catch (e) { R.check(`${t.name}: ran to the end`, false, short(e && e.stack || e, 400)); }
  }
} finally {
  await shutdown(browser);
}
process.exit(R.done('v4-w1') ? 1 : 0);
