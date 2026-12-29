import { ROUTES, clearIssues, launch, newPage, option, reporter, short, shutdown, wait } from './harness.mjs';
import { DESKTOP, PHONE, contrast, dataJson, focusRing, h1Count, has, isDarkUi, issues, noHScroll, openV4, tapTargets } from './v4-kit.mjs';

/* Accessibility walk of every /v4 screen: each route at phone 390 and desktop 1280, light and dark. Per page: exactly
   one H1, no sideways scroll, every pressable at least 44x44, a visible focus ring on keyboard focus, AA text contrast,
   an accessible name on every icon-only control, and no console errors, page errors or failed requests.
   A screen that is still a placeholder (data-testid v4-placeholder) is reported as SKIP, not as a failure.
   The routes: the V4 group of routes.json, plus the v4 twin of every deeper v3 route there, and job names from the
   built jobs.json, so nothing is hard-coded here.
   Run: SITE_DIR=<build> PORT=8850 node tests/v4-a11y.mjs [--only=<substring>] */

const R = reporter();
const ONLY = option('only');

const V4P = p => p.replace(/^v3(?=\/|$)/, 'v4');
const byName = n => ROUTES.find(r => r.name === n);
const parent = p => p.split('/').slice(0, -1).join('/');

function routeList() {
  const out = [];
  const add = (path, opts = {}) => {
    if (!path || out.some(r => r.path === path && r.key === (opts.key || ''))) return;
    out.push({ path, seed: opts.seed || [], course: opts.course, key: opts.key || '' });
  };
  for (const r of ROUTES.filter(r => r.group === 'V4')) add(r.path);
  /* the v4 twins of the /v3 pages (the written exam needs a running one, added below) */
  for (const r of ROUTES.filter(r => r.group === 'F' && r.path.startsWith('v3/') && r.path !== 'v3/written/exam')) add(V4P(r.path));
  /* every level of the study trees: the subject page of each subtopic route, and the redirect targets */
  for (const n of ['v3-mcq-read-sub', 'v3-w-read-sub', 'v3-w-care-sub']) add(parent(V4P(byName(n).path)));
  for (const n of ['wread', 'wread-sub', 'w-sub', 'job']) add(V4P(byName(n).final));
  const wjob = dataJson('jobs.json').find(j => Array.isArray(j.w) && j.w.length);
  if (wjob) add('v4/written/job/' + encodeURIComponent(wjob.name));
  add('v4/' + byName('result').path);
  add('v4/' + byName('wresult').path);
  for (const n of ['hn', 'hn-focus', 'sg', 'vv']) { add('v4/' + byName(n).path); }
  add(parent('v4/' + byName('hn').path));
  /* one hand-note subtopic page (prev/next buttons), the level below the note's subtopic list */
  add('v4/' + byName('hn').path + '/1');
  add('v4/exam', { seed: ['running'], key: 'running' });
  add('v4/written/exam', { seed: ['wrunning'], key: 'wrunning' });
  add('v4/admin', { course: 'admin', key: 'admin' });
  add('v4/' + byName('course').path, { course: 'granted', key: 'granted' });
  return ONLY ? out.filter(r => r.path.includes(ONLY)) : out;
}

/* role=button/link/switch... (and a, button) with no visible text and no aria-label / aria-labelledby / title */
const unnamed = page => page.evaluate(() => {
  const SEL = 'a, button, [role="button"], [role="link"], [role="switch"], [role="tab"], [role="menuitem"], [role="radio"], [role="checkbox"]';
  const out = [];
  for (const el of document.querySelectorAll('.v4 ' + SEL.split(', ').join(', .v4 '))) {
    if (el.closest('[aria-hidden="true"]')) continue;
    const s = getComputedStyle(el), b = el.getBoundingClientRect();
    if (s.display === 'none' || s.visibility === 'hidden' || (!b.width && !b.height)) continue;
    /* textContent, not innerText: long documents skip rendering off-screen chunks (content-visibility), where innerText is empty */
    if ((el.textContent || '').trim()) continue;
    if ((el.getAttribute('aria-label') || '').trim() || el.getAttribute('aria-labelledby') || (el.getAttribute('title') || '').trim()) continue;
    if (el.querySelector('img[alt]:not([alt=""])')) continue;
    out.push(el.getAttribute('data-testid') || el.outerHTML.slice(0, 80));
  }
  return out;
});

/* the elements that draw text themselves (a non-blank text node child) inside .v4: a container's own colour is not the
   colour of its children's text, so only these are measured. Disabled controls are exempt (WCAG 1.4.3). */
const TEXT_MARK = 'data-a11y-text';
const markText = page => page.evaluate(mark => {
  for (const e of document.querySelectorAll('[' + mark + ']')) e.removeAttribute(mark);
  for (const el of document.querySelectorAll('.v4 *')) {
    if (![...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim())) continue;
    if (el.closest('[aria-hidden="true"], [aria-disabled="true"], [disabled], svg')) continue;
    const s = getComputedStyle(el), b = el.getBoundingClientRect();
    if (s.display === 'none' || s.visibility === 'hidden' || !b.width || !b.height || parseFloat(s.opacity) === 0) continue;
    el.setAttribute(mark, '');
  }
}, TEXT_MARK);

/* console errors, except the 404 status of a navigation document (the test server answers deep links with the app shell
   and a 404 status; harness.mjs skips those in page.failed too) */
function watchConsole(page) {
  page.navs = new Set();
  page.realConsole = [];
  page.on('request', r => { if (r.isNavigationRequest()) page.navs.add(r.url()); });
  page.on('console', m => {
    if (m.type() !== 'error') return;
    const url = (m.location() || {}).url || '';
    if (/Failed to load resource/.test(m.text()) && page.navs.has(url)) return;
    page.realConsole.push(m.text() + (url ? ' @ ' + url : ''));
  });
}

async function walk(browser, vp, dark, routes) {
  const rows = [];
  const tag = `${vp === PHONE ? 'phone' : 'desktop'} ${dark ? 'dark' : 'light'}`;
  const pages = new Map();
  const pageFor = async r => {
    const k = r.key + '|' + (r.course || '');
    if (!pages.has(k)) {
      const p = await newPage(browser, { seed: ['snapshot', ...r.seed, ...(dark ? ['dark'] : [])], course: r.course, ...vp });
      watchConsole(p);
      pages.set(k, p);
    }
    return pages.get(k);
  };
  for (const r of routes) {
    const name = `${tag} /${r.path}`;
    const p = await pageFor(r);
    clearIssues(p);
    p.realConsole.length = 0;
    try {
      await openV4(p, r.path);
    } catch (e) {
      rows.push({ name: `${name}: opens`, ok: false, info: short(e.message) });
      continue;
    }
    await wait(400);
    if (await has(p, 'v4-placeholder')) { rows.push({ skip: true, name, info: 'placeholder screen (not built yet)' }); continue; }
    if (await has(p, 'v4-notfound')) { rows.push({ name: `${name}: renders (not the not-found screen)`, ok: false }); continue; }
    if (dark) rows.push({ name: `${name}: dark theme on`, ok: await isDarkUi(p) });
    const h1 = await h1Count(p);
    rows.push({ name: `${name}: exactly one H1`, ok: h1 === 1, info: String(h1) });
    rows.push({ name: `${name}: no sideways scroll`, ok: await noHScroll(p) });
    const small = await tapTargets(p);
    rows.push({ name: `${name}: tap targets >= 44 px`, ok: !small.length, info: short([...new Set(small)].join(', '), 300) });
    const names = await unnamed(p);
    rows.push({ name: `${name}: icon-only controls have an accessible name`, ok: !names.length, info: short([...new Set(names)].join(', '), 300) });
    await markText(p);
    const low = await contrast(p, [`[${TEXT_MARK}]`]);
    rows.push({ name: `${name}: text contrast AA`, ok: !low.length, info: short([...new Set(low)].join(' ; '), 300) });
    const ring = await focusRing(p, 8);
    rows.push({ name: `${name}: visible focus ring`, ok: !ring.length, info: short([...new Set(ring)].join(', '), 300) });
    await wait(150);
    const errs = [...issues(p), ...p.realConsole.map(e => 'console: ' + e)];
    rows.push({ name: `${name}: no console errors or failed requests`, ok: !errs.length, info: short(errs.join(' | '), 300) });
  }
  for (const p of pages.values()) await p.close();
  return rows;
}

const browser = await launch();
try {
  const routes = routeList();
  R.info(`${routes.length} routes x phone/desktop x light/dark`);
  const combos = [[PHONE, false], [PHONE, true], [DESKTOP, false], [DESKTOP, true]];
  const results = await Promise.all(combos.map(([vp, dark]) => walk(browser, vp, dark, routes)));
  for (const rows of results) {
    for (const row of rows) row.skip ? R.warn(`SKIP ${row.name}`, row.info) : R.check(row.name, row.ok, row.ok ? '' : row.info);
  }
} finally {
  await shutdown(browser);
}
process.exitCode = R.done('v4 a11y') ? 1 : 0;
