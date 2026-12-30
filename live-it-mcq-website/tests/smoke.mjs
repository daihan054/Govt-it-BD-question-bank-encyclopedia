import {
  clickId, APP_URL, BASE, COURSE_FAKE, HAS_LEGACY, LS_KEY, SNAPSHOT, NOT_FOUND_TEXT, ROUTES, clearIssues, decodedPath, flag, launch, liveDoc, liveMcq,
  liveRoute, newPage, openNew, openOld, reporter, selectRoutes, settle, short, shutdown, wait, waitForScreen,
} from './harness.mjs';

const core = !flag('routes');
const routes = !flag('core');
const R = reporter();
const issues = page => [...page.errors.map(e => 'error: ' + e), ...page.failed.map(f => 'request: ' + f)];

/* the bank pages these checks open, taken from the built data (harness liveMcq / liveDoc / liveRoute): the named one while
   it exists, else a live one of the same kind, so a content edit in the md folders cannot fail the deploy */
const CARE = liveMcq('c-programming');
const CARE_SUB = liveMcq('c-programming', 'Output Tracing');
const OLD_TOPIC = liveMcq('database');
const HAND_NOTE = liveDoc('hn', '4615d0605248', 'topic');
const swapped = new Set();
const live = r => {
  const l = liveRoute(r);
  if (l.swapped && !swapped.has(l.name)) { swapped.add(l.name); R.info(`route ${l.name}: ${l.swapped}`); }
  return l;
};

async function legacyChecks(browser) {
  let p = await newPage(browser, { seed: ['snapshot'] });
  await openOld(p, '');
  R.check('old app: home loads', await p.evaluate(() =>
    typeof BANK !== 'undefined' && BANK.length > 7000 && !!document.querySelector('header.top')));
  R.check('old app: no page errors or failed requests on home', !issues(p).length, short(issues(p).join(' | '), 400));
  await p.close();

  const bad = [];
  for (const r of ROUTES.map(live)) {
    p = await newPage(browser, { seed: r.seed });
    const text = await openOld(p, r.path);
    const problems = issues(p);
    if (!text || problems.length) bad.push(`${r.name}: ${text ? short(problems.join(' | '), 200) : 'empty screen'}`);
    await p.close();
  }
  R.check(`old app: all ${ROUTES.length} routes render without errors`, !bad.length, bad.join(' ; '));
}

/* the site no longer lives under /next/: such a link lands on its /v4 twin, the app's "no such page" screen */
async function oldNextLink(p, from) {
  const text = await openNew(p, from.replace(/^\//, ''));
  R.check(`an old ${from} link shows the "no such page" screen`, decodedPath(p.url()) === decodedPath(BASE + '/v4' + from)
    && text.includes(NOT_FOUND_TEXT) && !!(await p.$('[data-testid="v4-shell"]')), `${p.url()} | ${short(text, 60)}`);
}

const ymdIn = d => new Date(Date.now() + d * 864e5).toISOString().slice(0, 10);
/* the v4 side navigation (desktop pages are 1200 px wide): the links' labels */
const navLabels = p => p.$$eval('[data-testid="v4-sidenav"] [role="link"][data-testid^="v4-nav-"], [data-testid="top"] [role="link"][data-testid^="v4-nav-"]',
  a => [...new Set(a)].map(x => x.innerText.trim()));
const videoFrames = p => p.$$eval('iframe', f => f.map(x => x.src).filter(s => /drive\.google\.com|youtube\.com/.test(s)));
const courseLinks = p => p.$$eval('a[href]', a => a.map(x => x.getAttribute('href')).filter(h => /\/course(\/|$)/.test(h)));

/* the course is hidden without access (course lock): no tab, tile, routine video link, lesson title or player */
/* the frame guard (breakOutOfFrame in _layout.tsx): inside another site's frame neither v3 nor v4 renders anything */
async function frameChecks(browser) {
  for (const path of ['', 'v4', 'v4/mcq/care']) {
    const p = await newPage(browser, { seed: ['snapshot'] });
    await p.setContent(`<iframe src="${BASE}/${path}" width="900" height="700"></iframe>`);
    await wait(4000);
    const fr = p.frames().find(f => f !== p.mainFrame());
    const inner = fr && await fr.evaluate(() => ({ root: !!document.getElementById('root'), text: document.body.innerText.trim().length,
      ids: document.querySelectorAll('[data-testid]').length })).catch(() => null);
    const brokeOut = p.url().startsWith(BASE);
    R.check(`frame guard: /${path} renders nothing inside a frame`, brokeOut || (!!fr && fr.url().startsWith(BASE) && !!inner?.root && !inner.text && !inner.ids),
      JSON.stringify({ top: p.url(), inner }));
    await p.close();
  }
}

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
  R.check('course lock: /course/3 shows the lock card on its /v4 page', !!(await p.$('[data-testid="course-lock"]'))
    && decodedPath(p.url()) === decodedPath(APP_URL + '/v4/course/3'), p.url());
  R.check('course lock: no player, sidebar or video frame', !(await p.$('[data-testid="player"]')) && !(await p.$('[data-testid="citem"]'))
    && !(await videoFrames(p)).length);
  R.check('course lock: no lesson title on the lock card', !/C Programming-1|Data Structure-1|Introduction/.test(lockText), short(lockText, 120));
  R.check('course lock: no page errors', !issues(p).length, short(issues(p).join(' | '), 300));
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

  ({ p } = await open('admin', ''));
  const labels = await navLabels(p);
  R.check('course: the admin gets the Admin link', labels.filter(l => l === 'Admin').length === 1 && labels.includes('Course'), labels.join(','));
  R.check('course: no page errors for the admin', !issues(p).length, short(issues(p).join(' | '), 300));
  await p.close();
}

/* v4 is the main site (the cut-over): '/' and every old path open their /v4 page, removed features go to the v4 home,
   the path line shows above each page and every step is a link */
async function v4Checks(browser) {
  const p = await newPage(browser, { seed: ['snapshot'] });
  const text = await openNew(p, '');
  const links = await navLabels(p);
  R.check('main site: / opens the v4 home', atPath(p, 'v4') && !!(await p.$('[data-testid="v4-home"]')) && !(await p.$('[data-testid="classic"]')), p.url());
  R.check('main site: the side navigation has the v4 sections', ['Home', 'MCQ', 'Written', 'Library', 'Search', 'Exam History', 'Profile'].every(l => links.includes(l)),
    links.join(','));
  R.check('main site: home has the MCQ and written sections', !!(await p.$('[data-testid="v4-home-mcq-care"]')) && !!(await p.$('[data-testid="v4-home-w-care"]')),
    short(text, 100));
  for (const [from, to] of [['v3', 'v4'], ['routine', 'v4'], ['v3/mcq', 'v4/mcq'], ['subjects', 'v4/mcq/care'], ['study', 'v4/library']]) {
    await openNew(p, from);
    await wait(400);
    R.check(`main site: /${from} goes to /${to}`, atPath(p, to), p.url());
  }
  await openNew(p, 'profile');
  await wait(400);
  R.check('main site: /profile opens the v4 profile, without the removed tiles', atPath(p, 'v4/profile')
    && !!(await p.$('[data-testid="profile-stats"]')) && !(await p.$('a[href$="/compass"]')), p.url());
  R.check('main site: the Google sign-in button is there', !!(await p.$('[data-testid="login"]')));
  await openNew(p, 'v4/mcq');
  R.check('main site: the MCQ hub lists its five sections like the Written hub', (await p.$$('[data-testid="v4-mcq-hub"] [data-testid^="hub-"][role="link"]')).length === 5
    && !(await p.$('[data-testid="v4-mcq-modes"]')));
  await openNew(p, `v4/mcq/care/${CARE_SUB.topic}/${encodeURIComponent(CARE_SUB.sub)}`);
  const crumbs = await crumbLabels(p);
  R.check('main site: the path shows above the page', JSON.stringify(crumbs) === JSON.stringify(['Home', 'MCQ Subject Care', CARE_SUB.name, CARE_SUB.sub]), crumbs.join(' › '));
  const line = await p.evaluate(() => {
    const steps = [...document.querySelectorAll('[data-testid="crumb"]')].map(x => x.getBoundingClientRect());
    const seps = [...document.querySelectorAll('[data-testid="crumb-sep"] svg')].map(x => x.getBoundingClientRect());
    const mid = r => r.top + r.height / 2;
    return { steps: steps.length, seps: seps.length, size: seps.length ? Math.min(...seps.map(r => r.width)) : 0,
      centred: seps.every((r, i) => Math.abs(mid(r) - mid(steps[i])) <= 2) };
  });
  R.check('main site: the path arrows are 18 px chevrons centred on the steps', line.seps === line.steps - 1 && line.size >= 18 && line.centred, JSON.stringify(line));
  R.check('main site: every step of the path is a link', await p.$$eval('[data-testid="crumb"]', l => l.length > 0 && l.every(x => x.tagName === 'A' && !!x.getAttribute('href'))));
  await clickId(p, 'crumb');
  await wait(800);
  R.check('main site: clicking Home in the path goes home', atPath(p, 'v4') && !!(await p.$('[data-testid="v4-home"]')), p.url());
  await openNew(p, 'v4/mcq/jobs');
  await p.waitForSelector('[data-testid="job-row"]', { timeout: 20000 }).catch(() => {});
  const firstRow = () => p.$eval('[data-testid="job-row"]', x => x.innerText.split('\n')[0]).catch(() => '');
  const newest = await firstRow();
  await clickId(p, 'sort-old');
  await wait(800);
  const oldest = await firstRow();
  /* the year of an exam name: a four-digit year, or the two-digit year of a dd-mm-yy date (CAAB ... 04-12-26) */
  const yr = t => {
    const short = t.match(/\b\d{1,2}[-./]\d{1,2}[-./](\d{2})\b(?![-./]?\d)/);
    return Number((t.match(/(19|20)\d\d/g) || [short ? '20' + short[1] : '0']).pop());
  };
  R.check('main site: job solutions list newest first by default and oldest first on request', !!newest && !!oldest && newest !== oldest
    && yr(oldest) <= yr(newest) && p.url().includes('sort=old'), `${newest} | ${oldest}`);
  await openNew(p, 'results');
  R.check('main site: /results opens Exam History', atPath(p, 'v4/results') && (await navLabels(p)).includes('Exam History'), p.url());
  R.check('main site: no page errors or failed requests', !issues(p).length, short(issues(p).join(' | '), 400));
  await p.close();
  await studyChecks(browser);
}

const crumbLabels = p => p.$$eval('[data-testid="crumb"]', l => l.map(x => x.innerText.trim()));
const tileList = (p, id) => p.$$eval(`[data-testid="${id}"]`, l => l.map(x => ({
  href: (x.closest('a') || x).getAttribute('href'), title: (x.querySelector(`[data-testid="${x.dataset.testid}-title"]`) || x).innerText.trim(),
})));
const atPath = (p, path) => decodedPath(p.url()) === decodedPath(APP_URL + '/' + path);
const docText = p => p.$eval('[data-testid="doc"]', x => x.innerText.trim()).catch(() => '');

/* hand notes, suggestion packs and viva write-ups: the Library section on home and /study (counts from index.json), the
   three lists and one document of each, with the path line; a hand note is a chapter whose subtopics are rows, each
   opening its own page; a link to another document opens it in the app */
async function studyChecks(browser) {
  const p = await newPage(browser, { seed: ['snapshot'] });
  await openNew(p, '');
  const notes = await p.$$eval('[data-testid="v4-home-library"] [role="link"]', l => l.map(x => x.innerText.trim()));
  R.check('study: home has the Library rows with counts', notes.length === 3 && notes.every(t => /\d+ /.test(t)), JSON.stringify(notes));
  await openNew(p, 'study');
  R.check('study: /study opens the Library with the three kinds', atPath(p, 'v4/library') && (await p.$$('[data-testid^="study-"][role="link"]')).length === 3
    && JSON.stringify(await crumbLabels(p)) === JSON.stringify(['Home', 'Study material']), p.url());

  const kinds = [['handnotes', 'hn-doc', 'Hand Notes'], ['suggestions', 'sg-doc', 'Suggestions'], ['viva', 'vv-doc', 'Viva experience']];
  for (const [path, tile, label] of kinds) {
    await openNew(p, path);
    const list = await tileList(p, tile);
    R.check(`study: /${path} lists its documents`, atPath(p, 'v4/' + path) && list.length > 0
      && JSON.stringify(await crumbLabels(p)) === JSON.stringify(['Home', label]), `${p.url()} | ${list.length}`);
    if (!list.length) continue;
    const doc = list[0].href.replace(/^.*?\/(hn|sg|vv)\//, '$1/');
    await openNew(p, doc);
    await p.waitForSelector(path === 'handnotes' ? '[data-testid="hn-part"]' : '[data-testid="doc"]', { timeout: 20000 }).catch(() => {});
    const crumbs = await crumbLabels(p);
    const body = path === 'handnotes' ? (await p.$$('[data-testid="hn-part"]')).length : (await docText(p)).length;
    R.check(`study: ${label} document /${doc} opens, has content and its title in the path`, atPath(p, 'v4/' + doc)
      && body > (path === 'handnotes' ? 1 : 50) && JSON.stringify(crumbs) === JSON.stringify(['Home', label, list[0].title.split('\n')[0].trim()]), `${p.url()} | ${crumbs.join(' › ')}`);
  }

  await openNew(p, `hn/topic/${HAND_NOTE}`);
  await p.waitForSelector('[data-testid="hn-part"]', { timeout: 20000 }).catch(() => {});
  const parts = await tileList(p, 'hn-part');
  R.check('study: a hand note lists its subtopics as rows, topics asked in exams first', parts.length > 5 && !!(await p.$('[data-testid="hn-asked"]')), String(parts.length));
  if (parts.length) {
    await p.$eval('[data-testid="hn-part"]', a => a.click());
    await p.waitForSelector('[data-testid="doc"]', { timeout: 20000 }).catch(() => {});
    await wait(400);
    const crumbs = await crumbLabels(p);
    R.check('study: a subtopic row opens that subtopic on its own page', decodedPath(p.url()).endsWith(`/v4/hn/topic/${HAND_NOTE}/1`)
      && (await docText(p)).length > 50 && crumbs.length === 4 && crumbs[3] === (await p.$eval('[data-testid="v4-h1"]', h => h.innerText.trim())),
      `${p.url()} | ${crumbs.join(' › ')}`);
    R.check('study: the subtopic page links to the next subtopic', !!(await p.$('[data-testid="hn-next"]')));
  }

  await openNew(p, 'viva');
  R.check('study: the viva list comes first, its README table is folded', !(await p.$('[data-testid="intro"] table'))
    && (await p.$$('[data-testid="vv-doc"]')).length > 0);
  if (await p.$('[data-testid="intro-toggle-summary"]')) {
    await clickId(p, 'intro-toggle-summary');
    await p.waitForSelector('[data-testid="intro"] a[href*="/vv/"]', { timeout: 10000 }).catch(() => {});
  }
  const link = await p.$('[data-testid="intro"] a[href*="/vv/"]');
  if (link) {
    const pages = (await browser.pages()).length;
    await link.click();
    await wait(1500);
    R.check('study: a link to another document opens it in the app, in the same tab', /\/v4\/vv\/[0-9a-f]{12}$/.test(decodedPath(p.url()))
      && (await browser.pages()).length === pages && (await crumbLabels(p)).length === 3, p.url());
  } else R.info('study: the viva intro has no link to a write-up');
  R.check('study: no page errors or failed requests', !issues(p).length, short(issues(p).join(' | '), 400));
  await p.close();
}

async function coreChecks(browser) {
  if (HAS_LEGACY) await legacyChecks(browser);
  else R.info('old app checks skipped (set LEGACY_DIR to a scripts/build_site.py build to run them)');

  const p = await newPage(browser, { seed: ['snapshot'] });
  const home = await openNew(p, '');
  R.check('site: the root opens the v4 home in its shell', atPath(p, 'v4') && !!(await p.$('[data-testid="v4-shell"]')), p.url());
  R.check('site: home screen is not empty', home.replace(/\s/g, '').length > 0 && !home.includes(NOT_FOUND_TEXT), short(home, 80));
  R.check('site: Bengali font loaded', await p.evaluate(() =>
    [...document.fonts].some(f => /NotoSansBengali/.test(f.family) && f.status === 'loaded')));
  R.check('site: no page errors or failed requests on home', !issues(p).length, short(issues(p).join(' | '), 400));

  clearIssues(p);
  await openNew(p, 'v4/mcq/care/' + CARE.topic);
  await p.reload({ waitUntil: 'domcontentloaded' });
  await p.waitForSelector('[data-testid="v4-shell"]', { timeout: 20000 }).catch(() => {});
  await settle(p);
  await waitForScreen(p);
  R.check('site: a deep link survives a reload', decodedPath(p.url()) === decodedPath(APP_URL + '/v4/mcq/care/' + CARE.topic)
    && !!(await p.$('[data-testid="v4-shell"]')), p.url());
  R.check('site: no page errors on the deep link', !p.errors.length, short(p.errors.join(' | '), 300));

  await openNew(p, '#/topic/' + OLD_TOPIC.topic);
  await wait(300);
  R.check('site: an old #/ link becomes a real path (its v4 page)', decodedPath(p.url()) === decodedPath(APP_URL + '/v4/mcq/care/' + OLD_TOPIC.topic), p.url());

  const missing = await openNew(p, 'no-such-route-xyz');
  R.check('site: a missing path stays in the app and says so', decodedPath(p.url()) === decodedPath(APP_URL + '/v4/no-such-route-xyz')
    && missing.includes(NOT_FOUND_TEXT) && !!(await p.$('[data-testid="v4-shell"]')), p.url());

  await oldNextLink(p, '/next/topic/c-programming');
  await oldNextLink(p, '/next');
  await p.close();

  await frameChecks(browser);
  await courseChecks(browser);
  await v4Checks(browser);
}

async function routeChecks(browser) {
  const list = selectRoutes().map(live);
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
