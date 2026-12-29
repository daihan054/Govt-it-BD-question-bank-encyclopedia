import {
  APP_URL, BASE, COURSE_FAKE, HAS_LEGACY, LS_KEY, SNAPSHOT, NOT_FOUND_TEXT, ROUTES, clearIssues, decodedPath, flag, launch, newPage, openNew, openOld, reporter,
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

/* the site no longer lives under /next/: such a link shows the app's "no such page" screen */
async function oldNextLink(p, from) {
  const text = await openNew(p, from.replace(/^\//, ''));
  R.check(`an old ${from} link shows the "no such page" screen`, decodedPath(p.url()) === decodedPath(BASE + from)
    && text.includes(NOT_FOUND_TEXT) && !!(await p.$('[data-testid="top"]')), `${p.url()} | ${short(text, 60)}`);
}

const ymdIn = d => new Date(Date.now() + d * 864e5).toISOString().slice(0, 10);
const navLabels = p => p.$$eval('[data-testid="navlink"]', a => a.map(x => x.innerText.trim()));
const videoFrames = p => p.$$eval('iframe', f => f.map(x => x.src).filter(s => /drive\.google\.com|youtube\.com/.test(s)));
const courseLinks = p => p.$$eval('a[href]', a => a.map(x => x.getAttribute('href')).filter(h => /\/course(\/|$)/.test(h)));

/* the course is hidden without access (course lock): no tab, tile, routine video link, lesson title or player */
async function courseChecks(browser) {
  const withPlan = JSON.stringify({ ...JSON.parse(SNAPSHOT), settings: { ...JSON.parse(SNAPSHOT).settings, examDate: ymdIn(60), planStart: ymdIn(0) } });
  const open = async (course, path) => {
    const p = await newPage(browser, { course });
    await p.evaluateOnNewDocument((k, v) => { try { if (!sessionStorage.getItem('__plan')) { sessionStorage.setItem('__plan', '1'); localStorage.setItem(k, v); } } catch { /* blocked */ } }, LS_KEY, withPlan);
    const text = await openNew(p, path);
    return { p, text };
  };

  let { p, text } = await open(undefined, '');
  R.check('course lock: no Course tab without access', !(await navLabels(p)).includes('Course'), (await navLabels(p)).join(','));
  R.check('course lock: home has no course tile or class link', !text.includes('Video course') && !/Class \d/.test(text) && !(await courseLinks(p)).length, short(text, 120));
  await p.close();

  ({ p, text } = await open(undefined, 'course/3'));
  const lockText = text;
  R.check('course lock: /course/3 shows the lock card, stays on the path', !!(await p.$('[data-testid="course-lock"]'))
    && decodedPath(p.url()) === decodedPath(APP_URL + '/course/3'), p.url());
  R.check('course lock: no player, sidebar or video frame', !(await p.$('[data-testid="player"]')) && !(await p.$('[data-testid="citem"]'))
    && !(await videoFrames(p)).length);
  R.check('course lock: no lesson title on the lock card', !/C Programming-1|Data Structure-1|Introduction/.test(lockText), short(lockText, 120));
  R.check('course lock: no page errors', !issues(p).length, short(issues(p).join(' | '), 300));
  await p.close();

  ({ p, text } = await open(undefined, 'routine'));
  R.check('course lock: routine is there without video links or class titles', !!(await p.$('[data-testid="rrow-today"], [data-testid="rrow"]'))
    && !(await p.$('[data-testid="vid"]')) && !(await courseLinks(p)).length && !text.includes('Video course'), short(text, 120));
  await p.close();

  for (const state of ['none', 'requested']) {
    ({ p, text } = await open(state, 'course'));
    R.check(`course lock: '${state}' shows its card`, !!(await p.$(`[data-testid="course-lock-${state}"]`)) && !(await p.$('[data-testid="player"]')), short(text, 120));
    R.check(`course lock: '${state}' (signed in) still has the Course tab`, (await navLabels(p)).includes('Course'), (await navLabels(p)).join(','));
    await p.close();
  }

  ({ p, text } = await open('granted', 'course/3'));
  const frames = await videoFrames(p);
  R.check('course access: the Course tab is shown', (await navLabels(p)).includes('Course'));
  R.check('course access: /course/3 plays the class from the given id', !!(await p.$('[data-testid="player"]')) && !!(await p.$('[data-testid="citem-on"]'))
    && frames.some(s => s.includes('/file/d/' + COURSE_FAKE.granted.videos.DRIVE[3] + '/')), frames.join(','));
  const ytScripts = await p.$$eval('script[src]', l => l.map(x => x.src).filter(s => /youtube\.com/.test(s)));
  R.check('course access: Drive only, no YouTube frame or script', frames.length === 1 && frames.every(s => s.startsWith('https://drive.google.com/')) && !ytScripts.length,
    [...frames, ...ytScripts].join(','));
  R.check('course access: the mark-it-done note is shown', !!(await p.$('[data-testid="cdone-note"]')) && !!(await p.$('[data-testid="cdone"]')), short(text, 120));
  R.check('course access: no page errors', !issues(p).length, short(issues(p).join(' | '), 300));
  await p.close();

  ({ p, text } = await open('granted', 'routine'));
  R.check('course access: routine links its classes', !!(await p.$('[data-testid="vid"]')) && text.includes('Video course'), short(text, 120));
  await p.close();
}

const tid = id => `[data-testid="${id}"]`;
const click = async (p, id) => {
  const el = await p.waitForSelector(tid(id), { visible: true, timeout: 20000 });
  await el.evaluate(e => e.scrollIntoView({ block: 'center' }));
  await el.click().catch(() => el.evaluate(e => e.click()));
};
const here = p => decodedPath(p.url());

/* the new design under /v2: its shell, the written coverage loop (subtopic exam -> weak retake -> green ✓), sticky mode */
async function v2Checks(browser) {
  const p = await newPage(browser, { seed: ['snapshot'], width: 1280 });
  let text = await openNew(p, 'v2');
  R.check('v2: /v2 shows the new shell with the sidebar, not the classic top bar', !!(await p.$(tid('v2-side'))) && !(await p.$(tid('top'))), short(text, 80));
  R.check('v2: Today shows the plan', !!(await p.$(tid('v2t-plan'))) && text.includes("Today's plan"), short(text, 120));
  await click(p, 'v2-nav-written');
  await p.waitForSelector(tid('v2w-summary'), { timeout: 20000 }).catch(() => {});
  R.check('v2: the Written tab opens /v2/written with subject tiles', here(p) === decodedPath(APP_URL + '/v2/written') && !!(await p.$(tid('v2w-database'))), here(p));

  const sub = 'NoSQL, NewSQL & Modern Databases';
  await openNew(p, 'v2/written/database/' + encodeURIComponent(sub));
  const unread = (await p.$$(tid('v2ws-st-unread'))).length;
  R.check('v2: a subtopic page lists its questions as not read', unread === 2, String(unread));
  const label = await p.$eval(tid('v2ws-start'), e => e.innerText).catch(() => '');
  R.check('v2: the subtopic offers "Next exam: 2 unread"', label.includes('Next exam: 2 unread'), label);

  const exam = async (grades, from) => {
    await click(p, from);
    await p.waitForSelector(tid('wsubmit'), { timeout: 20000 });
    const focus = !(await p.$(tid('v2-side'))) && !(await p.$(tid('v2-tabs'))) && !!(await p.$(tid('v2-shell')));
    await click(p, 'wsubmit');
    await p.waitForSelector(tid('wg-0-ok'), { timeout: 20000 });
    for (const [i, g] of grades.entries()) await click(p, `wg-${i}-${g}`);
    await click(p, 'wdone');
    await p.waitForSelector(tid('wretrycard'), { timeout: 20000 }).catch(() => {});
    await settle(p);
    return { focus, card: await p.$eval(tid('wretrycard'), e => e.innerText).catch(() => '') };
  };
  let r = await exam(['ok', 'part'], 'v2ws-start');
  R.check('v2: a running written exam keeps the shell but hides the nav', r.focus);
  R.check('v2: after the exam the result offers the weak retake', /\/wresult\//.test(here(p)) && r.card.includes('Next exam: 1 weak'), short(r.card, 160));
  r = await exam(['ok'], 'wretry');
  R.check('v2: getting the last weak one right gives the green ✓ on the result', r.card.includes('✓') && r.card.includes('right'), short(r.card, 160));
  const retitled = await p.evaluate(() => document.body.innerText.includes('(remaining questions)'));
  R.check('v2: the retake is titled as the remaining questions', retitled);

  await openNew(p, 'v2/written/database/' + encodeURIComponent(sub));
  R.check('v2: the subtopic page shows the green ✓', !!(await p.$(tid('v2ws-done'))));
  await openNew(p, 'v2/written/database');
  const tick = await p.$$eval(tid('v2wt-sub'), ts => ts.filter(t => t.innerText.includes('NoSQL') && t.querySelector('[data-testid="tile-badge"]')).length);
  R.check('v2: the subtopic tile has the green ✓ badge', tick === 1, String(tick));

  await openNew(p, 'written');
  await wait(500);
  R.check('v2: in the new design, the classic written home opens /v2/written', here(p) === decodedPath(APP_URL + '/v2/written'), here(p));
  await click(p, 'v2-classic');
  await p.waitForSelector(tid('top'), { timeout: 20000 }).catch(() => {});
  R.check('v2: "Classic site" goes back to the classic home with its top bar',
    here(p) === decodedPath(APP_URL + '/') && !!(await p.$(tid('top'))) && !(await p.$(tid('v2-shell'))), here(p));
  R.check('v2: no page errors or failed requests', !issues(p).length, short(issues(p).join(' | '), 400));
  await p.close();

  const m = await newPage(browser, { seed: ['snapshot'], width: 390, height: 820, mobile: true });
  text = await openNew(m, 'v2/practice');
  R.check('v2: on a phone the nav is bottom tabs', !!(await m.$(tid('v2-tabs'))) && !(await m.$(tid('v2-side'))) && text.includes('Subject Care'), short(text, 80));
  await m.close();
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

  const missing = await openNew(p, 'no-such-route-xyz');
  R.check('site: a missing path stays in the app and says so', decodedPath(p.url()) === decodedPath(APP_URL + '/no-such-route-xyz')
    && missing.includes(NOT_FOUND_TEXT) && !!(await p.$('[data-testid="top"]')), p.url());

  await oldNextLink(p, '/next/topic/c-programming');
  await oldNextLink(p, '/next');
  await p.close();

  await courseChecks(browser);
  await v2Checks(browser);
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
      const o = await newPage(browser, { seed: r.seed, course: r.course });
      await openOld(o, r.path);
      heading = await o.evaluate(() => { const h = document.querySelector('#app h1'); return h ? h.innerText.trim() : null; });
      await o.close();
    }
    for (const [how, path] of visits) {
      const p = await newPage(browser, { seed: r.seed, course: r.course });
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
