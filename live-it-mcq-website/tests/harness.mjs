import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { BASE_PATH, LEGACY_PREFIX, legacyDir, port, siteDir, startServer } from './server.mjs';

const require = createRequire(import.meta.url);
const puppeteer = require('puppeteer-core');

export const HERE = fileURLToPath(new URL('.', import.meta.url));
export const APP = fileURLToPath(new URL('..', import.meta.url));
const HOST = 'livemcq.test';
export const ORIGIN = process.env.TEST_ORIGIN || `http://${HOST}:${port()}`;
export const BASE = ORIGIN + BASE_PATH;
export const APP_URL = BASE;
export const OLD = BASE + LEGACY_PREFIX;
export const HAS_LEGACY = !!legacyDir();
export const LS_KEY = 'livemcq-state-v1';
export const RUNNING_KEY = 'livemcq-running';
export const WRUNNING_KEY = 'livemcq-written-running';
export const DARK_KEY = 'livemcq-dark';
export const NOT_FOUND_TEXT = "This page doesn't exist";
export const SNAPSHOT = readFileSync(new URL('../src/state/fixtures/legacy-snapshot.json', import.meta.url), 'utf8').trim();
export const SNAPSHOT_NODELETE = readFileSync(new URL('../src/state/fixtures/legacy-snapshot-nodelete.json', import.meta.url), 'utf8').trim();
export const ROUTES = JSON.parse(readFileSync(new URL('./routes.json', import.meta.url), 'utf8')).routes;
const RUNNING = JSON.parse(readFileSync(new URL('./fixtures/running.json', import.meta.url), 'utf8'));

/* ---- the bank as the built site serves it (SITE_DIR/data): the CI suites pick their content pages, job names, documents and
   seeded question ids from it at run time, so a pure content change in the md folders (a renamed subtopic, a reworded
   question, a new job) cannot fail them. A wanted item that still exists is used as it is (the path stays byte for byte);
   a missing one is swapped for a live item of the same kind, from the default 'previous' source where the data says so. ---- */
const dataCache = new Map();
export function siteData(name) {
  if (!dataCache.has(name)) dataCache.set(name, JSON.parse(readFileSync(join(siteDir(), 'data', name + '.json'), 'utf8')));
  return dataCache.get(name);
}

/* questions in a subtopic, of the 'previous' source when the index splits the count by source */
const subCount = n => Array.isArray(n) ? Number(n[0]) || 0 : Number(n) || 0;
const liveTopics = kind => siteData('index')[kind].topics.filter(t => t.subs && t.subs.some(s => subCount(s.n) > 0));

/* a subject (and subtopic) of the MCQ or written bank that exists: the wanted one when it does, else the first live one
   (subtopics are listed largest first) */
function liveSubject(kind, topic, sub) {
  const all = liveTopics(kind);
  const t = all.find(x => x.topic === topic) || all.find(x => !x.general) || all[0];
  if (!t) throw new Error(`no ${kind} subject in ${join(siteDir(), 'data', 'index.json')}`);
  const out = { topic: t.topic, name: t.name };
  if (sub !== undefined) {
    const s = (t.topic === topic && t.subs.find(x => x.sub === sub && subCount(x.n) > 0)) || t.subs.find(x => subCount(x.n) > 0);
    out.sub = s.sub;
  }
  out.swapped = out.topic !== topic || (sub !== undefined && out.sub !== sub);
  return out;
}
export const liveMcq = (topic, sub) => liveSubject('mcq', topic, sub);
export const liveWritten = (topic, sub) => liveSubject('written', topic, sub);

/* a job of jobs.json that exists, else the newest one of the same kind: 'written' wants a written-only job (no MCQ),
   'mcq' one with MCQ */
export function liveJob(name, kind = 'mcq') {
  const jobs = siteData('jobs');
  const hit = jobs.find(j => j.name === name);
  if (hit) return hit.name;
  const same = jobs.filter(j => kind === 'written' ? !(j.ids || []).length && (j.w || []).length : (j.ids || []).length)
    .sort((x, y) => (Number(y.added) || 0) - (Number(x.added) || 0));
  if (!same.length) throw new Error(`no ${kind} job in jobs.json`);
  return same[0].name;
}

/* a hand note (group 'topic', 'petrobangla', ...), suggestion pack or viva write-up id that exists */
export function liveDoc(kind, id, group) {
  const ix = siteData('index');
  const list = kind === 'hn' ? ((ix.handnotes.find(h => h.id === group) || ix.handnotes[0]).docs)
    : kind === 'sg' ? ix.suggestions : (ix.viva.items || []);
  if (list.some(d => d.id === id)) return id;
  if (!list.length || !list[0].id) throw new Error(`no ${kind} document in index.json`);
  return list[0].id;
}

/* a site path with its content segments (subject, subtopic, job, document) checked against the data and swapped when gone;
   other paths come back unchanged. kind: 'written' for a path that wants a written-only job */
export function livePath(path, { job = 'mcq' } = {}) {
  const [bare, query] = path.split(/(?=\?)/);
  const raw = bare.split('/');
  const seg = raw.map(s => { try { return decodeURIComponent(s); } catch { return s; } });
  const out = raw.slice();
  const set = (i, v) => { if (v !== seg[i]) out[i] = encodeURIComponent(v); };
  const at = seg[0] === 'v3' || seg[0] === 'v4' ? 1 : 0;
  const head = seg[at], area = seg[at + 1];
  const subject = (kind, i) => {
    if (!seg[i]) return;
    const s = kind === 'mcq' ? liveMcq(seg[i], seg[i + 1]) : liveWritten(seg[i], seg[i + 1]);
    set(i, s.topic);
    if (seg[i + 1] !== undefined) set(i + 1, s.sub);
  };
  if (head === 'topic' && !at) subject('mcq', 1);
  else if ((head === 'w' || head === 'wread') && !at) subject('written', 1);
  else if (head === 'wcustom' && !at && seg[1]) set(1, liveWritten(seg[1]).topic);
  else if (head === 'mcq' && (area === 'care' || area === 'read')) subject('mcq', at + 2);
  else if (head === 'written' && (area === 'care' || area === 'read')) subject('written', at + 2);
  else if (head === 'job' && seg[at + 1]) set(at + 1, liveJob(seg[at + 1], job));
  else if ((head === 'mcq' || head === 'written') && area === 'job' && seg[at + 2]) set(at + 2, liveJob(seg[at + 2], job));
  else if (head === 'hn' && seg[at + 2]) set(at + 2, liveDoc('hn', seg[at + 2], seg[at + 1]));
  else if ((head === 'sg' || head === 'vv') && seg[at + 1]) set(at + 1, liveDoc(head, seg[at + 1]));
  return out.join('/') + (query || '');
}

/* a routes.json entry with its path and final page resolved by livePath; swapped tells what changed */
export function liveRoute(r) {
  const opts = { job: /written/.test(r.name) ? 'written' : 'mcq' };
  const path = livePath(r.path, opts);
  const final = r.final === undefined ? undefined : livePath(r.final, opts);
  if (path === r.path && final === r.final) return r;
  return { ...r, path, ...(final === undefined ? {} : { final }), swapped: `${r.path} -> ${path} (not in the data)` };
}

/* a question id that exists (MCQ or written): the wanted one, else the first live one of the 'previous' source */
export function liveId(kind, id) {
  const ids = siteData('ids')[kind];
  if (ids.some(x => x[0] === id)) return id;
  const hit = ids.find(x => !x[2]) || ids[0];
  if (!hit) throw new Error(`no ${kind} id in ids.json`);
  return hit[0];
}

/* the seeded running exam (fixtures/running.json) with question ids that exist: unchanged while all of them do; a missing
   id is swapped for a live one of the same subject (the exam's scope, else a kept question's), not already in the exam */
function liveRunning(kind) {
  const raw = RUNNING[kind === 'mcq' ? 'mcq' : 'written'];
  const data = siteData('ids');
  const pool = data[kind];
  const byId = new Map(pool.map(x => [x[0], x]));
  const o = JSON.parse(raw);
  if (o.ids.every(id => byId.has(id)) && (!o.scope || !o.scope.topic || data.topics.includes(o.scope.topic))) return raw;
  const topicOf = id => data.topics[byId.get(id)[1]];
  const kept = o.ids.filter(id => byId.has(id));
  const want = o.scope && data.topics.includes(o.scope.topic) ? o.scope.topic : kept.length ? topicOf(kept[0]) : data.topics[(pool.find(x => !x[2]) || pool[0])[1]];
  const spare = pool.filter(x => !x[2] && !o.ids.includes(x[0])).sort((a, b) => (data.topics[b[1]] === want) - (data.topics[a[1]] === want));
  o.ids = o.ids.map(id => byId.has(id) ? id : spare.shift()[0]);
  if (o.scope && o.scope.topic && o.scope.topic !== want) o.scope = { ...o.scope, topic: want, sub: null };
  return JSON.stringify(o);
}

/* window.__LIVEMCQ_COURSE_FAKE__ (honoured by src/features/course/access.ts only on test hosts): course access without
   Firebase. The ids are dummies of the right shape; the real ones are never in the repo. */
const DUMMY_DRIVE = '1' + 'x'.repeat(32);
export const COURSE_FAKE = {
  granted: {
    status: 'granted', isAdmin: false,
    videos: { VIDEO_BASE: '', DRIVE: Object.fromEntries(Array.from({ length: 80 }, (_, i) => [i + 1, DUMMY_DRIVE])) },
  },
  none: { status: 'none', isAdmin: false, videos: null },
  requested: { status: 'requested', isAdmin: false, videos: null },
  admin: { status: 'none', isAdmin: true, videos: null },
};

export const wait = ms => new Promise(r => setTimeout(r, ms));
export const args = process.argv.slice(2);
export const flag = name => args.includes('--' + name);
export const option = name => {
  const hit = args.find(a => a.startsWith('--' + name + '='));
  return hit ? hit.slice(name.length + 3) : undefined;
};

export function chromePath() {
  if (process.env.CHROME_PATH) return process.env.CHROME_PATH;
  const mac = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
  if (process.platform === 'darwin' && existsSync(mac)) return mac;
  for (const name of ['google-chrome', 'google-chrome-stable', 'chromium', 'chromium-browser', 'chrome']) {
    try {
      const p = execFileSync('which', [name], { encoding: 'utf8' }).trim();
      if (p) return p;
    } catch { /* try the next one */ }
  }
  throw new Error('Chrome not found: set CHROME_PATH');
}

let server = null;
export async function ensureServer() {
  try {
    const r = await fetch(`http://127.0.0.1:${port()}${BASE_PATH}/`, { redirect: 'manual' });
    if (r.status < 500) return;
  } catch { /* not running */ }
  server = await startServer({ site: siteDir(), legacy: legacyDir() });
}

export async function launch() {
  await ensureServer();
  const browser = await puppeteer.launch({
    executablePath: chromePath(),
    headless: true,
    args: [
      '--autoplay-policy=no-user-gesture-required',
      '--font-render-hinting=none',
      '--hide-scrollbars',
      `--host-resolver-rules=MAP ${HOST} 127.0.0.1`,
      '--no-proxy-server',
      `--unsafely-treat-insecure-origin-as-secure=${ORIGIN}`,
      ...(process.platform === 'linux' ? ['--no-sandbox', '--disable-dev-shm-usage'] : []),
    ],
  });
  return browser;
}

export async function shutdown(browser) {
  if (browser) await browser.close().catch(() => {});
  if (server) await new Promise(r => server.close(r));
}

export function seedValues(seed = []) {
  const out = {};
  for (const s of seed) {
    if (s === 'snapshot') out[LS_KEY] = SNAPSHOT;
    else if (s === 'snapshot-nodelete') out[LS_KEY] = SNAPSHOT_NODELETE;
    else if (s === 'running') out[RUNNING_KEY] = liveRunning('mcq');
    else if (s === 'wrunning') out[WRUNNING_KEY] = liveRunning('written');
    else if (s === 'dark') out[DARK_KEY] = '1';
    else throw new Error('unknown seed ' + s);
  }
  return out;
}

const ours = url => url.startsWith(BASE + '/');

export async function newPage(browser, { seed = [], width = 1200, height = 900, mobile = false, course } = {}) {
  const context = await browser.createBrowserContext();
  const page = await context.newPage();
  await page.setViewport({ width, height, isMobile: mobile, hasTouch: mobile, deviceScaleFactor: 1 });
  page.errors = [];
  page.failed = [];
  page.consoleErrors = [];
  page.on('pageerror', e => page.errors.push(String(e && e.message || e)));
  page.on('console', m => { if (m.type() === 'error') page.consoleErrors.push(m.text()); });
  page.nativeDialogs = [];
  page.on('dialog', d => { page.nativeDialogs.push(d.message()); d.accept().catch(() => {}); });
  page.on('requestfailed', r => {
    const why = r.failure() && r.failure().errorText;
    if (ours(r.url()) && why !== 'net::ERR_ABORTED') page.failed.push(`${why} ${r.url()}`);
  });
  page.on('response', r => {
    const req = r.request();
    if (!ours(r.url()) || r.status() < 400) return;
    if (req.isNavigationRequest() && req.resourceType() === 'document') return;
    page.failed.push(`${r.status()} ${r.url()}`);
  });
  if (course) {
    if (!COURSE_FAKE[course]) throw new Error('unknown course fake ' + course);
    await page.evaluateOnNewDocument(f => { window.__LIVEMCQ_COURSE_FAKE__ = f; }, COURSE_FAKE[course]);
  }
  const values = seedValues(seed);
  if (Object.keys(values).length) {
    await page.evaluateOnNewDocument((values, origin) => {
      try {
        if (location.origin !== origin || window.top !== window || sessionStorage.getItem('__seeded')) return;
        sessionStorage.setItem('__seeded', '1');
        for (const [k, v] of Object.entries(values)) {
          if (k === 'livemcq-running' || k === 'livemcq-written-running') {
            const o = JSON.parse(v);
            o.startedAt = Date.now();
            localStorage.setItem(k, JSON.stringify(o));
          } else localStorage.setItem(k, v);
        }
      } catch { /* storage blocked */ }
    }, values, ORIGIN);
  }
  page.close = (orig => async () => { await orig.call(page).catch(() => {}); await context.close().catch(() => {}); })(page.close);
  return page;
}

export function clearIssues(page) {
  page.errors.length = 0;
  page.failed.length = 0;
  page.consoleErrors.length = 0;
}

export const readState = page => page.evaluate(k => localStorage.getItem(k), LS_KEY);
export const readKey = (page, key) => page.evaluate(k => localStorage.getItem(k), key);

export async function settle(page, { idle = 500, timeout = 15000 } = {}) {
  await page.waitForNetworkIdle({ idleTime: idle, timeout }).catch(() => {});
}

export function screenText(page) {
  return page.evaluate(() => {
    const all = document.body ? document.body.innerText : '';
    const top = document.querySelector('[data-testid="top"]');
    const t = top ? top.innerText : '';
    return (t && all.includes(t) ? all.replace(t, '') : all).trim();
  });
}

export async function waitForScreen(page, { timeout = 15000, stable = 600 } = {}) {
  const end = Date.now() + timeout;
  let last = null, since = Date.now();
  while (Date.now() < end) {
    const now = await screenText(page).catch(() => '');
    if (now !== last) { last = now; since = Date.now(); }
    else if (now.replace(/\s/g, '').length > 0 && Date.now() - since >= stable) return now;
    await wait(150);
  }
  return last || '';
}

export async function openNew(page, path) {
  await page.goto(APP_URL + '/' + path, { waitUntil: 'domcontentloaded', timeout: 30000 });
  await page.waitForSelector('[data-testid="top"], [data-testid="exam-head"], [data-testid="v4-shell"]', { timeout: 20000 }).catch(() => {});
  await settle(page);
  return waitForScreen(page);
}

export async function openOld(page, hashPath) {
  if (!HAS_LEGACY) throw new Error('the old app is not served: set LEGACY_DIR to a scripts/build_site.py build');
  await page.goto(OLD + '/#/' + hashPath, { waitUntil: 'domcontentloaded', timeout: 30000 });
  await page.waitForFunction(() => {
    const app = document.querySelector('#app');
    const ready = typeof BY_ID !== 'undefined' && BY_ID instanceof Map;
    return ready && app && (!app.querySelector('p.loading') || location.hash === '#/settings');
  }, { timeout: 20000 }).catch(() => {});
  await settle(page);
  await wait(300);
  return page.evaluate(() => (document.querySelector('#app') || document.body).innerText.trim());
}

export const NO_MOTION_CSS = '*,*::before,*::after{animation-duration:0s!important;animation-delay:0s!important;transition:none!important;caret-color:transparent!important}';

export function decodedPath(url) {
  try { return decodeURIComponent(new URL(url).pathname).replace(/\/+$/, ''); } catch { return url; }
}

export function selectRoutes() {
  const only = option('route'), group = option('group');
  return ROUTES.filter(r => (!only || only.split(',').includes(r.name)) && (!group || group.split(',').includes(r.group)));
}

export function reporter() {
  let pass = 0, fail = 0, warn = 0;
  const rows = [];
  return {
    check(name, ok, info = '') {
      ok ? pass++ : fail++;
      rows.push({ name, ok, info });
      console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${info ? '  -- ' + info : ''}`);
      return ok;
    },
    warn(name, info = '') {
      warn++;
      console.log(`WARN  ${name}${info ? '  -- ' + info : ''}`);
    },
    info(line) { console.log('      ' + line); },
    rows,
    get failed() { return fail; },
    done(label) {
      console.log(`\n${label}: ${pass} passed, ${fail} failed${warn ? ', ' + warn + ' warnings' : ''}`);
      return fail;
    },
  };
}

export const short = (s, n = 160) => String(s).replace(/\s+/g, ' ').slice(0, n);

/* the in-app dialog (src/state/dialog.ts, ConfirmSheet): wait for it, read it, answer it */
const DLG = '[data-testid="dlg"]';
export async function dialogText(page, timeout = 8000) {
  await page.waitForSelector(DLG, { visible: true, timeout });
  return page.$eval(DLG, e => e.innerText);
}
async function dialogPress(page, id, timeout) {
  await page.waitForSelector(DLG, { visible: true, timeout });
  await page.$eval(`[data-testid="${id}"]`, e => e.click());
  await page.waitForFunction(sel => !document.querySelector(sel), { timeout: 5000 }, DLG).catch(() => {});
}
export const dialogOk = (page, timeout = 8000) => dialogPress(page, 'dlg-ok', timeout);
export const dialogCancel = (page, timeout = 8000) => dialogPress(page, 'dlg-cancel', timeout);
/* no window.confirm / alert / prompt was shown on this page */
export const noNativeDialogs = page => !page.nativeDialogs.length;

/* click an element by test id, scrolled into view (falls back to a DOM click when puppeteer finds it covered) */
export async function clickId(page, id, timeout = 20000) {
  const el = await page.waitForSelector(`[data-testid="${id}"]`, { visible: true, timeout });
  await el.evaluate(e => e.scrollIntoView({ block: 'center' }));
  await el.click().catch(() => el.evaluate(e => e.click()));
}
