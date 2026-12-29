import { decodedPath, launch, newPage, noNativeDialogs, openNew, reporter, short, shutdown, wait } from './harness.mjs';
import {
  DESKTOP, PHONE, SITE_TITLE, contrast, count, dataJson, focusRing, h1Count, has, isDarkUi, issues, noHScroll, openV4, pathOf, tapTargets, textOf,
} from './v4-kit.mjs';

/* The v4 Library (src/features/v4/library): the study material hub (/v4/library, /v4/study), hand notes, suggestions and
   viva lists and their document pages. Counts come from the built data/index.json; document links stay inside /v4.
   Run: SITE_DIR=<build> PORT=8832 node tests/v4-library.mjs */

const R = reporter();
const INDEX = dataJson('index.json');
const HN_GROUPS = INDEX.handnotes.filter(g => g.docs.length);
const HN_TOTAL = HN_GROUPS.reduce((n, g) => n + g.docs.length, 0);
const plural = (n, one) => `${n} ${n === 1 ? one : one + 's'}`;
const ok = (name, page, extra = []) => R.check(name, !issues(page).length && !extra.length && noNativeDialogs(page), short([...issues(page), ...extra].join(' | '), 300));
const crumbs = p => p.$$eval('[data-testid="crumb"]', l => l.map(e => e.innerText.trim()));
const h1 = p => textOf(p, 'v4-h1');

async function common(p, tag, name) {
  R.check(`${tag} ${name}: one H1`, (await h1Count(p)) === 1, String(await h1Count(p)));
  R.check(`${tag} ${name}: no sideways scroll`, await noHScroll(p));
  const small = await tapTargets(p);
  R.check(`${tag} ${name}: tap targets are at least 44x44`, !small.length, small.slice(0, 8).join(', '));
  R.check(`${tag} ${name}: document title follows the page`, (await p.title()).endsWith(SITE_TITLE) && (await p.title()) !== SITE_TITLE, await p.title());
}

async function lists(browser, view, tag) {
  const p = await newPage(browser, { seed: ['snapshot'], ...view });

  await openV4(p, 'library');
  const want = [];
  if (HN_TOTAL) want.push(['study-hn', 'Hand Notes', plural(HN_TOTAL, 'note') + (HN_GROUPS.length > 1 ? ` in ${HN_GROUPS.length} sets` : '')]);
  if (INDEX.suggestions.length) want.push(['study-sg', 'Suggestions', plural(INDEX.suggestions.length, 'exam pack')]);
  if (INDEX.viva.items.length) want.push(['study-vv', 'Viva experience', plural(INDEX.viva.items.length, 'viva write-up')]);
  const rows = await p.$$eval('[data-testid^="study-"][role="link"]', l => l.map(e => [e.dataset.testid, e.innerText.trim()]));
  R.check(`${tag} library: one row per kind with the count from index.json`, rows.length === want.length
    && want.every(([id, t, n]) => rows.some(([rid, txt]) => rid === id && txt.includes(t) && txt.includes(n))), JSON.stringify(rows));
  R.check(`${tag} library: heading and crumbs`, (await h1(p)) === 'Study material' && JSON.stringify(await crumbs(p)) === JSON.stringify(['Home', 'Study material']),
    `${await h1(p)} | ${(await crumbs(p)).join(' › ')}`);
  await common(p, tag, 'library');
  if (want.length) {
    await p.$eval(`[data-testid="${want[0][0]}"]`, e => e.click());
    await p.waitForFunction(() => /\/v4\/(handnotes|suggestions|viva)$/.test(location.pathname), { timeout: 8000 }).catch(() => {});
    R.check(`${tag} library: a row opens its list inside /v4`, /^\/v4\/(handnotes|suggestions|viva)$/.test(pathOf(p)), pathOf(p));
  }

  await openV4(p, 'study');
  R.check(`${tag} /v4/study shows the Library`, await has(p, 'v4-library') && (await h1(p)) === 'Study material');

  for (const path of ['handnotes', 'hn', ...HN_GROUPS.slice(0, 1).map(g => `hn/${encodeURIComponent(g.id)}`)]) {
    await openV4(p, path);
    const per = {};
    for (const g of HN_GROUPS) per[g.id] = await count(p, `[data-testid="hn-group-${g.id}"] [data-testid="hn-doc"]`);
    R.check(`${tag} /v4/${path}: every set with its notes from index.json`, (await h1(p)) === 'Hand Notes'
      && HN_GROUPS.every(g => per[g.id] === g.docs.length) && (await count(p, '[data-testid="hn-doc"]')) === HN_TOTAL, JSON.stringify(per));
  }
  const withIntro = HN_GROUPS.find(g => g.intro);
  if (withIntro) R.check(`${tag} hand notes: set intros are folded`, (await count(p, '[data-testid="intro-body"]')) === 0);
  await common(p, tag, 'hand notes');

  await openV4(p, 'suggestions');
  const sg = await p.$$eval('[data-testid="sg-doc"]', l => l.map(e => e.innerText.trim()));
  R.check(`${tag} suggestions: one row per pack with its counts`, sg.length === INDEX.suggestions.length
    && INDEX.suggestions.every((s, i) => sg[i].includes(s.title) && sg[i].includes(plural(s.docCount, 'document'))
      && (!s.imageCount || sg[i].includes(plural(s.imageCount, 'image')))), short(sg.join(' / '), 300));
  await common(p, tag, 'suggestions');

  await openV4(p, 'viva');
  R.check(`${tag} viva: one row per write-up, the README folded`, (await count(p, '[data-testid="vv-doc"]')) === INDEX.viva.items.length
    && !(await p.$('[data-testid="intro"] table')));
  await common(p, tag, 'viva');
  ok(`${tag} lists: no errors, failed requests or native dialogs`, p);
  await p.close();
}

async function docs(browser, view, tag) {
  const p = await newPage(browser, { seed: ['snapshot'], ...view });
  const g = HN_GROUPS[0], d = g.docs[0];
  await openV4(p, `hn/${encodeURIComponent(g.id)}/${encodeURIComponent(d.id)}`);
  await p.waitForSelector('[data-testid="doc"]', { timeout: 20000 }).catch(() => {});
  const text = (await textOf(p, 'doc')) || '';
  R.check(`${tag} hand note: title, the set as overline, content, crumbs`, text.length > 50 && (await textOf(p, 'doc-overline')).toLowerCase() === g.title.toLowerCase()
    && JSON.stringify(await crumbs(p)) === JSON.stringify(['Home', 'Hand Notes', await h1(p)]), `${await h1(p)} | ${(await crumbs(p)).join(' › ')}`);
  const type = await p.$eval('[data-testid="doc"] .md', e => { const s = getComputedStyle(e); return [parseFloat(s.fontSize), parseFloat(s.lineHeight)]; }).catch(() => [0, 0]);
  R.check(`${tag} hand note: reading type at least 17 px / 1.7`, type[0] >= 17 && type[1] >= type[0] * 1.7, type.join(' / '));
  if (tag === 'desktop') {
    const w = await p.$eval('[data-testid="doc"]', e => e.getBoundingClientRect().width);
    R.check('desktop hand note: the text column is at most 720 px', w <= 720, String(w));
  }
  await common(p, tag, 'hand note');

  /* the longest hand note renders all of its pieces */
  let long = null, size = 0;
  for (const grp of HN_GROUPS) for (const x of grp.docs) {
    const body = dataJson(`handnotes/${x.id}.json`).body;
    if (body.length > size) { size = body.length; long = { g: grp.id, id: x.id, body }; }
  }
  if (long) {
    const heads = long.body.split('\n').filter(l => /^#{1,3}\s+[A-Za-z\u0980-\u09ff]/.test(l) && !/[`*_[\]<>$\\|]/.test(l));
    const last = heads.length ? heads[heads.length - 1].replace(/^#+\s+/, '').trim() : null;
    await openV4(p, `hn/${encodeURIComponent(long.g)}/${encodeURIComponent(long.id)}`);
    await p.waitForSelector('[data-testid="doc-body"]', { timeout: 20000 }).catch(() => {});
    await wait(2500);
    const all = await p.$eval('[data-testid="doc-body"]', e => e.textContent).catch(() => '');
    R.check(`${tag} the longest hand note renders to its last heading`, !last || all.includes(last.slice(0, 20)), `${long.id} ${size} | ${last}`);
  }

  /* a heading link scrolls in place */
  await openV4(p, 'hn/topic/4615d0605248');
  await p.waitForSelector('[data-testid="doc-body"] a', { timeout: 20000 }).catch(() => {});
  const here = p.url();
  const anchors = await p.$$('[data-testid="doc-body"] a[href*="#"]');
  const pick = anchors[Math.min(5, anchors.length - 1)];
  if (pick) {
    const target = await pick.evaluate(a => a.textContent.replace(/\s*\(.*$/, '').trim());
    const href = await pick.evaluate(a => a.getAttribute('href'));
    await pick.evaluate(a => a.scrollIntoView({ block: 'center' }));
    await pick.click();
    await wait(1200);
    const top = await p.evaluate(t => {
      const h = [...document.querySelectorAll('[data-testid="doc-body"] :is(h1,h2,h3,h4,h5,h6)')].find(x => x.textContent.includes(t));
      return h ? h.getBoundingClientRect().top : null;
    }, target);
    R.check(`${tag} hand note: a heading link points at this /v4 page and scrolls to its heading`, href.includes('/v4/hn/') && p.url() === here
      && top !== null && top >= 0 && top < 400, `${target} | ${top} | ${href}`);
  } else R.info(`${tag}: hand note topic/4615d0605248 has no heading links`);

  /* links to other documents stay inside /v4 */
  await openV4(p, 'viva');
  if (await has(p, 'intro-head')) {
    await p.$eval('[data-testid="intro-head"]', e => e.click());
    await p.waitForSelector('[data-testid="intro"] a[href*="/vv/"]', { timeout: 10000 }).catch(() => {});
  }
  const link = await p.$('[data-testid="intro"] a[href*="/vv/"]');
  if (link) {
    const href = await link.evaluate(a => a.getAttribute('href'));
    const pages = (await browser.pages()).length;
    await link.click();
    await p.waitForSelector('[data-testid="doc"]', { timeout: 20000 }).catch(() => {});
    R.check(`${tag} viva: a link to another document points at /v4 and opens it in the app, same tab`, href.includes('/v4/vv/')
      && /^\/v4\/vv\/[0-9a-f]{12}$/.test(pathOf(p)) && (await browser.pages()).length === pages && (await crumbs(p)).length === 3, `${href} | ${pathOf(p)}`);
  } else R.info(`${tag}: the viva intro has no link to a write-up`);

  /* suggestion pack with images: thumbnails with reserved sizes, the lightbox */
  const pack = INDEX.suggestions.find(s => s.imageCount > 0) || INDEX.suggestions[0];
  if (pack) {
    await openV4(p, `sg/${encodeURIComponent(pack.id)}`);
    await p.waitForSelector('[data-testid="doc"]', { timeout: 20000 }).catch(() => {});
    const imgs = await p.$$eval('[data-testid="gallery"] img', l => l.map(i => [i.getAttribute('width'), i.getAttribute('height')]));
    R.check(`${tag} suggestion: one document card per doc, one thumbnail per image with its size reserved`,
      (await count(p, '[data-testid="doc"]')) === pack.docCount && imgs.length === pack.imageCount && imgs.every(([w, h]) => +w > 0 && +h === 120),
      `${await count(p, '[data-testid="doc"]')} docs | ${JSON.stringify(imgs.slice(0, 3))}`);
    if (pack.imageCount) {
      await p.$eval('[data-testid="gallery-img-0"]', e => e.click());
      await wait(800);
      const open = await p.evaluate(() => !![...document.querySelectorAll('[role="dialog"], [aria-modal="true"]')].find(e => e.querySelector('img')));
      await p.keyboard.press('Escape');
      await wait(600);
      const closed = await p.evaluate(() => ![...document.querySelectorAll('[role="dialog"], [aria-modal="true"]')].find(e => e.querySelector('img') && e.getBoundingClientRect().height > 0));
      R.check(`${tag} suggestion: a thumbnail opens the lightbox, Esc closes it`, open && closed, `${open} ${closed}`);
    }
    await common(p, tag, 'suggestion');
  }

  /* a viva write-up */
  const vv = INDEX.viva.items[0];
  if (vv) {
    await openV4(p, `vv/${vv.id}`);
    await p.waitForSelector('[data-testid="doc"]', { timeout: 20000 }).catch(() => {});
    R.check(`${tag} viva write-up: content and crumbs`, ((await textOf(p, 'doc')) || '').length > 50
      && JSON.stringify(await crumbs(p)) === JSON.stringify(['Home', 'Viva experience', vv.title]), (await crumbs(p)).join(' › '));
  }

  /* an unknown document id shows its list */
  await openV4(p, 'vv/000000000000');
  R.check(`${tag} an unknown write-up shows the viva list`, await has(p, 'v4-viva'));
  ok(`${tag} documents: no errors, failed requests or native dialogs`, p);
  await p.close();
}

async function errorAndDark(browser) {
  const p = await newPage(browser, { seed: ['snapshot'], ...PHONE });
  const g = HN_GROUPS[0], d = g.docs[0];
  await p.setRequestInterception(true);
  let block = true;
  p.on('request', r => (block && r.url().includes(`/data/handnotes/${d.id}.json`) ? r.respond({ status: 404, body: '' }) : r.continue()));
  await openV4(p, `hn/${encodeURIComponent(g.id)}/${encodeURIComponent(d.id)}`);
  await p.waitForSelector('[data-testid="v4-error"]', { timeout: 20000 }).catch(() => {});
  R.check('error: a missing note shows the error state with retry, the title kept', await has(p, 'v4-error') && (await h1(p)) === d.title);
  block = false;
  const retry = await p.$('[data-testid="v4-error"] [role="button"]');
  if (retry) {
    await retry.click();
    await p.waitForSelector('[data-testid="doc"]', { timeout: 20000 }).catch(() => {});
    R.check('error: Retry loads the note', await has(p, 'doc'));
  } else R.check('error: the error state has a Retry button', false);
  await p.close();

  for (const view of [PHONE, DESKTOP]) {
    const tag = view === PHONE ? 'phone' : 'desktop';
    const q = await newPage(browser, { seed: ['snapshot', 'dark'], ...view });
    await openV4(q, `hn/${encodeURIComponent(g.id)}/${encodeURIComponent(d.id)}`);
    await q.waitForSelector('[data-testid="doc"]', { timeout: 20000 }).catch(() => {});
    const bad = await contrast(q, ['[data-testid="v4-h1"]', '[data-testid="doc-overline"]', '[data-testid="doc"] .md p']);
    R.check(`dark ${tag}: the note is dark and its text passes AA`, (await isDarkUi(q)) && !bad.length, bad.slice(0, 4).join(' ; '));
    await openV4(q, 'library');
    const bad2 = await contrast(q, ['[data-testid^="study-"] [dir="auto"]']);
    R.check(`dark ${tag}: library rows pass AA`, !bad2.length, bad2.join(' ; '));
    R.check(`dark ${tag}: no sideways scroll`, await noHScroll(q));
    ok(`dark ${tag}: no errors`, q);
    await q.close();
  }
}

async function focus(browser) {
  const p = await newPage(browser, { seed: ['snapshot'], ...DESKTOP });
  await openV4(p, 'handnotes');
  const misses = await focusRing(p, 12);
  R.check('desktop: every focused control shows a ring', !misses.length, misses.join(', '));
  await p.close();
}

/* v3 keeps its own document links */
async function v3Links(browser) {
  const p = await newPage(browser, { seed: ['snapshot'], ...DESKTOP });
  await openNew(p, 'viva');
  await p.waitForSelector('[data-testid="vv-doc"]', { timeout: 20000 }).catch(() => {});
  await wait(800);
  if (await p.$('[data-testid="intro-toggle-summary"]')) {
    await p.$eval('[data-testid="intro-toggle-summary"]', e => e.click());
    await p.waitForSelector('[data-testid="intro"] a[href*="/vv/"]', { timeout: 10000 }).catch(() => {});
  }
  const hrefs = await p.$$eval('[data-testid="intro"] a[href*="/vv/"]', l => l.map(a => a.getAttribute('href')));
  if (hrefs.length) R.check('v3: the viva intro links keep their v3 paths', hrefs.every(h => !h.includes('/v4/')), short(hrefs[0]));
  else R.info('v3: the viva intro has no write-up links');
  R.check('v3: /viva stays a v3 page', decodedPath(p.url()).endsWith('/viva') && !(await has(p, 'v4-shell')));
  await p.close();
}

const browser = await launch();
try {
  for (const [t, ...a] of [[lists, PHONE, 'phone'], [lists, DESKTOP, 'desktop'], [docs, PHONE, 'phone'], [docs, DESKTOP, 'desktop'],
    [errorAndDark], [focus], [v3Links]]) {
    try { await t(browser, ...a); } catch (e) { R.check(`${t.name} ${a[1] || ''}: ran to the end`, false, short(e && e.stack || e, 400)); }
  }
} finally {
  await shutdown(browser);
}
process.exit(R.done('v4-library') ? 1 : 0);
