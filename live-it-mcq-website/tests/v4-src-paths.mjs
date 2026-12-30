import { launch, newPage, reporter, short, shutdown, wait } from './harness.mjs';
import { openV4, pathOf, textOf } from './v4-kit.mjs';

/* Subtopic row links (src/lib/v3paths.ts pathSeg): a name holding "(...)" (or ! ' * : and the like) must be in the row's
   href in a form Expo Router keeps, so open-in-new-tab and copy-link land on the subtopic, not on its subject page. Every
   subtopic row of the subject pages below is read, and its href is opened directly in a fresh page.
   Run: SITE_DIR=<build> PORT=8882 node tests/v4-src-paths.mjs (SRC_TOPIC=<slug> checks another subject) */

const R = reporter();
const TOPIC = process.env.SRC_TOPIC || 'dld';
const PAGES = [
  { path: `mcq/care/${TOPIC}`, rows: '[data-testid="sub-tile"]' },
  { path: `mcq/read/${TOPIC}`, rows: '[data-testid="sub-row"]' },
  { path: `written/care/${TOPIC}`, rows: '[data-testid^="v3w-sub-"]' },
  { path: `written/read/${TOPIC}`, rows: '[data-testid^="wr-sub-"]' },
];
const SPECIAL = /[()!'*:]/;

/* only the rows themselves (not their "-status" badges, which share the testid prefix) */
const rowsOf = (p, sel) => p.$$eval(sel, l => l.filter(e => /^(sub-tile|sub-row|v3w-sub-\d+|wr-sub-\d+)$/.test(e.dataset.testid)).map(e => ({
  href: (e.closest('a') || e).getAttribute('href') || '',
  title: (e.innerText || '').split('\n')[0].trim(),
})));

async function landsOn(browser, href, want, rowSel) {
  const q = await newPage(browser);
  try {
    await q.goto(href, { waitUntil: 'domcontentloaded', timeout: 30000 });
    await q.waitForSelector('[data-testid="v4-shell"]', { timeout: 20000 });
    await wait(400);
    const end = Date.now() + 8000;
    while (Date.now() < end && pathOf(q) !== want) await wait(150);
    const at = pathOf(q);
    const subjectRows = (await rowsOf(q, rowSel)).length;
    return { ok: at === want && subjectRows === 0, at, subjectRows, h1: await textOf(q, 'v4-h1') };
  } finally {
    await q.browserContext().close().catch(() => {});
  }
}

async function run(browser) {
  const p = await newPage(browser);
  let special = 0;
  for (const { path, rows: sel } of PAGES) {
    await openV4(p, path);
    await p.waitForSelector(sel, { timeout: 15000 }).catch(() => {});
    await wait(300);
    const rows = (await rowsOf(p, sel)).filter(r => r.href);
    R.check(`${path}: has subtopic rows`, rows.length > 0, String(rows.length));
    const base = new URL(p.url());
    const bad = [];
    for (const r of rows) {
      const url = new URL(r.href, base);
      const decoded = decodeURIComponent(url.pathname).replace(/^\/[^/]+/, '');
      const isOthers = decoded === `/v4/${path}/-`;
      const want = isOthers ? decoded : `/v4/${path}/${r.title}`;
      if (!isOthers && decoded !== want) { bad.push(`"${r.title}" href=${decoded}`); continue; }
      if (SPECIAL.test(r.title)) special++;
      if (/[()!'*]/.test(url.pathname)) { bad.push(`"${r.title}" raw ${url.pathname}`); continue; }
      const got = await landsOn(browser, url.href, want, sel);
      if (!got.ok) bad.push(`"${r.title}" landed on ${got.at} (subject rows ${got.subjectRows}, h1 ${got.h1})`);
    }
    R.check(`${path}: every row href (${rows.length}) names its subtopic and opens it in a new page`, !bad.length, short(bad.join(' | '), 600));
  }
  R.check('the subjects checked hold subtopic names with ( ) or \' (the bug\'s cases)', special >= 4, String(special));
  await p.browserContext().close().catch(() => {});
}

const browser = await launch();
let failed = 0;
try {
  await run(browser);
  failed = R.done('v4 src paths');
} catch (e) {
  console.error('V4 SRC PATHS CRASHED', e);
  failed = 1;
} finally {
  await shutdown(browser);
}
process.exit(failed ? 1 : 0);
