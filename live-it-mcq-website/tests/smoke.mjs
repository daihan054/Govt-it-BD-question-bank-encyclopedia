import {
  APP_URL, BASE, HAS_LEGACY, NOT_FOUND_TEXT, ROUTES, clearIssues, decodedPath, flag, launch, newPage, openNew, openOld, reporter,
  selectRoutes, settle, short, shutdown, wait, waitForScreen,
} from './harness.mjs';

const core = !flag('routes');
const routes = !flag('core');
const R = reporter();
const issues = page => [...page.errors.map(e => 'error: ' + e), ...page.failed.map(f => 'request: ' + f)];

async function legacyChecks(browser) {
  let p = await newPage(browser, { seed: ['snapshot'] });
  await openOld(p, '');
  R.check('old app: home loads', await p.evaluate(() =>
    typeof BANK !== 'undefined' && BANK.length > 7000 && !!document.querySelector('header.top')));
  R.check('old app: no page errors or failed requests on home', !issues(p).length, short(issues(p).join(' | '), 400));
  await p.close();

  const bad = [];
  for (const r of ROUTES) {
    p = await newPage(browser, { seed: r.seed });
    const text = await openOld(p, r.path);
    const problems = issues(p);
    if (!text || problems.length) bad.push(`${r.name}: ${text ? short(problems.join(' | '), 200) : 'empty screen'}`);
    await p.close();
  }
  R.check(`old app: all ${ROUTES.length} routes render without errors`, !bad.length, bad.join(' ; '));
}

/* a link from the time the site lived under /next/ ends on the same path without next/ */
async function oldNextLink(p, from, to) {
  await p.goto(BASE + from, { waitUntil: 'domcontentloaded', timeout: 30000 });
  await p.waitForFunction(() => !location.pathname.includes('/next'), { timeout: 15000 }).catch(() => {});
  await p.waitForSelector('[data-testid="top"]', { timeout: 20000 }).catch(() => {});
  await settle(p);
  await waitForScreen(p);
  R.check(`an old ${from} link ends on ${to}`, decodedPath(p.url()) === decodedPath(APP_URL + to) && !!(await p.$('[data-testid="top"]')), p.url());
}

async function coreChecks(browser) {
  if (HAS_LEGACY) await legacyChecks(browser);
  else R.info('old app checks skipped (set LEGACY_DIR to a scripts/build_site.py build to run them)');

  const p = await newPage(browser, { seed: ['snapshot'] });
  const home = await openNew(p, '');
  const top = await p.$('[data-testid="top"]');
  R.check('site: the root shows the top bar', !!top);
  R.check('site: home screen is not empty', home.replace(/\s/g, '').length > 0 && !home.includes(NOT_FOUND_TEXT), short(home, 80));
  R.check('site: Bengali font loaded', await p.evaluate(() =>
    [...document.fonts].some(f => /NotoSansBengali/.test(f.family) && f.status === 'loaded')));
  R.check('site: no page errors or failed requests on home', !issues(p).length, short(issues(p).join(' | '), 400));

  clearIssues(p);
  await openNew(p, 'topic/c-programming');
  await p.reload({ waitUntil: 'domcontentloaded' });
  await p.waitForSelector('[data-testid="top"]', { timeout: 20000 }).catch(() => {});
  await settle(p);
  await waitForScreen(p);
  R.check('site: a deep link survives a reload', decodedPath(p.url()) === decodedPath(APP_URL + '/topic/c-programming')
    && !!(await p.$('[data-testid="top"]')), p.url());
  R.check('site: no page errors on the deep link', !p.errors.length, short(p.errors.join(' | '), 300));

  await openNew(p, '#/topic/database');
  await wait(300);
  R.check('site: an old #/ link becomes a real path', decodedPath(p.url()) === decodedPath(APP_URL + '/topic/database'), p.url());

  await openNew(p, 'no-such-route-xyz');
  R.check('site: a missing path stays in the app', decodedPath(p.url()) === decodedPath(APP_URL + '/no-such-route-xyz')
    && !!(await p.$('[data-testid="top"]')), p.url());

  await oldNextLink(p, '/next/topic/c-programming', '/topic/c-programming');
  await oldNextLink(p, '/next/', '/');
  await oldNextLink(p, '/next', '/');
  await oldNextLink(p, '/next/#/topic/oop', '/topic/oop');
  await p.close();
}

async function routeChecks(browser) {
  const list = selectRoutes();
  const failing = {};
  for (const r of list) {
    const label = `[${r.group}] ${r.name} /${r.path}`;
    const want = decodedPath(APP_URL + '/' + (r.final ?? r.path));
    const visits = [];
    if (r.direct !== false) visits.push(['direct', r.path]);
    visits.push(['old link', '#/' + r.path]);
    let heading = null;
    if (HAS_LEGACY && r.parity !== false) {
      const o = await newPage(browser, { seed: r.seed });
      await openOld(o, r.path);
      heading = await o.evaluate(() => { const h = document.querySelector('#app h1'); return h ? h.innerText.trim() : null; });
      await o.close();
    }
    for (const [how, path] of visits) {
      const p = await newPage(browser, { seed: r.seed });
      const text = await openNew(p, path);
      const why = [];
      if (text.includes(NOT_FOUND_TEXT)) why.push('not ported (not-found screen)');
      else if (!text.replace(/\s/g, '').length) why.push('empty screen');
      if (decodedPath(p.url()) !== want) why.push('ended on ' + decodedPath(p.url()));
      why.push(...issues(p));
      if (R.check(`${label} (${how})`, !why.length, short(why.join(' | '), 300))) {
        const flat = s => s.replace(/\s+/g, ' ');
        if (heading && !flat(text).includes(flat(heading))) R.warn(`${label}: old heading not found on the new screen`, heading);
      } else (failing[r.group] ||= new Set()).add(r.name);
      await p.close();
    }
  }
  const groups = Object.keys(failing).sort();
  if (groups.length) {
    console.log('\nFailing routes by group:');
    for (const g of groups) console.log(`  ${g}: ${[...failing[g]].join(', ')}`);
  }
}

const browser = await launch();
let failed = 0;
try {
  if (core) await coreChecks(browser);
  if (routes) await routeChecks(browser);
  failed = R.done('smoke' + (core && !routes ? ' (core)' : !core ? ' (routes)' : ''));
} catch (e) {
  console.error('SMOKE CRASHED', e);
  failed = 1;
} finally {
  await shutdown(browser);
}
process.exit(failed ? 1 : 0);
