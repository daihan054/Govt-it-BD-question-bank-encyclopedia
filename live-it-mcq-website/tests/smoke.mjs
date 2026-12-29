import {
  clickId, APP_URL, BASE, COURSE_FAKE, HAS_LEGACY, LS_KEY, SNAPSHOT, NOT_FOUND_TEXT, ROUTES, clearIssues, decodedPath, flag, launch, newPage, openNew, openOld, reporter,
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
  R.check('course lock: /course/3 shows the lock card, stays on the path', !!(await p.$('[data-testid="course-lock"]'))
    && decodedPath(p.url()) === decodedPath(APP_URL + '/course/3'), p.url());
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

}

/* the v3 site is the main site: home is the v3 home, the bar has only its links, removed features go home, and a
   running exam hides the bar and pins its timer to the top right */
async function v3Checks(browser) {
  const p = await newPage(browser, { seed: ['snapshot'] });
  const text = await openNew(p, '');
  const links = await navLabels(p);
  R.check('v3: home is the v3 home with only the v3 links', !(await p.$('[data-testid="classic"]'))
    && JSON.stringify(links) === JSON.stringify(['Home', 'MCQ', 'Written', 'Study', 'Search', 'Exam History', 'Profile']), links.join(','));
  R.check('v3: home has the MCQ and written sections', !!(await p.$('[data-testid="v3-mcq-care"]')) && !!(await p.$('[data-testid="v3-w-care"]')), short(text, 100));
  await openNew(p, 'v3');
  await wait(400);
  R.check('v3: /v3 goes to the home page', decodedPath(p.url()) === decodedPath(APP_URL + '/'), p.url());
  await openNew(p, 'routine');
  await wait(400);
  R.check('v3: a removed feature (/routine) goes home', decodedPath(p.url()) === decodedPath(APP_URL + '/'), p.url());
  await openNew(p, 'profile');
  await wait(400);
  R.check('v3: Profile stays, without the removed tiles', decodedPath(p.url()) === decodedPath(APP_URL + '/profile')
    && !!(await p.$('[data-testid="profile-stats"]')) && !(await p.$('a[href$="/compass"]')), p.url());
  R.check('v3: the Google sign-in button is in the bar', !!(await p.$('[data-testid="login"]')));
  await openNew(p, 'v3/mcq/care/c-programming/' + encodeURIComponent('Output Tracing'));
  const crumbs = await p.$$eval('[data-testid="crumb"]', l => l.map(x => x.innerText.trim()));
  R.check('v3: the path shows above the page', JSON.stringify(crumbs) === JSON.stringify(['Home', 'MCQ Subject Care', 'C Programming', 'Output Tracing']), crumbs.join(' › '));
  const blue = await p.evaluate(() => {
    const c = [...document.querySelectorAll('[data-testid="crumb"]')].map(x => getComputedStyle(x).color);
    const n = getComputedStyle(document.querySelector('[data-testid="navlink"]')).color;
    return c.length > 0 && c.every(x => x === n);
  });
  R.check('v3: every step of the path is a blue link', blue && (await p.$$eval('[data-testid="crumb"]', l => l.every(x => x.tagName === 'A' && !!x.getAttribute('href')))));
  await clickId(p, 'crumb');
  await wait(800);
  R.check('v3: clicking Home in the path goes home', decodedPath(p.url()) === decodedPath(APP_URL + '/') && !(await p.$('[data-testid="crumbs"]')), p.url());
  await openNew(p, 'v3/mcq/jobs');
  await p.waitForSelector('[data-testid="job-row"]', { timeout: 20000 }).catch(() => {});
  const firstRow = () => p.$eval('[data-testid="job-row"]', x => x.innerText.split('\n')[0]).catch(() => '');
  const newest = await firstRow();
  await clickId(p, 'sort-old');
  await wait(800);
  const oldest = await firstRow();
  const yr = t => Number((t.match(/(19|20)\d\d/g) || ['0']).pop());
  R.check('v3: job solutions list newest first by default and oldest first on request', !!newest && !!oldest && newest !== oldest
    && yr(oldest) <= yr(newest) && p.url().includes('sort=old'), `${newest} | ${oldest}`);
  await openNew(p, 'results');
  R.check('v3: Exam History stays', decodedPath(p.url()) === decodedPath(APP_URL + '/results') && (await navLabels(p)).includes('Exam History'), p.url());
  R.check('v3: no page errors or failed requests', !issues(p).length, short(issues(p).join(' | '), 400));
  await p.close();
  await v3CourseChecks(browser);
  await studyChecks(browser);
}

const crumbLabels = p => p.$$eval('[data-testid="crumb"]', l => l.map(x => x.innerText.trim()));
const tileList = (p, id) => p.$$eval(`[data-testid="${id}"]`, l => l.map(x => ({
  href: (x.closest('a') || x).getAttribute('href'), title: (x.querySelector(`[data-testid="${x.dataset.testid}-title"]`) || x).innerText.trim(),
})));
const atPath = (p, path) => decodedPath(p.url()) === decodedPath(APP_URL + '/' + path);
const docText = p => p.$eval('[data-testid="doc"]', x => x.innerText.trim()).catch(() => '');

/* hand notes, suggestion packs and viva write-ups: tiles on home and /study (counts from index.json), the three lists and
   one document of each stay on their path with the path bar, a heading link scrolls in place, a link to another
   document opens it in the app */
async function studyChecks(browser) {
  const p = await newPage(browser, { seed: ['snapshot'] });
  await openNew(p, '');
  const notes = await p.$$eval('[data-testid^="v3-"][data-testid$="-note"]', l => Object.fromEntries(l.map(x => [x.dataset.testid, x.innerText.trim()])));
  R.check('study: home has the Study material tiles with counts', ['v3-hn', 'v3-sg', 'v3-vv'].every(id => /^\d+ /.test(notes[id + '-note'] || '')),
    JSON.stringify(notes));
  await openNew(p, 'study');
  R.check('study: /study lists the three kinds', atPath(p, 'study') && (await p.$$('[data-testid^="study-"][data-testid$="-title"]')).length === 3
    && JSON.stringify(await crumbLabels(p)) === JSON.stringify(['Home', 'Study material']), p.url());

  const kinds = [['handnotes', 'hn-doc', 'Hand Notes'], ['suggestions', 'sg-doc', 'Suggestions'], ['viva', 'vv-doc', 'Viva experience']];
  for (const [path, tile, label] of kinds) {
    await openNew(p, path);
    const list = await tileList(p, tile);
    R.check(`study: /${path} stays and lists its documents`, atPath(p, path) && list.length > 0
      && JSON.stringify(await crumbLabels(p)) === JSON.stringify(['Home', label]), `${p.url()} | ${list.length}`);
    if (!list.length) continue;
    const doc = list[0].href.replace(/^.*?\/(hn|sg|vv)\//, '$1/');
    await openNew(p, doc);
    await p.waitForSelector('[data-testid="doc"]', { timeout: 20000 }).catch(() => {});
    const crumbs = await crumbLabels(p);
    R.check(`study: ${label} document /${doc} stays, has content and its title in the path`, atPath(p, doc)
      && (await docText(p)).length > 50 && JSON.stringify(crumbs) === JSON.stringify(['Home', label, list[0].title]), `${p.url()} | ${crumbs.join(' › ')}`);
  }

  await openNew(p, 'hn/topic/4615d0605248');
  await p.waitForSelector('[data-testid="doc-body"] a', { timeout: 20000 }).catch(() => {});
  const here = p.url();
  const anchors = await p.$$('[data-testid="doc-body"] a[href*="#"]');
  const pick = anchors[Math.min(5, anchors.length - 1)];
  if (pick) {
    const target = await pick.evaluate(a => a.textContent.replace(/\s*\(.*$/, '').trim());
    await pick.evaluate(a => a.scrollIntoView({ block: 'center' }));
    await pick.click();
    await wait(1200);
    const top = await p.evaluate(t => {
      const h = [...document.querySelectorAll('[data-testid="doc-body"] :is(h1,h2,h3,h4,h5,h6)')].find(x => x.textContent.includes(t));
      return h ? h.getBoundingClientRect().top : null;
    }, target);
    R.check('study: a heading link in a hand note scrolls to its heading on the same page', p.url() === here && top !== null && top >= 0 && top < 400,
      `${target} | ${top} | ${p.url()}`);
  } else R.check('study: the hand note has heading links', false);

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
    R.check('study: a link to another document opens it in the app, in the same tab', /\/vv\/[0-9a-f]{12}$/.test(decodedPath(p.url()))
      && (await browser.pages()).length === pages && (await crumbLabels(p)).length === 3, p.url());
  } else R.info('study: the viva intro has no link to a write-up');
  R.check('study: no page errors or failed requests', !issues(p).length, short(issues(p).join(' | '), 400));
  await p.close();
}

/* /v3 keeps the course lock: the tab only for signed-in users, videos only once the admin has approved the request */
async function v3CourseChecks(browser) {
  const inV3 = async (course, path) => {
    const p = await newPage(browser, { course });
    const home = await openNew(p, '');
    const text = path ? await openNew(p, path) : home;
    return { p, text, labels: await navLabels(p), tile: !!(await p.$('[data-testid="v3-course"]')) };
  };
  let { p, labels, tile } = await inV3(undefined, '');
  R.check('v3 course: signed out, no Course tab and no course tile', !labels.includes('Course') && !tile, labels.join(','));
  await openNew(p, 'course/3');
  R.check('v3 course: signed out, /course/3 shows the lock card and no player', !!(await p.$('[data-testid="course-lock"]'))
    && !(await p.$('[data-testid="player"]')) && !(await videoFrames(p)).length);
  await p.close();
  for (const state of ['none', 'requested']) {
    ({ p, labels } = await inV3(state, 'course'));
    R.check(`v3 course: '${state}' has the Course tab and its lock card, no player`, labels.includes('Course')
      && !!(await p.$(`[data-testid="course-lock-${state}"]`)) && !(await p.$('[data-testid="player"]')) && !(await videoFrames(p)).length, labels.join(','));
    if (state === 'none') R.check("v3 course: 'none' can send a request", !!(await p.$('[data-testid="course-request"]')));
    await p.close();
  }
  ({ p, labels } = await inV3('granted', 'course/3'));
  R.check('v3 course: approved, the class plays', labels.includes('Course')
    && !!(await p.$('[data-testid="player"]')) && (await videoFrames(p)).length === 1, labels.join(','));
  await p.close();
  ({ p, labels } = await inV3('admin', ''));
  R.check('v3 course: the admin gets the Admin tab', labels.filter(l => l === 'Admin').length === 1 && labels.includes('Course'), labels.join(','));
  R.check('v3 course: no page errors', !issues(p).length, short(issues(p).join(' | '), 300));
  await p.close();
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
  await openNew(p, 'v3/mcq/care/c-programming');
  await p.reload({ waitUntil: 'domcontentloaded' });
  await p.waitForSelector('[data-testid="top"]', { timeout: 20000 }).catch(() => {});
  await settle(p);
  await waitForScreen(p);
  R.check('site: a deep link survives a reload', decodedPath(p.url()) === decodedPath(APP_URL + '/v3/mcq/care/c-programming')
    && !!(await p.$('[data-testid="top"]')), p.url());
  R.check('site: no page errors on the deep link', !p.errors.length, short(p.errors.join(' | '), 300));

  await openNew(p, '#/topic/database');
  await wait(300);
  R.check('site: an old #/ link becomes a real path (its v3 page)', decodedPath(p.url()) === decodedPath(APP_URL + '/v3/mcq/care/database'), p.url());

  const missing = await openNew(p, 'no-such-route-xyz');
  R.check('site: a missing path stays in the app and says so', decodedPath(p.url()) === decodedPath(APP_URL + '/no-such-route-xyz')
    && missing.includes(NOT_FOUND_TEXT) && !!(await p.$('[data-testid="top"]')), p.url());

  await oldNextLink(p, '/next/topic/c-programming');
  await oldNextLink(p, '/next');
  await p.close();

  await frameChecks(browser);
  await courseChecks(browser);
  await v3Checks(browser);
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
