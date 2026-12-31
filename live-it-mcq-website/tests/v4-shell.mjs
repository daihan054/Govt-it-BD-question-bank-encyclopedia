import {
  ROUTES, LS_KEY, NOT_FOUND_TEXT, clearIssues, launch, liveDoc, liveMcq, liveRoute, newPage, noNativeDialogs, openNew, reporter, settle, short, shutdown, wait,
} from './harness.mjs';
import {
  DESKTOP, PHONE, SITE_TITLE, bundleMarks, chrome, contrast, count, focusRing, h1Count, has, isDarkUi, issues, noHScroll, openV4, pathOf,
  tapTargets, textOf,
} from './v4-kit.mjs';

/* The v4 shell (src/features/v4/shell): the phone top bar and bottom tabs, the desktop side navigation, every /v4 route
   resolving (the v4 group of routes.json), page titles, crumbs and Up, the not-found screen, skip link and focus ring,
   44 px tap targets, no sideways scroll, dark mode, the theme / settings / account controls, the rank line, the
   course and admin visibility, the kit gallery, and that the v4 code stays out of the first bundle while the v3 pages are unchanged.
   Run: SITE_DIR=<build> PORT=8800 node tests/v4-shell.mjs */

const R = reporter();
/* content pages come from the built data (harness liveRoute / liveMcq / liveDoc): the named one while it exists, else a live one */
const V4_ROUTES = ROUTES.filter(r => r.group === 'V4').map(liveRoute);
const DEEP = liveMcq('c-programming', 'Pointers & Memory Allocation');
const HAND_NOTE = liveDoc('hn', '4615d0605248', 'topic');
const ok = (name, page, extra = []) => R.check(name, !issues(page).length && !extra.length && noNativeDialogs(page), short([...issues(page), ...extra].join(' | '), 300));

function bundle() {
  for (const b of bundleMarks()) {
    R.check(`bundle: "${b.mark}" is not in the entry or __common JS`, !b.shared.length, b.shared.join(' '));
    R.check(`bundle: "${b.mark}" is in a lazy chunk`, b.anywhere.length > 0);
  }
}

async function phone(browser) {
  const p = await newPage(browser, { seed: ['snapshot'], ...PHONE });
  await openV4(p, '');
  R.check('phone: the v4 shell shows, the v3 top bar and path bar do not', await has(p, 'v4-shell') && !(await has(p, 'navlink')) && !(await has(p, 'logo')),
    String(await count(p, '[data-testid="navlink"]')));
  const c = await chrome(p);
  R.check('phone: top bar 52 px, tab bar at least 56 px', c.top === 52 && c.tabs >= 56, JSON.stringify(c));
  R.check('phone: five tabs, Home is current', (await count(p, '[data-testid^="v4-tab-"][role="link"]')) === 5
    && (await p.$eval('[data-testid="v4-tab-home"]', e => e.getAttribute('aria-current'))) === 'page');
  R.check('phone: the tab root shows the brand, no Up', await has(p, 'v4-brand') && !(await has(p, 'v4-up')));
  R.check('phone: no side navigation', !(await has(p, 'v4-sidenav')));
  R.check('phone: document title', (await p.title()) === `Home · ${SITE_TITLE}`, await p.title());
  R.check('phone: no sideways scroll', await noHScroll(p));
  const small = await tapTargets(p);
  R.check('phone: tap targets are at least 44x44', !small.length, small.join(', '));

  for (const [tab, want] of [['mcq', '/v4/mcq'], ['written', '/v4/written'], ['library', '/v4/library'], ['me', '/v4/profile'], ['home', '/v4']]) {
    await p.$eval(`[data-testid="v4-tab-${tab}"]`, e => e.click());
    await p.waitForFunction(w => decodeURIComponent(location.pathname).endsWith(w), { timeout: 8000 }, want).catch(() => {});
    await p.waitForSelector(`[data-testid="v4-tab-${tab}"]`, { timeout: 8000 }).catch(() => {});
    await wait(250);
    R.check(`phone: the ${tab} tab opens ${want} and is current`, pathOf(p) === want
      && (await p.$eval(`[data-testid="v4-tab-${tab}"]`, e => e.getAttribute('aria-current'))) === 'page', pathOf(p));
  }

  const deep = `v4/mcq/care/${DEEP.topic}/${encodeURIComponent(DEEP.sub)}`;
  await openV4(p, deep);
  const crumbs = await p.$$eval('[data-testid="crumb"]', l => l.map(e => e.innerText.trim()));
  R.check('phone: crumbs are one line under the heading, Home › MCQ Subject Care › subject › subtopic',
    crumbs.length === 4 && crumbs[0] === 'Home' && crumbs[1] === 'MCQ Subject Care' && crumbs[3] === DEEP.sub, crumbs.join(' › '));
  const crumbBox = await p.$eval('[data-testid="crumbs"]', e => e.getBoundingClientRect().height);
  R.check('phone: the crumb line is a single line', crumbBox <= 50, String(crumbBox));
  R.check('phone: one H1, the top bar shows the page title', (await h1Count(p)) === 1 && (await textOf(p, 'v4-title')) === DEEP.sub,
    String(await textOf(p, 'v4-title')));
  R.check('phone: document title follows the page', (await p.title()).startsWith(DEEP.sub), await p.title());
  await p.$eval('[data-testid="v4-up"]', e => e.click());
  await p.waitForFunction(t => decodeURIComponent(location.pathname).endsWith('/v4/mcq/care/' + t), { timeout: 8000 }, DEEP.topic).catch(() => {});
  R.check('phone: Up goes to the parent crumb', pathOf(p) === '/v4/mcq/care/' + DEEP.topic, pathOf(p));
  await p.waitForSelector('[data-testid="v4-tab-mcq"]', { timeout: 8000 }).catch(() => {});
  await wait(300);
  R.check('phone: the MCQ tab is current on MCQ pages', (await p.$eval('[data-testid="v4-tab-mcq"]', e => e.getAttribute('aria-current'))) === 'page');

  await openV4(p, 'dev/kit');
  await p.focus('[data-testid="kit-find"]');
  await wait(200);
  R.check('phone: the tab bar hides while a text field has focus (keyboard open)', !(await has(p, 'v4-tabbar')));
  await p.evaluate(() => document.activeElement.blur());
  await wait(200);
  R.check('phone: and comes back after', await has(p, 'v4-tabbar'));

  await p.$eval('[data-testid="v4-more"]', e => e.click());
  await p.waitForSelector('[data-testid="acct-menu"]', { visible: true, timeout: 8000 }).catch(() => {});
  R.check('phone: ⋯ opens the menu with theme and settings', await has(p, 'theme') && await has(p, 'gear'));
  await p.$eval('[data-testid="gear"]', e => e.click());
  await p.waitForSelector('[data-testid="drawer"]', { visible: true, timeout: 8000 }).catch(() => {});
  R.check('phone: Settings opens the shared settings drawer', await has(p, 'drawer') && await has(p, 'set-src-previous'));
  ok('phone: no errors, failed requests or native dialogs', p);
  await p.close();
}

async function desktop(browser) {
  const p = await newPage(browser, { seed: ['snapshot'], ...DESKTOP });
  await openV4(p, '');
  const side = await p.$eval('[data-testid="v4-sidenav"]', e => e.closest('[data-testid="top"]').getBoundingClientRect().width).catch(() => 0);
  R.check('desktop: a 248 px side navigation, no tab bar and no phone top bar', side === 248 && !(await has(p, 'v4-tabbar')) && !(await has(p, 'v4-title')), String(side));
  for (const id of ['v4-nav-home', 'v4-nav-mcq-care', 'v4-nav-mcq-read', 'v4-nav-mcq-jobs', 'v4-nav-mcq-custom', 'v4-nav-mcq-weak', 'v4-nav-w-care', 'v4-nav-w-read', 'v4-nav-w-jobs', 'v4-nav-w-custom',
    'v4-nav-w-weak', 'v4-nav-library', 'v4-nav-handnotes', 'v4-nav-suggestions', 'v4-nav-viva', 'v4-nav-search', 'v4-nav-history', 'v4-nav-profile']) {
    if (!(await has(p, id))) R.check(`desktop: side navigation has ${id}`, false);
  }
  R.check('desktop: signed out there is no Course and no Admin item', !(await has(p, 'v4-nav-course')) && !(await has(p, 'v4-nav-admin')));
  const order = await p.$$eval('[data-testid="v4-sidenav"] [data-testid^="v4-nav-"][role="link"]', l => l.map(e => e.getAttribute('data-testid')));
  R.check('desktop: Exam History is the first item of the side navigation, then Home', order[0] === 'v4-nav-history' && order[1] === 'v4-nav-home', order.slice(0, 3).join(', '));
  await p.$eval('[data-testid="v4-nav-mcq-care"]', e => e.click());
  await p.waitForFunction(() => location.pathname.endsWith('/v4/mcq/care'), { timeout: 8000 }).catch(() => {});
  await wait(300);
  R.check('desktop: Subject Care opens /v4/mcq/care and is current', pathOf(p) === '/v4/mcq/care'
    && (await p.$eval('[data-testid="v4-nav-mcq-care"]', e => e.getAttribute('aria-current'))) === 'page', pathOf(p));
  const ticks = await p.$$eval('[data-testid$="-status"][role="img"]', l => l.map(e => e.getAttribute('aria-label')));
  R.check('desktop: section ticks have labels', ticks.every(Boolean), ticks.join(', '));
  R.check('desktop: no sideways scroll', await noHScroll(p));
  const small = await tapTargets(p);
  R.check('desktop: tap targets are at least 44x44', !small.length, small.join(', '));

  /* the side navigation opens the page's branch like a folder tree: Hand Notes > note > subtopic */
  await openV4(p, `hn/topic/${HAND_NOTE}/1`);
  await p.waitForSelector('[data-testid="v4-tree-node"][aria-current="page"]', { timeout: 10000 }).catch(() => {});
  const tree = await p.$$eval('[data-testid="v4-tree-node"]', l => l.map(e => ({ cur: e.getAttribute('aria-current'), text: e.innerText.trim(), h: e.getBoundingClientRect().height })));
  R.check('desktop: a hand note subtopic opens a two-level tree under Hand Notes', tree.length === 2 && /Hand Note/.test(tree[0].text) && tree[1].cur === 'page'
    && (await p.$eval('[data-testid="v4-nav-handnotes"]', e => e.getAttribute('aria-current'))) === 'location', JSON.stringify(tree));
  R.check('desktop: tree rows are at least 44 px high', tree.every(t => t.h >= 44), JSON.stringify(tree.map(t => t.h)));
  await openV4(p, 'mcq/care');
  R.check('desktop: a section page has no tree', !(await p.$('[data-testid="v4-tree-node"]')));

  await openV4(p, '');
  await p.keyboard.press('Tab');
  const first = await p.evaluate(() => document.activeElement && document.activeElement.getAttribute('data-testid'));
  R.check('desktop: the first Tab reaches the skip link', first === 'v4-skip', String(first));
  await p.keyboard.press('Enter');
  await wait(200);
  R.check('desktop: the skip link moves focus to the page', await p.evaluate(() => document.activeElement && document.activeElement.id === 'v4-main'));
  const misses = await focusRing(p, 10);
  R.check('desktop: every focused control shows a 2 px or wider ring', !misses.length, misses.join(', '));

  const light = await contrast(p, ['[data-testid="v4-sidenav"] [dir="auto"]', '[data-testid="v4-placeholder"] [dir="auto"]']);
  R.check('desktop: text contrast passes AA (light)', !light.length, light.join(' ; '));
  await p.$eval('[data-testid="theme"]', e => e.click());
  await wait(300);
  const darkState = await p.evaluate(k => localStorage.getItem(k), 'livemcq-dark');
  R.check('desktop: the theme button turns dark mode on and saves it', (await isDarkUi(p)) && darkState === '1', String(darkState));
  const dark = await contrast(p, ['[data-testid="v4-sidenav"] [dir="auto"]', '[data-testid="v4-placeholder"] [dir="auto"]']);
  R.check('desktop: text contrast passes AA (dark)', !dark.length, dark.join(' ; '));
  await p.$eval('[data-testid="theme"]', e => e.click());
  await wait(300);
  R.check('desktop: and off again', !(await isDarkUi(p)));

  await p.$eval('[data-testid="gear"]', e => e.click());
  await p.waitForSelector('[data-testid="drawer"]', { visible: true, timeout: 8000 }).catch(() => {});
  R.check('desktop: the gear opens the settings drawer', await has(p, 'drawer'));
  await p.keyboard.press('Escape');
  await p.$eval('[data-testid="drawer-backdrop"]', e => e.click()).catch(() => {});
  await wait(400);

  await openV4(p, 'zzz-nothing');
  const t = await p.evaluate(() => document.body.innerText);
  R.check('desktop: an unknown /v4 path shows the v4 not-found screen with a link home', t.includes(NOT_FOUND_TEXT) && await has(p, 'v4-notfound'));
  R.check('desktop: the not-found page is titled as such, not as Home', (await p.title()) === `${NOT_FOUND_TEXT} · ${SITE_TITLE}`, await p.title());
  ok('desktop: no errors, failed requests or native dialogs', p);
  await p.close();

  const d = await newPage(browser, { seed: ['snapshot', 'dark'], ...PHONE });
  await openV4(d, '');
  R.check('dark seed: the v4 shell is dark', await isDarkUi(d));
  const bad = await contrast(d, ['[data-testid="v4-tabbar"] [dir="auto"]', '[data-testid="v4-placeholder"] [dir="auto"]']);
  R.check('dark seed: tab and page text pass AA', !bad.length, bad.join(' ; '));
  await d.close();
}

async function routes(browser) {
  for (const view of [['phone', PHONE], ['desktop', DESKTOP]]) {
    const p = await newPage(browser, { seed: ['snapshot'], ...view[1] });
    const bad = [];
    for (const r of V4_ROUTES) {
      clearIssues(p);
      await openV4(p, r.path);
      const text = await p.evaluate(() => document.body.innerText);
      const why = [];
      if (text.includes(NOT_FOUND_TEXT)) why.push('not found');
      if (pathOf(p) !== '/' + r.path.split('?')[0].split('/').map(s => decodeURIComponent(s)).join('/')) why.push('ended on ' + pathOf(p));
      if ((await h1Count(p)) !== 1) why.push(`${await h1Count(p)} H1`);
      if (!(await p.title()).endsWith(SITE_TITLE)) why.push('title ' + (await p.title()));
      if (!(await noHScroll(p))) why.push('sideways scroll');
      const small = await tapTargets(p);
      if (small.length) why.push('small targets ' + small.slice(0, 4).join(', '));
      why.push(...issues(p));
      if (why.length) bad.push(`${r.path}: ${why.join('; ')}`);
    }
    R.check(`${view[0]}: all ${V4_ROUTES.length} v4 routes resolve with one H1, a title, no sideways scroll, 44 px targets`, !bad.length, short(bad.join(' | '), 600));
    await p.close();
  }
}

async function focusRoute(browser) {
  const p = await newPage(browser, { seed: ['snapshot', 'running'], ...PHONE });
  await openV4(p, 'exam');
  R.check('focus route /v4/exam: no tabs, no side navigation, no top bar', !(await has(p, 'v4-tabbar')) && !(await has(p, 'v4-sidenav')) && !(await has(p, 'v4-title')));
  await p.close();
}

async function access(browser) {
  for (const [fake, want] of [['granted', ['v4-nav-course']], ['none', ['v4-nav-course']], ['admin', ['v4-nav-admin']]]) {
    const p = await newPage(browser, { seed: ['snapshot'], ...DESKTOP, course: fake });
    await openV4(p, '');
    await p.waitForSelector(`[data-testid="${want[0]}"]`, { timeout: 8000 }).catch(() => {});
    R.check(`course fake ${fake}: the side navigation shows ${want.join(', ')}`, (await Promise.all(want.map(id => has(p, id)))).every(Boolean));
    await p.close();
  }
}

async function account(browser) {
  const v3 = await newPage(browser, { seed: ['snapshot'], ...DESKTOP });
  await openNew(v3, '');
  const v3Login = await has(v3, 'login');
  await v3.close();
  const p = await newPage(browser, { seed: ['snapshot'], ...DESKTOP });
  await openV4(p, '');
  R.check('account: the side navigation footer shows sign-in exactly when the v3 bar does', (await has(p, 'login')) === v3Login, `v3 ${v3Login}`);
  await p.close();
}

/* the rank line of the side navigation footer (AccountBox): signed out, the rank from the saved results and marks over the sign-in button */
async function rank(browser) {
  const p = await newPage(browser, { seed: ['snapshot'], ...DESKTOP });
  await openV4(p, '');
  await p.waitForSelector('[data-testid="acct-rank"]', { timeout: 8000 }).catch(() => {});
  const got = await p.$eval('[data-testid="acct-rank"]', e => ({
    text: e.innerText.replace(/\s+/g, ' ').trim(), icon: !!e.querySelector('svg'), bottom: e.getBoundingClientRect().bottom,
    login: document.querySelector('[data-testid="login"]')?.getBoundingClientRect().top ?? -1,
  })).catch(() => null);
  R.check('rank: signed out with exams, the footer shows icon, rank and rating above the sign-in button',
    !!got && got.icon && /^[A-Z][A-Za-z ]+ \d+$/.test(got.text) && got.bottom <= got.login, JSON.stringify(got));
  for (const theme of ['light', 'dark']) {
    if (theme === 'dark') { await p.$eval('[data-testid="theme"]', e => e.click()); await wait(300); }
    const bad = await contrast(p, ['[data-testid="acct-rank"] [dir="auto"]']);
    R.check(`rank: the rank line passes AA (${theme})`, !bad.length, bad.join(' ; '));
  }
  /* the longest title in the same row: wraps inside the pane, nothing cut or pushed out */
  const fit = await p.evaluate(() => {
    const row = document.querySelector('[data-testid="acct-rank"]');
    const texts = row ? [...row.querySelectorAll('[dir="auto"]')] : [];
    if (texts.length < 2) return null;
    const old = texts.map(e => e.textContent);
    texts[0].textContent = 'International Grandmaster';
    texts[1].textContent = '2999';
    const box = row.getBoundingClientRect();
    const out = texts.map(e => { const b = e.getBoundingClientRect(); return b.left >= box.left - 1 && b.right <= box.right + 1 && e.scrollWidth <= e.clientWidth + 1 && e.scrollHeight <= e.clientHeight + 2; });
    texts.forEach((e, i) => { e.textContent = old[i]; });
    return { out, width: box.width };
  });
  R.check('rank: "International Grandmaster 2999" fits the side navigation uncut', !!fit && fit.width <= 248 && fit.out.every(Boolean), JSON.stringify(fit));
  await p.$eval('[data-testid="acct-rank-link"]', e => e.click()).catch(() => {});
  await p.waitForFunction(() => location.pathname.endsWith('/v4/profile'), { timeout: 8000 }).catch(() => {});
  R.check('rank: the rank line opens Profile', pathOf(p) === '/v4/profile', pathOf(p));
  ok('rank: no errors, failed requests or native dialogs', p);
  await p.close();
  const n = await newPage(browser, { ...DESKTOP });
  await openV4(n, '');
  await n.waitForSelector('[data-testid="login"]', { timeout: 8000 }).catch(() => {});
  R.check('rank: no exam or mark yet, the footer has only the sign-in button', await has(n, 'login') && !(await has(n, 'acct-rank')));
  await n.close();
}

async function kit(browser) {
  const p = await newPage(browser, { seed: ['snapshot'], ...PHONE });
  await openV4(p, 'dev/kit');
  const labels = await p.$$eval('[data-testid^="kit-status-"]', l => l.map(e => e.getAttribute('aria-label')));
  R.check('kit: status badges say Not started / 45 % done / Done', labels.join('|') === 'Not started|45 % done|Done', labels.join('|'));
  const memo = '[data-testid="memo"]';
  const before = await p.$eval(memo, e => e.getAttribute('aria-checked'));
  await p.$eval(memo, e => e.click());
  await wait(300);
  const after = await p.$eval(memo, e => e.getAttribute('aria-checked'));
  const saved = await p.evaluate(k => JSON.parse(localStorage.getItem(k) || '{}'), LS_KEY);
  R.check('kit: MemoToggle is a switch that flips and saves the mark', before === 'false' && after === 'true' && !!(saved.memo && saved.memo['kit-demo-memo']), `${before}->${after}`);
  R.check('kit: a toast confirms it', await has(p, 'v4-toast'));
  await p.$eval(memo, e => e.click());
  await p.$eval('[data-testid="kit-count-open"]', e => e.click());
  await p.waitForSelector('[data-testid="v4-count"]', { visible: true, timeout: 8000 }).catch(() => {});
  R.check('kit: the count sheet opens with the time label', /Time: 20 questions/.test(String(await textOf(p, 'v4-count-time'))), String(await textOf(p, 'v4-count-time')));
  await p.$eval('[data-testid="v4-count-all"]', e => e.click());
  await wait(150);
  R.check('kit: "All" starts all of them', /Start \(40\)/.test(String(await textOf(p, 'v4-count-ok'))), String(await textOf(p, 'v4-count-ok')));
  await p.$eval('[data-testid="v4-count-cancel"]', e => e.click());
  await wait(300);
  const opt = '[data-testid="kit-practice-opt1"]';
  await p.$eval(opt, e => e.click());
  await wait(200);
  const states = await p.$$eval('[data-testid^="kit-practice-opt"]', l => l.map(e => e.getAttribute('data-state')));
  R.check('kit: practice card shows right and wrong after a tap', states[0] === 'right' && states[1] === 'wrong', states.join(','));
  const readRoles = await p.$$eval('[data-testid^="kit-read-opt"]', l => l.map(e => e.getAttribute('role')));
  R.check('kit: reading-mode options are not buttons', readRoles.every(r => !r), readRoles.join(','));
  await p.$eval('[data-testid="kit-find"]', e => e.blur());
  const ripple = await p.evaluate(() => new Promise(res => {
    const el = document.querySelector('[data-testid="kit-toast"]');
    const b = el.getBoundingClientRect();
    const o = { bubbles: true, clientX: b.x + 5, clientY: b.y + 5, pointerType: 'touch', isPrimary: true };
    el.dispatchEvent(new PointerEvent('pointerdown', o));
    setTimeout(() => { res(!!document.querySelector('.lm-press')); el.dispatchEvent(new PointerEvent('pointerup', o)); }, 120);
  }));
  R.check('kit: the press ripple shows on v4 pressables', ripple);
  const small = await tapTargets(p);
  R.check('kit: tap targets are at least 44x44', !small.length, small.join(', '));
  R.check('kit: no sideways scroll', await noHScroll(p));
  ok('kit: no errors, failed requests or native dialogs', p);
  await p.close();
}

/* after a navigation focus moves to the new page (each navigation mounts a new shell), unless the page put it in itself */
async function focusAfterNav(browser) {
  const active = page => page.evaluate(() => { const e = document.activeElement; return e ? e.id || e.getAttribute('data-testid') || e.tagName : null; });
  const go = async (page, id, want) => {
    await page.focus(`[data-testid="${id}"]`);
    await page.keyboard.press('Enter');
    await page.waitForFunction(w => decodeURIComponent(location.pathname).endsWith(w), { timeout: 8000 }, want).catch(() => {});
    await settle(page);
    await wait(400);
  };
  const p = await newPage(browser, { seed: ['snapshot'], ...DESKTOP });
  await openV4(p, '');
  await go(p, 'v4-nav-mcq-care', '/v4/mcq/care');
  R.check('desktop: after a side navigation link, focus is on the new page', (await active(p)) === 'v4-main', String(await active(p)));
  await go(p, 'v4-nav-library', '/v4/library');
  R.check('desktop: and again on the next page', (await active(p)) === 'v4-main', String(await active(p)));
  await p.keyboard.press('Tab');
  R.check('desktop: the next Tab stays in the page, not back at the skip link', (await active(p)) !== 'v4-skip'
    && await p.evaluate(() => document.getElementById('v4-main').contains(document.activeElement)), String(await active(p)));
  await go(p, 'v4-nav-search', '/v4/search');
  R.check('desktop: Search keeps the focus in its own field', await p.evaluate(() => document.activeElement && document.activeElement.tagName === 'INPUT'),
    String(await active(p)));
  ok('focus after navigation: no errors', p);
  await p.close();
  const m = await newPage(browser, { seed: ['snapshot'], ...PHONE });
  await openV4(m, '');
  await go(m, 'v4-tab-mcq', '/v4/mcq');
  R.check('phone: after a tab, focus is on the new page', (await active(m)) === 'v4-main', String(await active(m)));
  await m.close();
}

/* the cut-over: v4 is the main site, a v3 path opens its /v4 twin in the v4 shell, with the v4 page title */
async function v3Unchanged(browser) {
  const p = await newPage(browser, { seed: ['snapshot'], ...DESKTOP });
  await openNew(p, 'v3/mcq/care');
  await p.waitForFunction(() => location.pathname.endsWith('/v4/mcq/care'), { timeout: 8000 }).catch(() => {});
  await wait(500);
  R.check('cut-over: a v3 path opens its /v4 page in the v4 shell, no v3 bar', pathOf(p) === '/v4/mcq/care' && await has(p, 'v4-shell')
    && (await count(p, '[data-testid="navlink"]')) === 0, pathOf(p));
  R.check('cut-over: the page title is the v4 one', (await p.title()) === `MCQ Subject Care · ${SITE_TITLE}`, await p.title());
  await openNew(p, '');
  await p.waitForFunction(() => location.pathname.endsWith('/v4'), { timeout: 8000 }).catch(() => {});
  R.check('cut-over: the site root opens the v4 home', pathOf(p) === '/v4' && await has(p, 'v4-shell'), pathOf(p));
  await openNew(p, 'jobs?sort=old');
  await p.waitForFunction(() => location.pathname.endsWith('/v4/mcq/jobs'), { timeout: 8000 }).catch(() => {});
  R.check('cut-over: an old job list link keeps its ?sort=', pathOf(p) === '/v4/mcq/jobs' && new URL(p.url()).search === '?sort=old', p.url());
  await openNew(p, '#/settings');
  await p.waitForSelector('[data-testid="drawer"]', { visible: true, timeout: 8000 }).catch(() => {});
  R.check('cut-over: an old #/settings link lands on the v4 home with the settings open', pathOf(p) === '/v4' && await has(p, 'drawer')
    && await has(p, 'set-src-previous'), pathOf(p));
  ok('cut-over: no errors', p);
  await p.close();
}

const browser = await launch();
try {
  try { bundle(); } catch (e) { R.check('bundle: ran', false, short(e && e.stack || e, 300)); }
  for (const t of [phone, desktop, focusAfterNav, routes, focusRoute, access, account, rank, kit, v3Unchanged]) {
    try { await t(browser); } catch (e) { R.check(`${t.name}: ran to the end`, false, short(e && e.stack || e, 400)); }
  }
} finally {
  await shutdown(browser);
}
process.exit(R.done('v4-shell') ? 1 : 0);
