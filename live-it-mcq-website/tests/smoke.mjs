import {
  BASE, NEXT, NOT_FOUND_TEXT, ROUTES, clearIssues, decodedPath, flag, launch, newPage, openNew, openOld, reporter,
  selectRoutes, settle, short, shutdown, wait, waitForScreen,
} from './harness.mjs';

const core = !flag('routes');
const routes = !flag('core');
const R = reporter();
const issues = page => [...page.errors.map(e => 'error: ' + e), ...page.failed.map(f => 'request: ' + f)];

async function coreChecks(browser) {
  let p = await newPage(browser, { seed: ['snapshot'] });
  await openOld(p, '');
  R.check('old site: home loads at the root', await p.evaluate(() =>
    typeof BANK !== 'undefined' && BANK.length > 7000 && !!document.querySelector('header.top')));
  R.check('old site: no page errors or failed requests on home', !issues(p).length, short(issues(p).join(' | '), 400));
  await p.close();

  const bad = [];
  for (const r of ROUTES) {
    p = await newPage(browser, { seed: r.seed });
    const text = await openOld(p, r.path);
    const problems = issues(p);
    if (!text || problems.length) bad.push(`${r.name}: ${text ? short(problems.join(' | '), 200) : 'empty screen'}`);
    await p.close();
  }
  R.check(`old site: all ${ROUTES.length} routes render without errors`, !bad.length, bad.join(' ; '));

  p = await newPage(browser, { seed: ['snapshot'] });
  const home = await openNew(p, '');
  const top = await p.$('[data-testid="top"]');
  R.check('new site: /next/ shows the top bar', !!top);
  R.check('new site: /next/ home screen is not empty', home.replace(/\s/g, '').length > 0 && !home.includes(NOT_FOUND_TEXT), short(home, 80));
  R.check('new site: Bengali font loaded', await p.evaluate(() =>
    [...document.fonts].some(f => /NotoSansBengali/.test(f.family) && f.status === 'loaded')));
  R.check('new site: no page errors or failed requests on /next/', !issues(p).length, short(issues(p).join(' | '), 400));

  clearIssues(p);
  await openNew(p, 'topic/c-programming');
  await p.reload({ waitUntil: 'domcontentloaded' });
  await p.waitForSelector('[data-testid="top"]', { timeout: 20000 }).catch(() => {});
  await settle(p);
  await waitForScreen(p);
  R.check('new site: a /next/ deep link survives a reload', decodedPath(p.url()) === decodedPath(NEXT + '/topic/c-programming')
    && !!(await p.$('[data-testid="top"]')), p.url());
  R.check('new site: no page errors on the deep link', !p.errors.length, short(p.errors.join(' | '), 300));

  await openNew(p, '#/topic/database');
  await wait(300);
  R.check('new site: an old #/ link becomes a real path', decodedPath(p.url()) === decodedPath(NEXT + '/topic/database'), p.url());

  await openNew(p, 'no-such-route-xyz');
  R.check('new site: a missing path under /next/ stays in the new app', decodedPath(p.url()) === decodedPath(NEXT + '/no-such-route-xyz')
    && !!(await p.$('[data-testid="top"]')), p.url());

  await p.goto(BASE + '/no-such-page', { waitUntil: 'domcontentloaded' });
  await p.waitForFunction(b => location.href === b + '/', { timeout: 15000 }, BASE).catch(() => {});
  await settle(p);
  R.check('a missing path outside /next/ lands on the old home', p.url() === BASE + '/' && !!(await p.$('header.top')), p.url());
  await p.close();
}

async function routeChecks(browser) {
  const list = selectRoutes();
  const failing = {};
  for (const r of list) {
    const label = `[${r.group}] ${r.name} /${r.path}`;
    const want = decodedPath(NEXT + '/' + (r.final ?? r.path));
    const visits = [];
    if (r.direct !== false) visits.push(['direct', r.path]);
    visits.push(['old link', '#/' + r.path]);
    let heading = null;
    if (r.parity !== false) {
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
