import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { siteDir } from './server.mjs';
import { launch, newPage, noNativeDialogs, reporter, short, shutdown, wait } from './harness.mjs';
import { DESKTOP, openV4 } from './v4-kit.mjs';

/* KaTeX fonts in the built site: every url() in the exported CSS resolves to a file in the site (scripts/build_next.py
   fix_katex_fonts points the KaTeX @font-face rules at the exported woff2 files), and the pages with maths (the Math
   reading pages, a Digital Logic Design subtopic with its K-map explanations open, two written Computer Networks pages)
   make no request that fails (no status 400 or more, no _expo/static/css/fonts/... 404s), render KaTeX, and the KaTeX
   fonts load (document.fonts.check, no KaTeX face in error). Each KaTeX font file is fetched at most once.
   Run: SITE_DIR=<build> PORT=8883 node tests/v4-src-katex.mjs */

const R = reporter();
const SITE = siteDir();
const enc = s => s.split('/').map(encodeURIComponent).join('/');
const PAGES = [
  { path: 'v4/mcq/read/math', katex: false },
  { path: enc('v4/mcq/read/math/Probability & Statistics'), katex: true },
  { path: enc('v4/mcq/read/dld/Boolean Algebra & Simplification'), katex: true, openExpl: true },
  { path: enc('v4/written/read/computer-networks/Data Rate & Channel Capacity (Nyquist, Shannon)'), katex: true },
  { path: enc('v4/written/read/computer-networks/Networking Devices'), katex: false },
];

function builtCss() {
  const dir = join(SITE, '_expo', 'static', 'css');
  const sheets = readdirSync(dir).filter(f => f.endsWith('.css'));
  R.check('css: the KaTeX stylesheet is in the build', sheets.some(f => f.startsWith('katex')), sheets.join(' '));
  const missing = [];
  let fontUrls = 0;
  for (const f of sheets) {
    const text = readFileSync(join(dir, f), 'utf8');
    for (const m of text.matchAll(/url\(\s*["']?([^"')]+)["']?\s*\)/g)) {
      const u = m[1];
      if (u.startsWith('data:')) continue;
      if (/KaTeX_/.test(u)) fontUrls++;
      const target = u.startsWith('/') ? null : resolve(dir, u.split(/[?#]/)[0]);
      if (!target || !target.startsWith(SITE) || !existsSync(target)) missing.push(`${f}: ${u}`);
    }
  }
  R.check('css: every url() in the built CSS is a file in the site', !missing.length, short(missing.join(' | '), 400));
  R.check('css: the KaTeX @font-face rules point at the font files (20 fonts)', fontUrls >= 20, String(fontUrls));
  R.check('css: no KaTeX url() asks for _expo/static/css/fonts/ without the file being there',
    !missing.some(u => /fonts\/KaTeX_/.test(u)));
  const katexCss = sheets.find(f => f.startsWith('katex'));
  if (katexCss) {
    const urls = [...readFileSync(join(dir, katexCss), 'utf8').matchAll(/url\(\s*["']?([^"')]+)["']?\s*\)/g)].map(m => m[1]);
    R.check('css: KaTeX fonts are woff2 only (the woff/ttf the export never writes are not listed)',
      urls.length > 0 && urls.every(u => u.endsWith('.woff2')), short(urls.filter(u => !u.endsWith('.woff2')).join(' '), 200));
    R.check('css: the KaTeX font urls are relative to the stylesheet, so the base path does not matter',
      urls.every(u => !u.startsWith('/') && !/^[a-z]+:/i.test(u)), short(urls.filter(u => u.startsWith('/') || /^[a-z]+:/i.test(u)).join(' '), 200));
    const where = urls.map(u => resolve(dir, u)).filter(p => p.startsWith(join(SITE, 'assets')));
    R.check('css: the KaTeX fonts are the exported assets the JS loads too (assets/.../katex/dist/fonts)',
      where.length === urls.length && urls.length > 0, `${where.length}/${urls.length} in assets/ (${dirname(where[0] || '')})`);
  }
}

async function openAllExplanations(p) {
  const heads = await p.$$('[data-testid="expl-details-head"]');
  for (const h of heads) {
    await h.evaluate(e => { e.scrollIntoView({ block: 'center' }); e.click(); });
    await wait(40);
  }
  await p.waitForNetworkIdle({ idleTime: 500, timeout: 15000 }).catch(() => {});
  await wait(500);
  return heads.length;
}

async function onePage(browser, { path, katex, openExpl }) {
  const p = await newPage(browser, DESKTOP);
  const bad = [];
  const fontReqs = [];
  p.on('response', r => {
    const req = r.request();
    if (/KaTeX_/.test(r.url())) fontReqs.push({ line: `${r.status()} ${r.url()}`, url: r.url(), status: r.status(), net: !r.fromCache() });
    if (r.status() < 400) return;
    if (req.isNavigationRequest() && req.resourceType() === 'document') return;
    bad.push(`${r.status()} ${r.url()}`);
  });
  p.on('requestfailed', r => {
    const why = r.failure() && r.failure().errorText;
    if (why !== 'net::ERR_ABORTED' && /KaTeX_|\/fonts\//.test(r.url())) bad.push(`${why} ${r.url()}`);
  });
  await openV4(p, path);
  let opened = 0;
  if (openExpl) opened = await openAllExplanations(p);
  await p.evaluate(() => document.fonts.ready.then(() => undefined));
  await wait(400);
  const faces = () => p.evaluate(() => {
    const all = [...document.fonts].filter(f => /KaTeX/.test(f.family));
    const name = f => `${f.family.replace(/"/g, '')} ${f.style} ${f.weight}`;
    const el = document.querySelector('.katex');
    return {
      katex: document.querySelectorAll('.katex').length,
      family: el ? getComputedStyle(el).fontFamily : '',
      count: all.length,
      loaded: all.filter(f => f.status === 'loaded').map(name),
      errors: all.filter(f => f.status === 'error').map(name),
    };
  });
  const info = await faces();
  const rendered = fontReqs.length;
  const label = decodeURIComponent(path);
  R.check(`${label}: as rendered, no response with status 400 or more, no failed font request`, !bad.length, short(bad.join(' | '), 400));
  R.check(`${label}: as rendered, no KaTeX font face failed to load`, !info.errors.length, info.errors.join(', '));
  let forced = null;
  if (katex) {
    if (openExpl) R.check(`${label}: the explanations opened`, opened > 0, String(opened));
    R.check(`${label}: KaTeX renders`, info.katex > 0, String(info.katex));
    R.check(`${label}: a .katex element uses the KaTeX_Main font family`, /KaTeX_Main/.test(info.family), info.family);
    R.check(`${label}: KaTeX_Main loaded from the built site as the page rendered`, info.loaded.some(f => f.startsWith('KaTeX_Main ')),
      short(info.loaded.join(', '), 300));
    /* every KaTeX @font-face rule (katex.min.css and src/components/katexFonts.ts) must be able to load: load them all */
    await p.evaluate(() => Promise.all([...document.fonts].filter(f => /KaTeX/.test(f.family)).map(f => f.load().catch(() => null))));
    await p.waitForNetworkIdle({ idleTime: 300, timeout: 15000 }).catch(() => {});
    forced = await faces();
    const checks = await p.evaluate(() => ['16px KaTeX_Main', 'bold 16px KaTeX_Main', 'italic 16px KaTeX_Math', '16px KaTeX_AMS',
      '16px KaTeX_Size1', '16px KaTeX_Size4'].filter(f => !document.fonts.check(f)));
    R.check(`${label}: every KaTeX @font-face loads (${forced.count} faces)`, !forced.errors.length && forced.loaded.length === forced.count,
      short(`errors: ${forced.errors.join(', ')}; loaded ${forced.loaded.length}/${forced.count}`, 400));
    R.check(`${label}: document.fonts.check is true for KaTeX_Main, KaTeX_Math italic, KaTeX_AMS and the Size fonts`, !checks.length, checks.join(', '));
  }
  R.check(`${label}: no response with status 400 or more, no failed font request`, !bad.length, short(bad.join(' | '), 400));
  R.check(`${label}: no request for _expo/static/css/fonts/`, !fontReqs.some(f => f.url.includes('/_expo/static/css/fonts/')),
    short(fontReqs.filter(f => f.url.includes('/_expo/static/css/fonts/')).map(f => f.line).join(' | '), 300));
  const net = fontReqs.slice(0, rendered).filter(f => f.net).map(f => f.url);
  const twice = net.filter((u, i) => net.indexOf(u) !== i);
  R.check(`${label}: as rendered, each KaTeX font file comes over the network at most once`, !twice.length, short(twice.join(' '), 300));
  if (katex) R.check(`${label}: every KaTeX font request succeeded`, fontReqs.length > 0 && fontReqs.every(f => f.status < 400),
    short(fontReqs.filter(f => f.status >= 400).map(f => f.line).join(' | '), 300));
  R.check(`${label}: no page error, no native dialog`, !p.errors.length && noNativeDialogs(p), short(p.errors.join(' | '), 300));
  R.info(`${label}: ${info.katex} KaTeX elements, ${net.length} font downloads, ${info.loaded.length} faces loaded as rendered`
    + (forced ? `, ${forced.loaded.length}/${forced.count} after loading every face` : ''));
  await p.close();
}

builtCss();
const browser = await launch();
try {
  for (const pg of PAGES) {
    try { await onePage(browser, pg); } catch (e) { R.check(`${pg.path}: ran to the end`, false, short(e && e.stack || e, 400)); }
  }
} finally {
  await shutdown(browser);
}
process.exit(R.done('v4-src-katex') ? 1 : 0);
