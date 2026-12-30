import { decodedPath, launch, newPage, noNativeDialogs, openNew, reporter, short, shutdown, wait } from './harness.mjs';
import {
  DESKTOP, PHONE, SITE_TITLE, contrast, count, dataJson, focusRing, h1Count, has, isDarkUi, issues, noHScroll, openV4, pathOf, tapTargets, textOf,
} from './v4-kit.mjs';
import { splitNote } from '../src/features/v4/library/sections.ts';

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
const hnPath = (group, id) => `hn/${encodeURIComponent(group)}/${encodeURIComponent(id)}`;
/* the note's subtopics, split as the app splits them (src/features/v4/library/sections.ts) */
const noteParts = id => splitNote(dataJson(`handnotes/${id}.json`).body).parts;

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
  const many = HN_GROUPS.find(g => g.docs.length > 1);
  if (many) {
    const tops = await p.$$eval(`[data-testid="hn-group-${many.id}"] [data-testid="hn-doc"]`, l => l.slice(0, 2).map(e => Math.round(e.getBoundingClientRect().top)));
    R.check(`${tag} hand notes: the notes are listed in ${tag === 'desktop' ? 'two or more columns' : 'one column'}`, (tops[0] === tops[1]) === (tag === 'desktop'), tops.join(', '));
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
  const parts = noteParts(d.id);
  /* the chapter page: the note's subtopics (its ## parts) as rows, like Written Reading mode */
  await openV4(p, hnPath(g.id, d.id));
  await p.waitForSelector('[data-testid="v4-hn-chapter"]', { timeout: 20000 }).catch(() => {});
  await p.waitForSelector('[data-testid="hn-part"]', { timeout: 10000 }).catch(() => {});
  const rows = await count(p, '[data-testid="hn-part"]');
  R.check(`${tag} hand note: a chapter page, the set as overline, crumbs, one row per subtopic`, await has(p, 'v4-hn-chapter')
    && (await textOf(p, 'doc-overline')).toLowerCase() === g.title.toLowerCase() && (await h1(p)) === d.title
    && JSON.stringify(await crumbs(p)) === JSON.stringify(['Home', 'Hand Notes', d.title]) && rows === parts.length && rows > 0,
    `${await h1(p)} | ${(await crumbs(p)).join(' › ')} | ${rows} rows vs ${parts.length}`);
  R.check(`${tag} hand note: rows sit under the asked / may come / subtopics sections`, rows === (await count(p,
    ':is([data-testid="hn-asked"], [data-testid="hn-future"], [data-testid="hn-subtopics"]) [data-testid="hn-part"]')));
  R.check(`${tag} hand note: the note intro is folded`, (await count(p, '[data-testid="intro-body"]')) === 0);
  await common(p, tag, 'hand note chapter');

  /* a subtopic page: the subtopic as a document, the note as overline, prev / next */
  const firstHref = await p.$eval('[data-testid="hn-part"]', e => e.getAttribute('href') || e.querySelector('a')?.getAttribute('href') || '').catch(() => '');
  await p.$eval('[data-testid="hn-part"]', e => e.click());
  await p.waitForSelector('[data-testid="doc"]', { timeout: 20000 }).catch(() => {});
  const n0 = Number(pathOf(p).split('/').pop());
  const text = (await textOf(p, 'doc')) || '';
  R.check(`${tag} hand note subtopic: a row links to /v4/hn/<set>/<note>/<n> and opens it in the app`, pathOf(p) === `/v4/hn/${g.id}/${d.id}/${n0}` && n0 >= 1
    && firstHref.includes(`/v4/hn/${g.id}/${d.id}/`), `${pathOf(p)} | ${firstHref}`);
  R.check(`${tag} hand note subtopic: title, the note as overline, content, crumbs`, text.length > 50
    && (await textOf(p, 'doc-overline')).toLowerCase() === d.title.toLowerCase() && (await h1(p)) === parts[n0 - 1]?.title
    && JSON.stringify(await crumbs(p)) === JSON.stringify(['Home', 'Hand Notes', d.title, await h1(p)]), `${await h1(p)} | ${(await crumbs(p)).join(' › ')}`);
  const type = await p.$eval('[data-testid="doc"] .md', e => { const s = getComputedStyle(e); return [parseFloat(s.fontSize), parseFloat(s.lineHeight)]; }).catch(() => [0, 0]);
  R.check(`${tag} hand note subtopic: reading type at least 17 px / 1.7`, type[0] >= 17 && type[1] >= type[0] * 1.7, type.join(' / '));
  const head = await p.$eval('[data-testid="v4-h1"]', e => parseFloat(getComputedStyle(e).fontSize)).catch(() => 0);
  R.check(`${tag} hand note subtopic: the H1 stays heading-sized (v4-read only on the body)`, head > type[0], `${head} vs ${type[0]}`);
  if (tag === 'desktop') {
    const w = await p.$eval('[data-testid="doc"]', e => e.getBoundingClientRect().width);
    R.check('desktop hand note: the text column is 800 to 852 px', w >= 800 && w <= 852, String(w));
  }
  await common(p, tag, 'hand note subtopic');
  const nextId = parts[n0] ? 'hn-next' : 'hn-back';
  R.check(`${tag} hand note subtopic: ${parts[n0] ? 'a next button' : 'an all-subtopics button'}, a previous button only after the first`,
    (await has(p, nextId)) && (n0 > 1) === (await has(p, 'hn-prev')));
  await p.$eval(`[data-testid="${nextId}"]`, e => e.click()).catch(() => {});
  const want = parts[n0] ? `/v4/hn/${g.id}/${d.id}/${n0 + 1}` : `/v4/hn/${g.id}/${d.id}`;
  await p.waitForFunction(w => location.pathname.endsWith(w), { timeout: 10000 }, want).catch(() => {});
  R.check(`${tag} hand note subtopic: ${nextId} opens ${parts[n0] ? 'the next subtopic' : 'the chapter'}`, pathOf(p) === want, pathOf(p));

  /* the longest hand note: its last subtopic renders to its last heading */
  let long = null, size = 0;
  for (const grp of HN_GROUPS) for (const x of grp.docs) {
    const body = dataJson(`handnotes/${x.id}.json`).body;
    if (body.length > size) { size = body.length; long = { g: grp.id, id: x.id }; }
  }
  const longParts = long ? noteParts(long.id) : [];
  if (longParts.length) {
    const lastPart = longParts[longParts.length - 1];
    const heads = lastPart.body.split('\n').filter(l => /^#{1,3}\s+[A-Za-z\u0980-\u09ff]/.test(l) && !/[`*_[\]<>$\\|]/.test(l));
    const last = heads.length ? heads[heads.length - 1].replace(/^#+\s+/, '').trim() : null;
    await openV4(p, `${hnPath(long.g, long.id)}/${longParts.length}`);
    await p.waitForSelector('[data-testid="doc-body"]', { timeout: 20000 }).catch(() => {});
    await wait(2500);
    const all = await p.$eval('[data-testid="doc-body"]', e => e.textContent).catch(() => '');
    R.check(`${tag} the longest hand note's last subtopic renders to its last heading`, all.length > 0 && (!last || all.includes(last.slice(0, 20))),
      `${long.id} ${size} part ${longParts.length} | ${last}`);
  }

  /* a heading link inside a subtopic scrolls in place */
  let withLinks = null;
  for (const grp of HN_GROUPS) for (const x of grp.docs) {
    if (withLinks) break;
    const i = noteParts(x.id).findIndex(pt => /\]\(#[^)]+\)/.test(pt.body));
    if (i >= 0) withLinks = `${hnPath(grp.id, x.id)}/${i + 1}`;
  }
  if (withLinks) {
    await openV4(p, withLinks);
    await p.waitForSelector('[data-testid="doc-body"] a', { timeout: 20000 }).catch(() => {});
    const here = p.url();
    const anchors = await p.$$('[data-testid="doc-body"] a[href*="#"]');
    const pick = anchors[Math.min(5, anchors.length - 1)];
    const target = pick ? await pick.evaluate(a => a.textContent.replace(/\s*\(.*$/, '').trim()) : '';
    const href = pick ? await pick.evaluate(a => a.getAttribute('href')) : '';
    if (pick) {
      await pick.evaluate(a => a.scrollIntoView({ block: 'center' }));
      await pick.click();
      await wait(1200);
    }
    const top = await p.evaluate(t => {
      const h = [...document.querySelectorAll('[data-testid="doc-body"] :is(h1,h2,h3,h4,h5,h6)')].find(x => x.textContent.includes(t));
      return h ? h.getBoundingClientRect().top : null;
    }, target);
    R.check(`${tag} hand note: a heading link points at this /v4 page and scrolls to its heading`, !!pick && href.includes('/v4/hn/') && p.url() === here
      && top !== null && top >= 0 && top < 400, `${withLinks} | ${target} | ${top} | ${href}`);
  } else R.info(`${tag}: no hand note subtopic has in-page heading links`);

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

/* Hand note "Asked" counts follow the bank: a part named exactly like a bank subtopic of its subject shows that
   subtopic's previous-year MCQ count (mcq/<topic>.json) and written count (written/<topic>.json, practice left out),
   counted here straight from the data; a kind with no same-named subtopic keeps the count typed in the heading. */
function bankParts() {
  const grp = INDEX.handnotes.find(x => x.id === 'topic');
  const out = [];
  for (const d of grp?.docs || []) {
    const mt = INDEX.mcq.topics.some(t => t.topic === d.topic) ? dataJson(`mcq/${d.topic}.json`) : [];
    const wt = INDEX.written.topics.some(t => t.topic === d.topic) ? dataJson(`written/${d.topic}.json`) : [];
    noteParts(d.id).forEach((part, i) => {
      const inM = mt.some(q => q.sub === part.title), inW = wt.some(q => q.sub === part.title);
      if (!inM && !inW) return;
      const mcq = inM ? mt.filter(q => q.sub === part.title && q.source === 'previous').length : part.counts?.mcq ?? 0;
      const written = inW ? wt.filter(q => q.sub === part.title && q.source !== 'practice').length : part.counts?.written ?? 0;
      const typed = part.counts ? part.counts.mcq === mcq && part.counts.written === written : false;
      out.push({ g: grp.id, d, n: i + 1, title: part.title, mcq, written, typed });
    });
  }
  /* the parts whose typed counts are stale first: they prove the page reads the bank */
  return [...out.filter(x => !x.typed), ...out.filter(x => x.typed)];
}

async function bankCounts(browser) {
  const p = await newPage(browser, { seed: ['snapshot'], ...DESKTOP });
  const all = bankParts();
  R.info(`hand note parts named like a bank subtopic: ${all.length}, typed counts stale on ${all.filter(x => !x.typed).length}`);
  const pick = all.slice(0, 3);
  const math = all.find(x => x.d.topic === 'math' && x.title === 'Percentage, Profit & Loss');
  if (math && !pick.includes(math)) pick.push(math);
  if (!pick.length) R.info('no hand note part is named like a bank subtopic');
  for (const x of pick) {
    const want = `Asked: ${x.mcq} MCQ · ${x.written} written`;
    await openV4(p, hnPath(x.g, x.d.id));
    await p.waitForSelector('[data-testid="hn-part"]', { timeout: 20000 }).catch(() => {});
    const rows = await p.$$eval('[data-testid="hn-part"]', l => l.map(e => [e.getAttribute('href') || e.querySelector('a')?.getAttribute('href') || '', e.innerText]));
    const row = rows.find(([h]) => h.endsWith(`/${x.n}`));
    const section = x.mcq + x.written > 0 ? 'hn-asked' : 'hn-future';
    const inSection = await p.$$eval(`[data-testid="${section}"] [data-testid="hn-part"]`, (l, n) => l.some(e =>
      (e.getAttribute('href') || e.querySelector('a')?.getAttribute('href') || '').endsWith(`/${n}`)), x.n);
    R.check(`hand note counts: ${x.d.topic} "${x.title}" row shows the bank's ${want}`, !!row && row[1].includes(x.title) && row[1].includes(want) && inSection,
      `${row ? row[1].replace(/\s+/g, ' ') : 'no row'} | in ${section}: ${inSection}`);
    await openV4(p, `${hnPath(x.g, x.d.id)}/${x.n}`);
    await p.waitForSelector('[data-testid="doc-meta"]', { timeout: 20000 }).catch(() => {});
    const meta = await textOf(p, 'doc-meta');
    R.check(`hand note counts: ${x.d.topic} "${x.title}" page shows ${want}`, meta === want, String(meta));
  }
  ok('hand note counts: no errors, failed requests or native dialogs', p);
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
    await p.waitForSelector('[data-testid="hn-part"]', { timeout: 20000 }).catch(() => {});
    R.check('error: Retry loads the note (its chapter page with the subtopic rows)', (await has(p, 'v4-hn-chapter')) && (await has(p, 'hn-part')));
  } else R.check('error: the error state has a Retry button', false);
  await p.close();

  for (const view of [PHONE, DESKTOP]) {
    const tag = view === PHONE ? 'phone' : 'desktop';
    const q = await newPage(browser, { seed: ['snapshot', 'dark'], ...view });
    await openV4(q, `${hnPath(g.id, d.id)}/1`);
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

/* the longest previous / next subtopic title on a phone: the buttons stay on screen, the title wraps inside them */
async function navFits(browser) {
  let best = null;
  for (const g of HN_GROUPS) for (const d of g.docs) {
    const parts = noteParts(d.id);
    parts.forEach((pt, i) => { if (i > 0 && (!best || pt.title.length > best.len)) best = { len: pt.title.length, path: `${hnPath(g.id, d.id)}/${i}` }; });
  }
  if (!best) return R.info('no hand note has two subtopics');
  const p = await newPage(browser, { seed: ['snapshot'], ...PHONE });
  await openV4(p, best.path);
  await p.waitForSelector('[data-testid="hn-part-nav"]', { timeout: 20000 }).catch(() => {});
  const boxes = await p.$$eval('[data-testid="hn-part-nav"] :is([data-testid="hn-prev"], [data-testid="hn-next"])', l => l.map(e => {
    const b = e.getBoundingClientRect();
    return [Math.round(b.left), Math.round(b.right), window.innerWidth, e.innerText.trim()];
  }));
  R.check('phone hand note subtopic: previous / next buttons with the longest title stay on screen, the whole title shown',
    boxes.length > 0 && boxes.every(([l, r, w]) => l >= 0 && r <= w) && boxes.some(([, , , t]) => t.endsWith('›')), JSON.stringify(boxes));
  await p.close();
}

/* a document's few plain HTML tags (a suggestion's rowspan table, <br> in table cells, <sub>) render as HTML, never as
   text; a $ amount is money, not maths */
async function docHtml(browser) {
  const p = await newPage(browser, { seed: ['snapshot'], ...DESKTOP });
  const bodies = INDEX.suggestions.map(s => [`sg/${s.id}`, dataJson(`suggestions/${s.id}.json`).docs.map(d => d.body).join('\n')]);
  for (const g of HN_GROUPS) for (const d of g.docs) noteParts(d.id).forEach((pt, i) => bodies.push([`${hnPath(g.id, d.id)}/${i + 1}`, pt.body]));
  const table = bodies.find(([, b]) => /^<table>/m.test(b));
  const money = bodies.find(([, b]) => /\$\d+(\.\d+)?[^$\n]*\s\$\d/.test(b.replace(/```[\s\S]*?```|`[^`\n]*`/g, '')));
  for (const [path, what] of [[table, 'table'], [money, 'money']]) {
    if (!path) { R.info(`no document has a ${what} sample`); continue; }
    await openV4(p, path[0]);
    await p.waitForSelector('[data-testid="doc-body"] .md', { timeout: 20000 }).catch(() => {});
    await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 1200) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 40)); } });
    await wait(1500);
    const r = await p.$$eval('[data-testid="doc-body"] .md', l => {
      const txt = l.map(e => e.innerText).join('\n');
      return { raw: (txt.match(/<\/?(table|tr|td|th|br|sub|sup|strong)\b[^>]*>/gi) || []).slice(0, 3), rowspan: l.some(e => e.querySelector('td[rowspan]')),
        moneyMath: l.flatMap(e => [...e.querySelectorAll('.katex')].map(k => k.textContent)).filter(t => /\d\s*\w+\s+\w+/.test(t)).slice(0, 3) };
    });
    if (what === 'table') R.check(`a document's HTML table renders as a table, no tag shown as text (${path[0]})`, !r.raw.length && r.rowspan, JSON.stringify(r));
    else R.check(`a document's $ amounts stay money, not maths (${path[0]})`, !r.moneyMath.length, JSON.stringify(r.moneyMath));
  }
  ok('document HTML: no errors, failed requests or native dialogs', p);
  await p.close();
}

async function focus(browser) {
  const p = await newPage(browser, { seed: ['snapshot'], ...DESKTOP });
  await openV4(p, 'handnotes');
  const misses = await focusRing(p, 12);
  R.check('desktop: every focused control shows a ring', !misses.length, misses.join(', '));
  await p.close();
}

/* v4 is the main site: the old (v3 / classic) library paths are replaced by their /v4 twins */
async function v3Links(browser) {
  const p = await newPage(browser, { seed: ['snapshot'], ...DESKTOP });
  const g = HN_GROUPS[0], d = g.docs[0];
  for (const [old, twin] of [['viva', '/v4/viva'], ['v3/viva', '/v4/viva'], [hnPath(g.id, d.id), `/v4/${hnPath(g.id, d.id)}`]]) {
    await openNew(p, old);
    await p.waitForFunction(w => decodeURIComponent(location.pathname).endsWith(w), { timeout: 15000 }, decodeURIComponent(twin)).catch(() => {});
    R.check(`main site: /${old} is replaced by ${twin} in the v4 shell`, decodedPath(p.url()).endsWith(decodeURIComponent(twin)) && (await has(p, 'v4-shell')),
      decodedPath(p.url()));
  }
  await p.waitForSelector('[data-testid="v4-hn-chapter"]', { timeout: 20000 }).catch(() => {});
  R.check('main site: an old hand note link lands on its chapter page', await has(p, 'v4-hn-chapter'));
  ok('main site redirects: no errors, failed requests or native dialogs', p);
  await p.close();
}

const browser = await launch();
try {
  for (const [t, ...a] of [[lists, PHONE, 'phone'], [lists, DESKTOP, 'desktop'], [docs, PHONE, 'phone'], [docs, DESKTOP, 'desktop'],
    [bankCounts], [errorAndDark], [navFits], [docHtml], [focus], [v3Links]]) {
    try { await t(browser, ...a); } catch (e) { R.check(`${t.name} ${a[1] || ''}: ran to the end`, false, short(e && e.stack || e, 400)); }
  }
} finally {
  await shutdown(browser);
}
process.exit(R.done('v4-library') ? 1 : 0);
