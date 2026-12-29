import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { siteDir } from './server.mjs';
import { APP_URL, settle, wait } from './harness.mjs';

/* Shared helpers of the v4 suites (tests/v4-*.mjs). Use them with harness.mjs (launch, newPage, reporter, ...).
   Viewports: PHONE 390x844 touch, DESKTOP 1280x860. */

export const PHONE = { width: 390, height: 844, mobile: true };
export const DESKTOP = { width: 1280, height: 860 };
export const SITE_TITLE = 'Live IT Written & MCQ Test';

/* the built data files, so expectations come from the data and nothing is hard-coded */
export const dataJson = f => JSON.parse(readFileSync(join(siteDir(), 'data', f), 'utf8'));

export const issues = page => [...page.errors.map(e => 'error: ' + e), ...page.failed.map(f => 'request: ' + f)];
export const count = (page, sel) => page.$$eval(sel, l => l.length);
export const has = async (page, id) => !!(await page.$(`[data-testid="${id}"]`));
export const textOf = (page, id) => page.$eval(`[data-testid="${id}"]`, e => e.innerText).catch(() => null);
export const pathOf = page => decodeURIComponent(new URL(page.url()).pathname).replace(/^\/[^/]+/, '').replace(/\/+$/, '') || '/';

/* open a /v4 path (with or without the leading /v4) and wait for the v4 shell */
export async function openV4(page, path = '') {
  const p = path.replace(/^\/+/, '');
  const url = APP_URL + '/' + (p === 'v4' || p.startsWith('v4/') || p.startsWith('v4?') ? p : ('v4' + (p ? '/' + p : '')));
  await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 });
  await page.waitForSelector('[data-testid="v4-shell"]', { timeout: 20000 });
  await settle(page);
  await wait(300);
}

/* the page never scrolls sideways */
export const noHScroll = page => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth <= 0
  && [...document.querySelectorAll('.v4')].every(e => e.scrollWidth - e.clientWidth <= 1));

/* every pressable inside .v4 (or root) is at least 44x44 px; inline links in running text (.md a, [data-inline]) are exempt.
   Returns the offenders as short strings. */
export function tapTargets(page, root = '.v4', min = 44) {
  return page.evaluate((root, min) => {
    const SEL = 'a, button, input, select, textarea, summary, [role="button"], [role="link"], [role="switch"], [role="tab"], [role="radio"], [role="checkbox"], [role="menuitem"]';
    const out = [];
    for (const r of document.querySelectorAll(root)) {
      for (const el of r.querySelectorAll(SEL)) {
        if (el.closest('[data-inline], .md') || el.closest('[aria-hidden="true"]')) continue;
        const s = getComputedStyle(el);
        if (s.display === 'none' || s.visibility === 'hidden') continue;
        const b = el.getBoundingClientRect();
        if (!b.width && !b.height) continue;
        if (b.width + 0.5 < min || b.height + 0.5 < min) {
          out.push(`${el.getAttribute('data-testid') || el.getAttribute('aria-label') || el.tagName.toLowerCase()} ${Math.round(b.width)}x${Math.round(b.height)}`);
        }
      }
    }
    return out;
  }, root, min);
}

/* heights of the fixed bars: top app bar, tab bar, exam bars */
export const chrome = page => page.evaluate(() => {
  const h = id => { const e = document.querySelector(`[data-testid="${id}"]`); return e ? Math.round(e.getBoundingClientRect().height) : 0; };
  return { top: h('top'), tabs: h('v4-tabbar'), examTop: h('exam-head'), examBottom: h('v4-exam-bottom') };
});

/* the timer is on screen after scrolling the page to the end */
export async function timerInView(page, id = 'timer') {
  await page.evaluate(() => {
    for (const el of document.querySelectorAll('*')) {
      const s = getComputedStyle(el);
      if (/(auto|scroll)/.test(s.overflowY) && el.scrollHeight > el.clientHeight) el.scrollTop = el.scrollHeight;
    }
    window.scrollTo(0, document.body.scrollHeight);
  });
  await wait(200);
  return page.$eval(`[data-testid="${id}"]`, e => {
    const b = e.getBoundingClientRect();
    return b.height > 0 && b.top >= 0 && b.bottom <= window.innerHeight;
  }).catch(() => false);
}

/* press Tab n times; every focused element shows an outline or box-shadow ring of at least 2 px. Returns the misses. */
export async function focusRing(page, n = 8) {
  const misses = [];
  await page.evaluate(() => { document.activeElement && document.activeElement.blur && document.activeElement.blur(); window.scrollTo(0, 0); });
  for (let i = 0; i < n; i++) {
    await page.keyboard.press('Tab');
    await wait(60);
    const r = await page.evaluate(() => {
      const e = document.activeElement;
      if (!e || e === document.body || e.tagName === 'IFRAME') return null; /* focus has moved into a third-party frame (the Drive player), which draws its own focus */
      const s = getComputedStyle(e);
      const outline = s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) >= 2;
      const shadow = s.boxShadow && s.boxShadow !== 'none' && /\s([2-9]|\d{2,})px/.test(s.boxShadow);
      return { ok: outline || shadow, what: e.getAttribute('data-testid') || e.getAttribute('aria-label') || e.tagName };
    });
    if (r && !r.ok) misses.push(r.what);
  }
  return misses;
}

/* contrast ratio of text colour against the nearest opaque background, for each element matching the selectors;
   returns the failures (below 4.5:1, or 3:1 for text 18.66 px bold / 24 px and up) */
export function contrast(page, selectors) {
  return page.evaluate(sels => {
    const rgb = c => (c.match(/[\d.]+/g) || []).map(Number);
    const lum = ([r, g, b]) => {
      const f = v => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
      return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
    };
    const bgOf = el => {
      for (let e = el; e; e = e.parentElement) {
        const c = rgb(getComputedStyle(e).backgroundColor);
        if (c.length >= 3 && (c.length < 4 || c[3] > 0.5)) return c;
      }
      return [255, 255, 255];
    };
    const out = [];
    for (const sel of sels) {
      for (const el of document.querySelectorAll(sel)) {
        if (!el.innerText || !el.innerText.trim()) continue;
        const s = getComputedStyle(el);
        const a = lum(rgb(s.color)), b = lum(bgOf(el));
        const ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
        const size = parseFloat(s.fontSize), bold = parseInt(s.fontWeight, 10) >= 700;
        const need = size >= 24 || (bold && size >= 18.66) ? 3 : 4.5;
        if (ratio < need) out.push(`${sel} "${el.innerText.trim().slice(0, 30)}" ${ratio.toFixed(2)}`);
      }
    }
    return out;
  }, selectors);
}

/* the dark theme is on (the dark seed or the theme switch) */
export const isDarkUi = page => page.evaluate(() => !!document.querySelector('.dark'));

/* exactly one H1 on the page */
export const h1Count = page => page.$$eval('[role="heading"][aria-level="1"], h1', l => l.filter(e => e.getBoundingClientRect().height > 0).length);

/* the v4 code must stay in its lazy chunk: none of these strings in the entry or __common JS */
export const V4_MARKS = ['v4-shell', 'v4-tabbar', 'v4-sidenav', 'Skip to content', 'library.home'];
export function bundleMarks(marks = V4_MARKS) {
  const js = join(siteDir(), '_expo', 'static', 'js', 'web');
  const files = readdirSync(js).filter(f => f.endsWith('.js'));
  const shared = files.filter(f => /^(entry|__common)-/.test(f));
  return marks.map(m => ({
    mark: m,
    shared: shared.filter(f => readFileSync(join(js, f), 'utf8').includes(m)),
    anywhere: files.filter(f => readFileSync(join(js, f), 'utf8').includes(m)),
  }));
}
