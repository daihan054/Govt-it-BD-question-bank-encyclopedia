import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { gzipSync } from 'node:zlib';
import { BASE_PATH, siteDir } from './server.mjs';
import {
  APP_URL, HAS_LEGACY, NOT_FOUND_TEXT, OLD, decodedPath, launch, livePath, newPage, option, reporter, settle, short, shutdown, siteData, wait,
} from './harness.mjs';

/* 420 KB while the v3 screens are still in the code (v4 plan D1 b); v4 is the main site now (the cut-over), and the budget
   goes back to 400 KB in the cleanup that deletes the v3 screens (ARCHITECTURE.md 14, cut-over step 5) */
const JS_BUDGET = 420 * 1024;
const FIRST_RENDER_BUDGET = 2000;
const CLS_LIMIT = 0.01;
const NETWORKS = {
  'slow 4G': { downloadThroughput: (1.6e6 / 8) * 0.9, uploadThroughput: (750e3 / 8) * 0.9, latency: 150 * 3.75 },
  'fast 4G': { downloadThroughput: (9e6 / 8) * 0.9, uploadThroughput: (1.5e6 / 8) * 0.9, latency: 60 * 2.75 },
};
/* pages of the site with images in the question text: written reading pages (circuit diagrams) and an MCQ reading page.
   A page whose subject or subtopic is gone is swapped by livePath; a page that no longer shows an image among its first 20
   questions is swapped for the first reading page of the same kind in the built data that does, so a renamed subtopic or a
   moved question cannot quietly leave the layout-shift check without a page to measure */
const WANTED_IMAGE_PAGES = [
  'v4/written/read/electrical-and-electronics/AC%20Circuits%20%26%20Power%20Analysis',
  'v4/written/read/electrical-and-electronics/Electrical%20Circuits%20%26%20Protection%20Devices',
  'v4/mcq/read/dld/Boolean%20Algebra%20%26%20Simplification',
];
const IMG = /!\[[^\]]*\]\(|<img\s/i;
const READ_PAGE = /^v4\/(mcq|written)\/read\/([^/]+)\/([^/]+)$/;
const imageSubs = (kind, topic) => {
  let qs;
  try { qs = siteData(`${kind}/${topic}`); } catch { return []; }
  const subs = new Map();
  for (const q of qs) subs.set(q.sub, [...(subs.get(q.sub) || []), q]);
  return [...subs].filter(([, list]) => list.slice(0, 20).some(q => IMG.test(q.q || ''))).map(([sub]) => sub);
};
const readPage = (kind, topic, sub) => `v4/${kind}/read/${encodeURIComponent(topic)}/${encodeURIComponent(sub)}`;
function imagePages() {
  const want = WANTED_IMAGE_PAGES.map(path => {
    const [, kind, topic, sub] = path.match(READ_PAGE).map(decodeURIComponent);
    return { path, kind, page: imageSubs(kind, topic).includes(sub) ? path : null };
  });
  const picked = want.map(w => w.page).filter(Boolean), swaps = [];
  const free = (kind, topic, sub) => imageSubs(kind, topic).includes(sub) && !picked.includes(readPage(kind, topic, sub));
  for (const w of want.filter(x => !x.page)) {
    const [, , topic, sub] = livePath(w.path).match(READ_PAGE).map(decodeURIComponent);
    const t = free(w.kind, topic, sub) ? { topic, sub }
      : siteData('index')[w.kind].topics.map(x => ({ topic: x.topic, sub: imageSubs(w.kind, x.topic).find(y => free(w.kind, x.topic, y)) })).find(x => x.sub);
    if (t) { w.page = readPage(w.kind, t.topic, t.sub); picked.push(w.page); }
    swaps.push(w.page ? `${w.path} -> ${w.page}` : `${w.path}: no ${w.kind} reading page with an image in the data`);
  }
  return { pages: picked, swaps };
}
const CLS_PAGES = option('cls') ? { pages: option('cls').split(','), swaps: [] } : imagePages();
const R = reporter();
const kb = n => (n / 1024).toFixed(1) + ' KB';

function firstBundle() {
  const site = siteDir();
  const html = readFileSync(join(site, 'index.html'), 'utf8');
  const local = src => join(site, decodeURIComponent(new URL(src, 'http://x' + BASE_PATH + '/').pathname).slice(BASE_PATH.length));
  const size = src => {
    const f = local(src);
    if (!existsSync(f)) return { src, raw: 0, gz: 0, missing: true };
    const buf = readFileSync(f);
    return { src, raw: buf.length, gz: gzipSync(buf).length };
  };
  const scripts = [...html.matchAll(/<script[^>]*\ssrc="([^"]+)"/g)].map(m => size(m[1]));
  const styles = [...html.matchAll(/<link[^>]*rel="stylesheet"[^>]*href="([^"]+)"/g)].map(m => size(m[1]));
  return { scripts, styles };
}

async function firstRender(browser, url, net, isNew) {
  const p = await newPage(browser, { width: 390, height: 844, mobile: true });
  await p.setCacheEnabled(false);
  const cdp = await p.createCDPSession();
  await cdp.send('Network.enable');
  await cdp.send('Network.emulateNetworkConditions', { offline: false, ...NETWORKS[net] });
  await p.emulateCPUThrottling(4);
  await p.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
  const shown = await p.waitForFunction(isNew => {
    if (isNew) {
      const top = document.querySelector('[data-testid="v4-shell"]');
      const home = document.querySelector('[data-testid="v4-home-mcq-care"]');
      return top && home && home.innerText.trim().length > 0 ? performance.now() : false;
    }
    const app = document.querySelector('#app');
    return app && !app.querySelector('p.loading') && app.innerText.trim().length > 0 ? performance.now() : false;
  }, { polling: 'raf', timeout: 60000 }, isNew).then(h => h.jsonValue()).catch(() => null);
  await settle(p, { idle: 800, timeout: 60000 });
  const m = await p.evaluate(shown => {
    const fcp = performance.getEntriesByName('first-contentful-paint')[0];
    const js = performance.getEntriesByType('resource').filter(r => /\.m?js(\?|$)/.test(r.name));
    const sum = list => list.reduce((s, r) => s + (r.encodedBodySize || r.transferSize || 0), 0);
    const early = js.filter(r => shown != null && r.responseEnd <= shown);
    return {
      fcp: fcp ? Math.round(fcp.startTime) : null,
      jsFirst: sum(early), jsFirstFiles: early.length, jsAll: sum(js), jsAllFiles: js.length,
    };
  }, shown);
  const errors = p.errors.slice();
  await p.close();
  return { shown: shown == null ? null : Math.round(shown), ...m, errors };
}

async function layoutShift(browser, path) {
  const p = await newPage(browser, { width: 390, height: 844, mobile: true });
  const cdp = await p.createCDPSession();
  await cdp.send('Network.enable');
  await cdp.send('Network.emulateNetworkConditions', { offline: false, ...NETWORKS['fast 4G'] });
  await p.evaluateOnNewDocument(() => {
    window.__shifts = [];
    try {
      new PerformanceObserver(list => {
        for (const e of list.getEntries()) {
          if (e.hadRecentInput) continue;
          const img = (e.sources || []).some(s => s.node && (s.node.nodeName === 'IMG' || (s.node.querySelector && s.node.querySelector('img'))));
          window.__shifts.push({ value: e.value, img });
        }
      }).observe({ type: 'layout-shift', buffered: true });
    } catch { /* unsupported */ }
  });
  await p.goto(APP_URL + '/' + path, { waitUntil: 'domcontentloaded', timeout: 60000 });
  await settle(p, { idle: 800, timeout: 60000 });
  await wait(500);
  const text = await p.evaluate(() => document.body.innerText);
  const landed = decodedPath(p.url());
  if (text.includes(NOT_FOUND_TEXT) || landed !== decodedPath(APP_URL + '/' + path)) {
    await p.close();
    return { gone: text.includes(NOT_FOUND_TEXT) ? 'no such page' : `redirected to ${landed.slice(decodedPath(APP_URL).length) || '/'}` };
  }
  for (let i = 0; i < 12; i++) {
    const more = await p.evaluate(() => {
      let moved = false;
      for (const el of document.querySelectorAll('*')) {
        const s = getComputedStyle(el);
        if (/(auto|scroll)/.test(s.overflowY) && el.scrollHeight > el.clientHeight + 4) {
          const before = el.scrollTop;
          el.scrollTop += el.clientHeight * 0.8;
          moved ||= el.scrollTop !== before;
        }
      }
      return moved;
    });
    await wait(400);
    if (!more) break;
  }
  await settle(p, { idle: 800, timeout: 30000 });
  await wait(500);
  const r = await p.evaluate(() => ({
    images: document.querySelectorAll('img').length,
    cls: window.__shifts.reduce((s, e) => s + e.value, 0),
    imgCls: window.__shifts.filter(e => e.img).reduce((s, e) => s + e.value, 0),
    shifts: window.__shifts.length,
  }));
  await p.close();
  return r;
}

const browser = await launch();
let failed = 0;
try {
  const { scripts, styles } = firstBundle();
  const jsGz = scripts.reduce((s, f) => s + f.gz, 0);
  for (const f of scripts) R.info(`script ${f.src.split('/').pop()}: ${kb(f.raw)} raw, ${kb(f.gz)} gzip${f.missing ? ' (MISSING)' : ''}`);
  R.info(`css: ${kb(styles.reduce((s, f) => s + f.gz, 0))} gzip in ${styles.length} files`);
  R.check(`first-bundle JS of the site is under ${kb(JS_BUDGET)} gzip`, scripts.length > 0 && !scripts.some(f => f.missing) && jsGz <= JS_BUDGET,
    `${kb(jsGz)} in ${scripts.length} scripts`);

  for (const net of Object.keys(NETWORKS)) {
    const n = await firstRender(browser, APP_URL + '/', net, true);
    const line = `home first render ${n.shown ?? 'never'} ms, FCP ${n.fcp} ms; JS before it ${kb(n.jsFirst)} in ${n.jsFirstFiles} files, `
      + `${kb(n.jsAll)} in ${n.jsAllFiles} files after the idle preloads`;
    if (n.shown != null && n.shown <= FIRST_RENDER_BUDGET) R.info(`OK    site, ${net}, CPU 4x: ${line} (budget ${FIRST_RENDER_BUDGET} ms)`);
    else R.warn(`site, ${net}, CPU 4x: over the ${FIRST_RENDER_BUDGET} ms budget`, line);
    if (n.errors.length) R.warn('page errors during the timed load', short(n.errors.join(' | '), 300));
    if (!HAS_LEGACY) continue;
    const o = await firstRender(browser, OLD + '/', net, false);
    R.info(`old app, ${net}, CPU 4x: home first render ${o.shown ?? 'never'} ms, FCP ${o.fcp} ms (for comparison)`);
  }

  let measured = 0;
  for (const swap of CLS_PAGES.swaps) R.warn('CLS page swapped (the named page is gone or shows no image among its first 20 questions)', swap);
  for (const path of CLS_PAGES.pages) {
    const c = await layoutShift(browser, path);
    if (c.gone) { R.warn(`CLS /${path}: ${c.gone}, not measured (pick a page that exists with --cls=)`); continue; }
    if (!c.images) { R.info(`CLS /${path}: no images on the page, skipped`); continue; }
    measured++;
    const line = `${c.images} images, CLS from images ${c.imgCls.toFixed(4)}, total CLS ${c.cls.toFixed(4)} (${c.shifts} shifts)`;
    if (c.imgCls <= CLS_LIMIT) R.info(`OK    CLS /${path}: ${line}`);
    else R.warn(`CLS /${path}: images shift the layout`, line);
  }
  if (!measured) R.warn('no page with images could be measured for layout shift');
} catch (e) {
  console.error('PERF CRASHED', e);
  failed = 1;
} finally {
  failed = R.done('perf') || failed;
  await shutdown(browser);
}
process.exit(failed ? 1 : 0);
