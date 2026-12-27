import { mkdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import {
  APP, APP_URL, HAS_LEGACY, NOT_FOUND_TEXT, NO_MOTION_CSS, launch, newPage, openNew, openOld, option, selectRoutes, shutdown, wait,
} from './harness.mjs';

const OUT = resolve(option('out') || process.env.PARITY_OUT || join(APP, 'tests', 'out', 'parity'));
const WIDTHS = (option('widths') || '390,1200').split(',').map(Number);
const THEMES = (option('themes') || 'light,dark').split(',');
const HEIGHT = { 390: 844 };
const THRESHOLD = 32;

async function shoot(page, site, path) {
  const text = site === 'old' ? await openOld(page, path) : await openNew(page, path);
  await page.addStyleTag({ content: NO_MOTION_CSS }).catch(() => {});
  await wait(350);
  const png = await page.screenshot({ type: 'png', encoding: 'base64' });
  return { png, notPorted: site === 'new' && text.includes(NOT_FOUND_TEXT) };
}

async function diff(page, a, b) {
  return page.evaluate(async (a, b, threshold) => {
    const load = src => new Promise((ok, fail) => { const i = new Image(); i.onload = () => ok(i); i.onerror = fail; i.src = 'data:image/png;base64,' + src; });
    const [ia, ib] = await Promise.all([load(a), load(b)]);
    const w = Math.max(ia.width, ib.width), h = Math.max(ia.height, ib.height);
    const pixels = img => {
      const c = new OffscreenCanvas(w, h), x = c.getContext('2d');
      x.drawImage(img, 0, 0);
      return x.getImageData(0, 0, w, h).data;
    };
    const pa = pixels(ia), pb = pixels(ib);
    const out = new ImageData(w, h);
    let changed = 0;
    for (let i = 0; i < pa.length; i += 4) {
      const d = Math.max(Math.abs(pa[i] - pb[i]), Math.abs(pa[i + 1] - pb[i + 1]), Math.abs(pa[i + 2] - pb[i + 2]), Math.abs(pa[i + 3] - pb[i + 3]));
      if (d > threshold) {
        changed++;
        out.data[i] = 230; out.data[i + 1] = 30; out.data[i + 2] = 60; out.data[i + 3] = 255;
      } else {
        const g = 255 - Math.round((255 - (pa[i] + pa[i + 1] + pa[i + 2]) / 3) * 0.25);
        out.data[i] = out.data[i + 1] = out.data[i + 2] = g; out.data[i + 3] = 255;
      }
    }
    const c = new OffscreenCanvas(w, h);
    c.getContext('2d').putImageData(out, 0, 0);
    const blob = await c.convertToBlob({ type: 'image/png' });
    const bytes = new Uint8Array(await blob.arrayBuffer());
    let bin = '';
    for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
    return { pct: (changed / (w * h)) * 100, png: btoa(bin), w, h };
  }, a, b, THRESHOLD);
}

function html(rows) {
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const body = rows.map(r => `<tr><td>${esc(r.group)}</td><td>${esc(r.route)}<br><small>/${esc(r.path)}</small></td><td>${r.width}</td><td>${r.theme}</td>
<td class="${r.notPorted ? 'np' : r.pct > 20 ? 'hi' : ''}">${r.pct.toFixed(2)}%${r.notPorted ? '<br>not ported' : ''}</td>
${['old', 'new', 'diff'].map(k => `<td><a href="${esc(r[k])}"><img src="${esc(r[k])}" loading="lazy"></a></td>`).join('')}</tr>`).join('\n');
  return `<!doctype html><html><head><meta charset="utf-8"><title>Visual parity: old vs new</title><style>
body{font:14px system-ui,sans-serif;margin:16px}table{border-collapse:collapse}td,th{border:1px solid #ccc;padding:4px;vertical-align:top}
img{width:220px}.hi{background:#fde2e2}.np{background:#eee;color:#777}</style></head><body>
<h1>Visual parity: old app (#/route) vs site (/route)</h1><p>${new Date().toISOString()} · pixel threshold ${THRESHOLD} · red = different</p>
<table><tr><th>Group</th><th>Route</th><th>Width</th><th>Theme</th><th>Diff</th><th>Old</th><th>New</th><th>Diff</th></tr>
${body}</table></body></html>`;
}

if (!HAS_LEGACY) {
  console.error('parity needs the old app: build it with python3 scripts/build_site.py <dir> and set LEGACY_DIR=<dir>');
  process.exit(1);
}

const browser = await launch();
const rows = [];
let crashed = false;
try {
  mkdirSync(OUT, { recursive: true });
  const routes = selectRoutes().filter(r => r.parity !== false && r.direct !== false);
  const canvas = await browser.newPage();
  await canvas.goto('about:blank');
  for (const theme of THEMES) {
    for (const width of WIDTHS) {
      const pages = new Map();
      const pageFor = async (site, seed, course) => {
        const key = site + '|' + seed.join(',') + '|' + (course || '');
        if (!pages.has(key)) {
          pages.set(key, await newPage(browser, {
            seed: theme === 'dark' ? [...seed, 'dark'] : seed, width, height: HEIGHT[width] || 900, mobile: width < 600, course,
          }));
        }
        return pages.get(key);
      };
      for (const r of routes) {
        const old = await shoot(await pageFor('old', r.seed), 'old', r.path);
        const neu = await shoot(await pageFor('new', r.seed, r.course), 'new', r.path);
        const d = await diff(canvas, old.png, neu.png);
        const base = `${r.name}-${width}-${theme}`;
        writeFileSync(join(OUT, base + '-old.png'), Buffer.from(old.png, 'base64'));
        writeFileSync(join(OUT, base + '-new.png'), Buffer.from(neu.png, 'base64'));
        writeFileSync(join(OUT, base + '-diff.png'), Buffer.from(d.png, 'base64'));
        const row = { group: r.group, route: r.name, path: r.path, width, theme, pct: d.pct, notPorted: neu.notPorted,
          old: base + '-old.png', new: base + '-new.png', diff: base + '-diff.png' };
        rows.push(row);
        console.log(`${r.group}  ${r.name.padEnd(14)} ${String(width).padStart(4)} ${theme.padEnd(5)} ${d.pct.toFixed(2).padStart(6)}%${neu.notPorted ? '  (not ported)' : ''}`);
      }
      for (const p of pages.values()) await p.close();
    }
  }
} catch (e) {
  console.error('PARITY CRASHED', e);
  crashed = true;
} finally {
  writeFileSync(join(OUT, 'report.json'), JSON.stringify({ at: new Date().toISOString(), threshold: THRESHOLD, app: APP_URL, rows }, null, 1));
  writeFileSync(join(OUT, 'report.html'), html(rows));
  const ported = rows.filter(r => !r.notPorted);
  console.log(`\nparity: ${rows.length} pairs, ${ported.length} on ported routes` +
    (ported.length ? `, mean diff ${(ported.reduce((s, r) => s + r.pct, 0) / ported.length).toFixed(2)}%` : ''));
  console.log('report: ' + join(OUT, 'report.html'));
  await shutdown(browser);
}
process.exit(crashed ? 1 : 0);
