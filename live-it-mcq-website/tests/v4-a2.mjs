import { LS_KEY, launch, newPage, noNativeDialogs, openNew, reporter, short, shutdown, wait } from './harness.mjs';
import {
  DESKTOP, PHONE, contrast, count, focusRing, h1Count, has, isDarkUi, issues, noHScroll, openV4, pathOf, tapTargets, textOf,
} from './v4-kit.mjs';

/* v4 agent A2: the Me tab (/v4/profile), the course with its lock (/v4/course[/<n>]) and the admin page (/v4/admin).
   Parity with the v3 pages on the same seed and course fake: the 12 profile stats, the account card, every lock state, the
   lessons (player, Previous / Done / Next, the class list, practice chips) and the admin gate.
   Run: SITE_DIR=<build> PORT=8830 node tests/v4-a2.mjs */

const R = reporter();
const VIEWS = [['phone', PHONE], ['desktop', DESKTOP]];
const ok = (name, page, extra = []) => R.check(name, !issues(page).length && !extra.length && noNativeDialogs(page), short([...issues(page), ...extra].join(' | '), 300));

async function common(p, name, { focus = true } = {}) {
  R.check(`${name}: one H1`, (await h1Count(p)) === 1, String(await h1Count(p)));
  R.check(`${name}: no sideways scroll`, await noHScroll(p));
  const small = await tapTargets(p);
  R.check(`${name}: tap targets are at least 44x44`, !small.length, small.join(', '));
  if (focus) {
    /* the Drive player's iframe is the reused v3 CoursePlayer: its focus is the frame's own */
    const miss = (await focusRing(p, 10)).filter(w => w !== 'IFRAME');
    R.check(`${name}: keyboard focus shows a ring`, !miss.length, miss.join(', '));
  }
}

const stats = (p, root) => p.$$eval(`[data-testid="${root}"] [data-testid="stat-value"]`, l => l.map(e => e.innerText.trim()));

async function profile(browser) {
  const v3 = await newPage(browser, { seed: ['snapshot'], ...DESKTOP });
  await openNew(v3, 'profile');
  await v3.waitForSelector('[data-testid="stattiles"]', { timeout: 15000 }).catch(() => {});
  const want = await stats(v3, 'profile-stats');
  const v3Toggle = await textOf(v3, 'ptoggle');
  const v3Local = await has(v3, 'local-name');
  const v3Joined = await v3.evaluate(() => (document.body.innerText.match(/Joined: [^\n]+/) || [''])[0]);
  await v3.close();
  R.check('profile: v3 shows 12 stats to compare with', want.length === 12, want.join(','));

  for (const [view, vp] of VIEWS) {
    const p = await newPage(browser, { seed: ['snapshot'], ...vp });
    await openV4(p, 'profile');
    await p.waitForFunction(() => document.querySelectorAll('[data-testid="profile-stats"] [data-testid="stat-value"]').length === 12, { timeout: 15000 }).catch(() => {});
    const got = await stats(p, 'profile-stats');
    R.check(`profile ${view}: the 12 stats equal the v3 profile (useProfileStats)`, got.join('|') === want.join('|'), `${got.join(',')} vs ${want.join(',')}`);
    R.check(`profile ${view}: H1 "Profile", the Me tab / side link is current`, (await textOf(p, 'v4-h1')) === 'Profile');
    R.check(`profile ${view}: account card as in v3 (local name card or account card with the same sign-in button)`,
      v3Local ? await has(p, 'local-name') : (await has(p, 'account-card') && await has(p, 'avatar') && (await textOf(p, 'ptoggle')) === v3Toggle),
      `${await textOf(p, 'ptoggle')} vs ${v3Toggle}`);
    const joined = await p.evaluate(() => (document.body.innerText.match(/Joined: [^\n]+/) || [''])[0]);
    R.check(`profile ${view}: joined date as in v3`, joined === v3Joined, `${joined} vs ${v3Joined}`);
    const cols = await p.$$eval('[data-testid="profile-stats"] [data-testid="stat"]', l => new Set(l.slice(0, 4).map(e => Math.round(e.getBoundingClientRect().top))).size);
    R.check(`profile ${view}: stats grid has ${view === 'phone' ? 2 : 4} columns`, view === 'phone' ? cols === 2 : cols === 1, String(cols));
    R.check(`profile ${view}: Exam History links to /v4/results`, (await p.$eval('[data-testid="me-history"]', e => e.closest('a')?.getAttribute('href') || e.getAttribute('href')).catch(() => '')).endsWith('/v4/results'));
    R.check(`profile ${view}: no Admin link without admin rights`, !(await has(p, 'me-admin')));
    await common(p, `profile ${view}`);
    if (view === 'phone') {
      R.check('profile phone: the Me tab is current', (await p.$eval('[data-testid="v4-tab-me"]', e => e.getAttribute('aria-current')).catch(() => null)) === 'page');
      await p.$eval('[data-testid="me-settings"]', e => e.click());
      await p.waitForSelector('[data-testid="drawer"]', { visible: true, timeout: 8000 }).catch(() => {});
      R.check('profile phone: Settings opens the shared settings drawer', await has(p, 'drawer'));
      await p.keyboard.press('Escape');
      await wait(300);
      await openV4(p, 'profile');
      await p.$eval('[data-testid="pname"]', e => { e.focus(); e.select(); });
      await p.keyboard.press('Backspace');
      await p.type('[data-testid="pname"]', 'Rahim');
      await p.$eval('[data-testid="psave"]', e => e.click());
      await wait(400);
      const saved = await p.evaluate(k => (JSON.parse(localStorage.getItem(k) || '{}').settings || {}).profileName, LS_KEY);
      R.check('profile phone: Save stores the name (settings.profileName)', saved === 'Rahim', String(saved));
      await p.$eval('[data-testid="me-history"]', e => e.click());
      await p.waitForFunction(() => location.pathname.endsWith('/v4/results'), { timeout: 8000 }).catch(() => {});
      R.check('profile phone: Exam History opens /v4/results', pathOf(p) === '/v4/results', pathOf(p));
    }
    ok(`profile ${view}: no errors, failed requests or native dialogs`, p);
    await p.close();
  }

  const a = await newPage(browser, { seed: ['snapshot'], course: 'admin', ...DESKTOP });
  await openV4(a, 'profile');
  await a.waitForSelector('[data-testid="me-admin"]', { timeout: 8000 }).catch(() => {});
  R.check('profile admin: the admin gets the Admin link to /v4/admin',
    (await a.$eval('[data-testid="me-admin"]', e => e.closest('a')?.getAttribute('href') || e.getAttribute('href')).catch(() => '')).endsWith('/v4/admin'));
  await a.close();

  const d = await newPage(browser, { seed: ['snapshot', 'dark'], ...PHONE });
  await openV4(d, 'profile');
  await d.waitForSelector('[data-testid="stat-value"]', { timeout: 15000 }).catch(() => {});
  R.check('profile dark: the page is dark', await isDarkUi(d));
  /* own text only (the crumb links and the kit's primary button are checked by the shell / kit suites) */
  const bad = await contrast(d, ['[data-testid="account-card"] [dir="auto"]:not([data-testid="ptoggle"] *)', '[data-testid="profile-stats"] [dir="auto"]',
    '[data-testid="me-links"] [dir="auto"]']);
  R.check('profile dark: text contrast passes AA', !bad.length, bad.join(' ; '));
  ok('profile dark: no errors', d);
  await d.close();
}

async function lock(browser) {
  for (const [view, vp] of VIEWS) {
    const p = await newPage(browser, { seed: ['snapshot'], ...vp });
    await openV4(p, 'course/3');
    await p.waitForSelector('[data-testid="course-lock-signedout"]', { timeout: 10000 }).catch(() => {});
    R.check(`lock ${view}: signed out, /v4/course/3 shows the sign-in lock card and stays on the path`,
      await has(p, 'course-lock') && await has(p, 'course-signin') && pathOf(p) === '/v4/course/3', pathOf(p));
    R.check(`lock ${view}: no player, class list or lesson title`, !(await has(p, 'player')) && !(await has(p, 'citem')) && !(await has(p, 'cside'))
      && !/C Programming-1|Data Structure-1|Introduction/.test(String(await textOf(p, 'course-lock'))));
    R.check(`lock ${view}: H1 "Video course"`, (await textOf(p, 'v4-h1')) === 'Video course');
    await common(p, `lock ${view}`);
    ok(`lock ${view}: no errors`, p);
    await p.close();
  }
  for (const state of ['none', 'requested']) {
    const p = await newPage(browser, { seed: ['snapshot'], course: state, ...PHONE });
    await openV4(p, 'course');
    await p.waitForSelector(`[data-testid="course-lock-${state}"]`, { timeout: 10000 }).catch(() => {});
    R.check(`lock '${state}': its card, no player`, await has(p, `course-lock-${state}`) && !(await has(p, 'player')));
    if (state === 'none') {
      await p.$eval('[data-testid="course-request"]', e => e.click());
      await p.waitForSelector('[data-testid="course-lock-requested"]', { timeout: 8000 }).catch(() => {});
      R.check("lock 'none': Send request moves to the requested card", await has(p, 'course-lock-requested') && await has(p, 'course-cancel'));
    } else {
      await p.$eval('[data-testid="course-cancel"]', e => e.click());
      await p.waitForSelector('[data-testid="course-lock-none"]', { timeout: 8000 }).catch(() => {});
      R.check("lock 'requested': Cancel request goes back to the request card", await has(p, 'course-lock-none') && await has(p, 'course-request'));
    }
    await common(p, `lock '${state}'`, { focus: false });
    ok(`lock '${state}': no errors`, p);
    await p.close();
  }
  const a = await newPage(browser, { seed: ['snapshot'], course: 'admin', ...PHONE });
  await openV4(a, 'course');
  await a.waitForSelector('[data-testid="course-lock-none"]', { timeout: 10000 }).catch(() => {});
  R.check('lock admin without a video list: the request card as in v3', await has(a, 'course-lock-none') && !(await has(a, 'player')));
  await a.close();
}

const hrefs = (p, sel) => p.$$eval(sel, l => l.map(e => (e.closest('a') || e).getAttribute('href') || ''));

async function lessons(browser) {
  const v3 = await newPage(browser, { seed: ['snapshot'], course: 'granted', ...DESKTOP });
  await openNew(v3, 'course/3');
  await v3.waitForSelector('[data-testid="player"]', { timeout: 15000 }).catch(() => {});
  const v3Prog = String(await v3.$eval('[data-testid="cprog"]', e => e.innerText.split('\n').pop()).catch(() => ''));
  const v3Chips = await count(v3, '[data-testid="cmain"] [data-testid="chip"]');
  const v3Sections = await count(v3, '[data-testid="csection"]');
  const v3Title = await v3.$eval('[data-testid="cmain"] [aria-level="1"]', e => e.innerText).catch(() => '');
  await v3.close();

  for (const [view, vp] of VIEWS) {
    const p = await newPage(browser, { seed: ['snapshot'], course: 'granted', ...vp });
    await openV4(p, 'course/3');
    await p.waitForSelector('[data-testid="player"]', { timeout: 15000 }).catch(() => {});
    R.check(`course ${view}: the class plays, Previous / Done / Next are there`, await has(p, 'player') && await has(p, 'cprev') && await has(p, 'cdone') && await has(p, 'cnext'));
    R.check(`course ${view}: the H1 is the class title as in v3`, (await textOf(p, 'v4-h1')) === v3Title, `${await textOf(p, 'v4-h1')} vs ${v3Title}`);
    R.check(`course ${view}: the mark-it-done note`, await has(p, 'cdone-note'));
    R.check(`course ${view}: progress text equals v3`, String(await textOf(p, 'cprog')).includes(v3Prog), short(`${await textOf(p, 'cprog')} vs ${v3Prog}`));
    const chips = await hrefs(p, '[data-testid="cpractice"] [data-testid="chip"]');
    R.check(`course ${view}: practice chips as in v3 (${v3Chips}), every link stays under /v4`, chips.length === v3Chips && chips.every(h => /\/v4\/(mcq|written)\/care\//.test(h)), chips.join(' '));
    const nav = await hrefs(p, '[data-testid="cprev"], [data-testid="cnext"]');
    R.check(`course ${view}: Previous / Next link to /v4/course/2 and /4`, nav.length === 2 && nav[0].endsWith('/v4/course/2') && nav[1].endsWith('/v4/course/4'), nav.join(' '));
    if (view === 'phone') {
      R.check('course phone: the class list is a closed "Classes" disclosure under the lesson', !(await has(p, 'csection')) && await has(p, 'cclasses-head'));
      await p.$eval('[data-testid="cclasses-head"]', e => e.click());
      await wait(300);
      R.check('course phone: opening it shows every section (as v3) with the current class', (await count(p, '[data-testid="csection"]')) === v3Sections && await has(p, 'citem-on'),
        `${await count(p, '[data-testid="csection"]')} vs ${v3Sections}`);
    } else {
      R.check('course desktop: sections as in v3, the current class marked', (await count(p, '[data-testid="csection"]')) === v3Sections && await has(p, 'citem-on'));
      const side = await p.evaluate(() => {
        const m = document.querySelector('[data-testid="cmain"]').getBoundingClientRect();
        const s = document.querySelector('[data-testid="cside"]').getBoundingClientRect();
        return s.left >= m.right - 1 && Math.abs(s.top - m.top) < 4;
      });
      R.check('course desktop: two columns, the class list beside the lesson', side);
      const links = await hrefs(p, '[data-testid="citem"], [data-testid="citem-on"]');
      R.check('course desktop: class links stay under /v4/course', links.length > 0 && links.every(h => /\/v4\/course\/\d+$/.test(h)), links.slice(0, 3).join(' '));
    }
    await common(p, `course ${view}`);
    await p.$eval('[data-testid="cdone"]', e => e.click());
    await p.waitForFunction(() => location.pathname.endsWith('/v4/course/4'), { timeout: 8000 }).catch(() => {});
    const course = await p.evaluate(k => JSON.parse(localStorage.getItem(k) || '{}').course || {}, LS_KEY);
    R.check(`course ${view}: Mark as done saves class 3 and goes to class 4 under /v4`, !!(course[3] && course[3].done) && pathOf(p) === '/v4/course/4', `${pathOf(p)} ${JSON.stringify(course[3])}`);
    await openV4(p, 'course/3');
    await p.waitForSelector('[data-testid="cdone"]', { timeout: 10000 }).catch(() => {});
    R.check(`course ${view}: class 3 now shows Done`, /Done/.test(String(await textOf(p, 'cdone'))), String(await textOf(p, 'cdone')));
    await openV4(p, 'course');
    await p.waitForFunction(() => /\/v4\/course\/\d+$/.test(location.pathname), { timeout: 8000 }).catch(() => {});
    R.check(`course ${view}: /v4/course resumes at a class under /v4`, /^\/v4\/course\/\d+$/.test(pathOf(p)), pathOf(p));
    ok(`course ${view}: no errors, failed requests or native dialogs`, p);
    await p.close();
  }
}

async function admin(browser) {
  for (const [view, vp] of VIEWS) {
    const p = await newPage(browser, { seed: ['snapshot'], course: 'admin', ...vp });
    await openV4(p, 'admin');
    await p.waitForSelector('[data-testid="admin-requests"]', { timeout: 10000 }).catch(() => {});
    R.check(`admin ${view}: the owner sees AdminScreen (requests, video list) inside the v4 shell`,
      await has(p, 'admin') && await has(p, 'admin-requests') && await has(p, 'admin-videos') && await has(p, 'v4-shell'));
    R.check(`admin ${view}: one H1`, (await h1Count(p)) === 1);
    R.check(`admin ${view}: no sideways scroll`, await noHScroll(p));
    ok(`admin ${view}: no errors`, p);
    await p.close();
  }
  for (const course of ['none', undefined]) {
    const p = await newPage(browser, { seed: ['snapshot'], course, ...PHONE });
    await openV4(p, 'admin');
    await p.waitForSelector('[data-testid="admin-none"]', { timeout: 10000 }).catch(() => {});
    R.check(`admin (${course || 'signed out'}): anyone else sees not-found, no admin controls`,
      await has(p, 'admin-none') && !(await has(p, 'admin-requests')) && (await textOf(p, 'v4-h1')) === "This page doesn't exist");
    await common(p, `admin (${course || 'signed out'})`, { focus: false });
    ok(`admin (${course || 'signed out'}): no errors`, p);
    await p.close();
  }
}

const browser = await launch();
try {
  for (const t of [profile, lock, lessons, admin]) {
    try { await t(browser); } catch (e) { R.check(`${t.name}: ran to the end`, false, short(e && e.stack || e, 400)); }
  }
} finally {
  await shutdown(browser);
}
process.exit(R.done('v4-a2') ? 1 : 0);
