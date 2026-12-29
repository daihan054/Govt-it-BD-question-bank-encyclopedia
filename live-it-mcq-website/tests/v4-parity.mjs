import { LS_KEY, ROUTES, clearIssues, flag, launch, newPage, openNew, option, reporter, settle, short, shutdown, wait } from './harness.mjs';
import { DESKTOP, PHONE, dataJson, h1Count, has, issues, openV4 } from './v4-kit.mjs';

/* v3 -> v4 parity: every user-facing v3 page (src/lib/v3paths.ts, the v3 and classic routes of routes.json) has a /v4 page
   that renders (not the v4 not-found screen) and shows the same key numbers for the same seeded state: counts, ticks,
   memorized tallies, job list order, search counts, weak rows, results. Both apps read the same store, so each row opens
   the v3 page, reads its values, opens the /v4 twin in the same browser context and compares.
   The Profile / Course / Admin screens (src/features/v4/account/me/**) may still be placeholders: their rows report SKIP
   (a warning), not a failure, while the v4 page shows the placeholder.
   Rows are numbered as the plan's parity inventory (P18..P57).
   Run: SITE_DIR=<build> PORT=8850 node tests/v4-parity.mjs [--row=P21,P27] [--phone] */

const R = reporter();
const ONLY = (option('row') || '').split(',').filter(Boolean);
const VIEW = flag('phone') ? PHONE : DESKTOP;
const SKIP = (name, why) => R.warn(`SKIP ${name}`, why);

const norm = s => String(s ?? '').replace(/[\u{1F300}-\u{1FAFF}\u2600-\u27BF]\uFE0F?/gu, '').replace(/\s+/g, ' ').trim();
const nums = s => (String(s ?? '').match(/-?\d+(?:\.\d+)?/g) || []).map(Number);
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const show = v => short(JSON.stringify(v), 220);
const eq = (name, a, b) => R.check(name, same(a, b), same(a, b) ? '' : `v3 ${show(a)} | v4 ${show(b)}`);
/* a virtualised list renders a window of rows: compare the rows both apps rendered */
const prefixEq = (name, a, b, min = 5) => {
  const n = Math.min(a.length, b.length);
  return R.check(name, n >= Math.min(min, a.length) && same(a.slice(0, n), b.slice(0, n)), `v3 ${a.length} rows, v4 ${b.length} rows; v3 ${show(a.slice(0, 4))} | v4 ${show(b.slice(0, 4))}`);
};

/* --- reading the page --- */
/* a [data-testid^=prefix] selector matches a tile's parts too (-title, -note, -status, ...): keep the tiles */
const PART = /-(status|title|note|text|summary|head|body|dot|fill|bg|card)$/;
const texts = (page, sel) => page.$$eval(sel, (l, part) => l.filter(e => !part || !new RegExp(part).test(e.getAttribute('data-testid') || ''))
  .map(e => (e.innerText || '').replace(/\s+/g, ' ').trim()), sel.includes('^=') ? PART.source : '');
const tid = id => `[data-testid="${id}"]`;
const textsOf = (page, id) => texts(page, tid(id));
/* FlashList recycles its cells, so DOM order is not screen order after a filter: read the rows top to bottom */
const rowsOnScreen = (page, id) => page.$$eval(tid(id), l => l.map(e => [e.getBoundingClientRect().top, (e.innerText || '').replace(/\s+/g, ' ').trim()])
  .sort((a, b) => a[0] - b[0]).map(x => x[1]));
const firstText = async (page, id) => (await textsOf(page, id))[0] ?? null;
const bodyText = page => page.evaluate(() => (document.querySelector('.v4 main, [data-testid="v4-page"]') || document.body).innerText);

/* a v3 Tile's state: done (✓ badge), its progress pill ('45%'), or none */
const v3Status = (page, sel) => page.$$eval(sel, (l, part) => l.filter(e => !new RegExp(part).test(e.getAttribute('data-testid') || '')).map(e => {
  if (e.querySelector('[data-testid="tile-badge"]')) return 'done';
  const p = e.querySelector('[data-testid="tile-progress"]');
  return p ? p.innerText.trim().replace(/\s/g, '') : 'none';
}), PART.source);
/* a v4 StatusBadge's state from its aria-label: 'Done', 'N % done', 'Not started' */
const v4Label = l => (l === 'Done' ? 'done' : /^(\d+) % done$/.test(l || '') ? l.replace(/^(\d+) % done$/, '$1%') : 'none');
const v4Status = (page, sel) => page.$$eval(sel, (l, part) => l.filter(e => !new RegExp(part).test(e.getAttribute('data-testid') || '')).map(e => {
  const b = e.querySelector('[role="img"][aria-label]');
  return b ? b.getAttribute('aria-label') : null;
}), PART.source).then(l => l.map(v4Label));
/* v3 shows a '0%' pill for a started tile with nothing right yet; the v4 badge shows 'Not started' there. Same number;
   the "started" hint is lost: warn, do not fail. */
function statusEq(name, a, b) {
  const soft = a.map(x => (x === '0%' ? 'none' : x));
  if (same(a, b)) return R.check(name, true);
  if (same(soft, b)) {
    R.check(name, true);
    const at = a.map((x, i) => (x === '0%' ? i : -1)).filter(i => i >= 0);
    return R.warn(`${name}: v3 marks ${at.length} started tile(s) "0%", v4 shows "Not started"`, `rows ${at.join(',')}`);
  }
  return eq(name, a, b);
}

/* the v4 page rendered its screen: the shell, no not-found, one H1, no errors */
async function v4Ok(page, label) {
  const nf = await has(page, 'v4-notfound');
  const ph = await has(page, 'v4-placeholder');
  const h1 = await h1Count(page);
  R.check(`${label}: the v4 page renders (shell, not the not-found screen, one H1)`, (await has(page, 'v4-shell')) && !nf && h1 === 1,
    `notfound ${nf}, h1 ${h1}`);
  return { placeholder: ph };
}

async function open3(page, path) {
  await openNew(page, path);
  await wait(500);
}
async function open4(page, path) {
  await openV4(page, path);
  await page.waitForSelector('[data-testid="v4-skeleton"]', { hidden: true, timeout: 15000 }).catch(() => {});
  await settle(page);
  await wait(400);
}
const crumbs = page => texts(page, '[data-testid="crumbs"] [data-testid="crumb"]');

/* the v4 twin of a v3 path (src/lib/v4paths.ts toV4; the same rule, written out for Node) */
const toV4 = p => {
  const [raw, q = ''] = p.split('?');
  const path = '/' + raw.replace(/^\/+|\/+$/g, '');
  const out = path === '/' || path === '/v3' ? '/v4' : path === '/study' ? '/v4/library' : '/v4' + path.replace(/^\/v3(?=\/|$)/, '');
  return out.slice(1) + (q ? '?' + q : '');
};

/* --- data, so the routes come from the built files and routes.json, nothing hard-coded per subject --- */
const ROUTE = name => ROUTES.find(r => r.name === name);
const JOBS = dataJson('jobs.json');
const jobList = Array.isArray(JOBS) ? JOBS : (JOBS.jobs || Object.values(JOBS));
const wJob = jobList.find(j => j && (Array.isArray(j.w) ? j.w.length : j.w));
const wJobName = wJob ? (wJob.name || wJob.n || wJob.title) : null;

async function setSettings(page, patch) {
  await page.evaluate((k, patch) => {
    const s = JSON.parse(localStorage.getItem(k) || '{}');
    s.settings = { ...(s.settings || {}), ...patch };
    localStorage.setItem(k, JSON.stringify(s));
  }, LS_KEY, patch);
}

/* --- the rows --- */
const ROWS = [];
const row = (id, title, fn, opts = {}) => ROWS.push({ id, title, fn, ...opts });

/* P0: every v3 page of routes.json (v3 group F, and every classic page that stays or redirects to a v3 page) has a /v4 twin
   that renders */
row('P0', 'every v3 route has a rendering v4 twin', async (page, ctx) => {
  const seen = new Set();
  for (const r of ROUTES) {
    if (r.group === 'V4' || r.direct === false) continue;
    const v3 = r.final !== undefined ? r.final : r.path;
    if (r.final === '' && r.path !== '') continue;
    if (seen.has(v3)) continue;
    seen.add(v3);
    const v4 = toV4(v3);
    const p2 = await ctx.fresh(r.seed);
    await open4(p2, v4);
    const nf = await has(p2, 'v4-notfound');
    const ph = await has(p2, 'v4-placeholder');
    if (ph) SKIP(`P0: /${v3} -> /${v4}`, 'placeholder (being built)');
    else R.check(`P0: /${v3} -> /${v4} renders`, (await has(p2, 'v4-shell')) && !nf && (await h1Count(p2)) === 1, `notfound ${nf}`);
    await p2.close();
  }
});

row('P12', 'breadcrumbs: same steps and labels', async page => {
  const paths = ['v3/mcq/care/c-programming/Pointers%20%26%20Memory%20Allocation', 'v3/mcq/read/ms-office/MS%20PowerPoint', 'v3/mcq/jobs',
    'v3/written/care/database/NoSQL%2C%20NewSQL%20%26%20Modern%20Databases', 'v3/written/read/database', 'v3/weak/written', 'results',
    ROUTE('result').path, ROUTE('wresult').path, 'search', 'handnotes', ROUTE('hn-petrobangla').path, ROUTE('sg').path, ROUTE('vv').path, 'study'];
  for (const p of paths) {
    await open3(page, p);
    const a = await crumbs(page);
    await open4(page, toV4(p));
    const b = await crumbs(page);
    eq(`P12: crumbs of /${p}`, a, b);
  }
});

row('P18', 'home: running exam cards', async (page, ctx) => {
  const p = await ctx.fresh(['snapshot', 'running', 'wrunning']);
  await open3(p, '');
  const a = [await has(p, 'v3-running'), await has(p, 'v3-wrunning')];
  await open4(p, 'v4');
  await v4Ok(p, 'P18 home');
  const b = [await has(p, 'v4-home-running'), await has(p, 'v4-home-wrunning')];
  eq('P18: running MCQ / written exam cards', a, b);
  const res = await p.$eval(tid('v4-home-running-resume'), e => e.getAttribute('href') || '').catch(() => '');
  R.check('P18: Resume opens /v4/exam', /\/v4\/exam$/.test(decodeURIComponent(res)), res);
  await p.close();
});

row('P19', 'home: tiles, counts and section ticks', async page => {
  await open3(page, '');
  const a = {
    history: nums(await firstText(page, 'v3-history-note')), hn: nums(await firstText(page, 'v3-hn-note')),
    sg: nums(await firstText(page, 'v3-sg-note')), vv: nums(await firstText(page, 'v3-vv-note')),
  };
  const ticks3 = {};
  for (const k of ['mcq-care', 'mcq-read', 'w-care', 'w-read']) ticks3[k] = (await v3Status(page, tid(`v3-${k}`)))[0];
  await open4(page, 'v4');
  await v4Ok(page, 'P19 home');
  const b = {
    history: nums(await firstText(page, 'v4-home-history')), hn: nums(await firstText(page, 'v4-home-hn')),
    sg: nums(await firstText(page, 'v4-home-sg')), vv: nums(await firstText(page, 'v4-home-vv')),
  };
  eq('P19: home counts (exam history, hand notes, suggestions, viva)', a, b);
  const ticks4 = {};
  for (const k of ['mcq-care', 'mcq-read', 'w-care', 'w-read']) ticks4[k] = (await v4Status(page, tid(`v4-home-${k}`)))[0];
  statusEq('P19: home section ticks (MCQ / written Subject Care and Reading mode)', Object.values(ticks3), Object.values(ticks4));
  for (const k of ['mcq-jobs', 'mcq-weak', 'w-jobs', 'w-weak', 'search']) {
    R.check(`P19: home has the ${k} tile`, await has(page, `v4-home-${k}`));
  }
});

row('P20', 'MCQ and written hubs', async page => {
  await open3(page, 'v3/mcq');
  const a = [];
  for (const k of ['care', 'read', 'jobs', 'weak']) a.push(await has(page, `hub-${k}`));
  await open4(page, 'v4/mcq');
  await v4Ok(page, 'P20 MCQ hub');
  const b = [];
  for (const k of ['care', 'read', 'jobs', 'weak']) b.push(await has(page, `hub-${k}`));
  eq('P20: MCQ hub sections (care, read, jobs, weak)', a, b);
  await open3(page, 'v3/written');
  const ids = ['v3w-care-tile', 'v3w-read-tile', 'v3w-jobs-tile', 'v3w-weak-tile'];
  const c = await Promise.all(ids.map(i => firstText(page, i).then(norm)));
  const t3 = [...await v3Status(page, tid('v3w-care-tile')), ...await v3Status(page, tid('v3w-read-tile'))];
  await open4(page, 'v4/written');
  await v4Ok(page, 'P20 written hub');
  const d = await Promise.all(ids.map(i => firstText(page, i).then(s => norm(s).replace(/\s*\d+%$/, ''))));
  eq('P20: written hub tiles', c.map(s => s.replace(/\s*\d+%$/, '')), d);
  const t4 = [...await v4Status(page, tid('v3w-care-tile')), ...await v4Status(page, tid('v3w-read-tile'))];
  statusEq('P20: written hub section ticks', t3, t4);
});

row('P21', 'MCQ Subject Care subjects: names, counts, ticks, progress', async page => {
  await open3(page, 'v3/mcq/care');
  const a = await textsOf(page, 'subject-tile');
  const s3 = await v3Status(page, tid('subject-tile'));
  const p3 = nums(await firstText(page, 'care-progress')).slice(0, 2);
  await open4(page, 'v4/mcq/care');
  await v4Ok(page, 'P21');
  const b = (await textsOf(page, 'subject-tile')).map(s => s.replace(/\s*\d+%$/, ''));
  eq('P21: subject tiles (names and question counts, in order)', a.map(s => s.replace(/\s*\d+%$/, '')), b);
  statusEq('P21: subject ticks', s3, await v4Status(page, tid('subject-tile')));
  eq('P21: "X / Y subjects complete"', p3, nums(await firstText(page, 'care-progress')).slice(0, 2));
});

row('P7', 'MCQ question source changes MCQ counts only, the same in both apps', async (page, ctx) => {
  const p = await ctx.fresh(['snapshot']);
  await open3(p, 'v3/mcq/care');
  const both = await textsOf(p, 'subject-tile');
  for (const src of ['previous', 'practice']) {
    await setSettings(p, { questionSource: src });
    await open3(p, 'v3/mcq/care');
    const a = await textsOf(p, 'subject-tile');
    await open3(p, 'v3/written/care');
    const wa = await textsOf(p, 'v3w-topic-database');
    await open4(p, 'v4/mcq/care');
    const b = await textsOf(p, 'subject-tile');
    R.check(`P7: the MCQ source "${src}" changes the MCQ counts`, !same(a, both), show(a.slice(0, 3)));
    eq(`P7: MCQ subject counts with the MCQ source "${src}"`, a.map(s => s.replace(/\s*\d+%$/, '')), b.map(s => s.replace(/\s*\d+%$/, '')));
    R.check(`P7: the MCQ source chip shows "${src}"`, new RegExp(src, 'i').test(await firstText(p, 'v4-src-mcq') || ''), await firstText(p, 'v4-src-mcq'));
    await open4(p, 'v4/written/care');
    eq(`P7: written counts ignore the MCQ source "${src}"`, wa.map(norm).map(s => s.replace(/\s*\d+%$/, '')), (await textsOf(p, 'v3w-topic-database')).map(norm).map(s => s.replace(/\s*\d+%$/, '')));
  }
  await p.close();
});

row('P9', 'written question source changes written reading counts only, the same in both apps', async (page, ctx) => {
  /* the written source filters reading mode (useWSubjectRows: Subject Care always counts every question) */
  const p = await ctx.fresh(['snapshot']);
  const strip = l => l.map(norm).map(s => s.replace(/\s*\d+%$/, '')).sort();
  await open3(p, 'v3/written/read');
  const both = await texts(p, '[data-testid^="v3w-topic-"]');
  for (const src of ['previous', 'practice']) {
    await setSettings(p, { wQuestionSource: src });
    await open3(p, 'v3/written/read');
    const a = await texts(p, '[data-testid^="v3w-topic-"]');
    await open3(p, 'v3/mcq/care');
    const ma = await textsOf(p, 'subject-tile');
    await open4(p, 'v4/written/read');
    const b = await texts(p, '[data-testid^="wr-topic-"]');
    R.check(`P9: the written source "${src}" changes the written reading counts`, !same(strip(a), strip(both)), show(a.slice(0, 3)));
    eq(`P9: written reading subject counts with the written source "${src}"`, strip(a), strip(b));
    R.check(`P9: the written source chip shows "${src}"`, new RegExp(src, 'i').test(await firstText(p, 'v4-src-written') || ''), await firstText(p, 'v4-src-written'));
    await open4(p, 'v4/mcq/care');
    eq(`P9: MCQ counts ignore the written source "${src}"`, strip(ma), strip(await textsOf(p, 'subject-tile')));
  }
  await p.close();
});

row('P22', 'MCQ subject page: subtopics, counts, ticks, coverage', async page => {
  for (const topic of ['c-programming', 'cloud-computing']) {
    await open3(page, `v3/mcq/care/${topic}`);
    const a = await textsOf(page, 'sub-tile');
    const all = norm(await firstText(page, 'tile-all'));
    const s3 = await v3Status(page, tid('sub-tile'));
    const p3 = nums(await firstText(page, 'topic-progress')).slice(0, 2);
    await open4(page, `v4/mcq/care/${topic}`);
    await v4Ok(page, `P22 ${topic}`);
    const strip = l => l.map(s => s.replace(/\s*\d+%$/, ''));
    eq(`P22: ${topic} subtopic tiles (names, counts, order)`, strip(a), strip(await textsOf(page, 'sub-tile')));
    eq(`P22: ${topic} "All questions" tile`, all.replace(/\s*\d+%$/, ''), norm(await firstText(page, 'tile-all')).replace(/\s*\d+%$/, ''));
    statusEq(`P22: ${topic} subtopic ticks`, s3, await v4Status(page, tid('sub-tile')));
    eq(`P22: ${topic} "x/y subtopics fully covered"`, p3, nums(await firstText(page, 'topic-progress')).slice(0, 2));
  }
});

async function questionsOf(page) {
  return page.$$eval('[data-testid^="q"]', l => l.filter(e => /^q\d+$/.test(e.getAttribute('data-testid'))).map(e => {
    const id = e.getAttribute('data-testid');
    const opts = [...e.querySelectorAll(`[data-testid^="${id}-opt"]`)].filter(o => /-opt\d+$/.test(o.getAttribute('data-testid')))
      .map(o => o.innerText.replace(/✓\s*Correct/g, '').replace(/\s+/g, ' ').trim());
    const head = (e.innerText || '').replace(/★/g, '').replace(/✓\s*Correct/g, '').replace(/\s+/g, ' ').trim().slice(0, 80);
    return { head, opts };
  }));
}

row('P24', 'practice page: questions, options, pager, coverage and history', async page => {
  const subs = ['v3/mcq/care/ms-office/MS%20PowerPoint', 'v3/mcq/care/cloud-computing/Cloud%20Service%20Models',
    'v3/mcq/care/c-programming/Pointers%20%26%20Memory%20Allocation'];
  for (const p of subs) {
    await open3(page, p);
    const a = await questionsOf(page);
    const pg3 = nums(await firstText(page, 'pageno'));
    const left3 = norm(await firstText(page, 'leftNote'));
    const cover3 = nums(await firstText(page, 'cover-label'));
    const del3 = await has(page, 'delScope');
    const ex3 = await has(page, 'asExam');
    await open4(page, toV4(p));
    await v4Ok(page, `P24 ${p}`);
    eq(`P24: ${p} questions and options, page 1`, a, await questionsOf(page));
    const pg4 = nums(await firstText(page, 'pageno')).slice(-2);
    R.check(`P24: ${p} pager "page / pages"`, same(pg3, pg4) || (pg3[1] === 1 && !pg4.length), `v3 ${show(pg3)} | v4 ${show(pg4)} (v4 hides a one-page pager)`);
    eq(`P26: ${p} left note`, left3, norm(await firstText(page, 'leftNote')));
    const cover4 = nums(await firstText(page, 'cover-meter') || await firstText(page, 'scopehist'));
    R.check(`P26: ${p} coverage numbers`, !cover3.length || same(cover3.slice(0, 2), cover4.slice(0, 2)) || cover3.every(n => cover4.includes(n)), `v3 ${show(cover3)} | v4 ${show(cover4)}`);
    eq(`P25/P26: ${p} "Take an exam" and "Delete exam history" present`, [ex3, del3], [await has(page, 'asExam'), await has(page, 'delScope') || await has(page, 'care-more')]);
  }
});

row('P27', 'MCQ reading mode: subjects, subject, subtopic, memorized tallies', async page => {
  await open3(page, 'v3/mcq/read');
  const a = await textsOf(page, 'subject-tile');
  const s3 = await v3Status(page, tid('subject-tile'));
  await open4(page, 'v4/mcq/read');
  await v4Ok(page, 'P27 read subjects');
  const strip = l => l.map(s => s.replace(/\s*\d+%$/, ''));
  eq('P27: reading subject rows (names, counts, order)', strip(a), strip(await textsOf(page, 'subject-row')));
  statusEq('P27: reading subject ticks (memorized)', s3, await v4Status(page, tid('subject-row')));
  await open3(page, 'v3/mcq/read/ms-office');
  const subs = await textsOf(page, 'sub-tile');
  const all = norm(await firstText(page, 'tile-all'));
  const ss3 = await v3Status(page, tid('sub-tile'));
  const tp3 = nums(await firstText(page, 'topic-progress'));
  await open4(page, 'v4/mcq/read/ms-office');
  await v4Ok(page, 'P27 read subject');
  eq('P27: reading subtopic rows', strip(subs), strip(await textsOf(page, 'sub-row')));
  eq('P27: reading "All questions" row', all, norm(await firstText(page, 'row-all')));
  statusEq('P27: reading subtopic ticks', ss3, await v4Status(page, tid('sub-row')));
  eq('P27: "x/y subtopics memorized · a/b questions"', tp3, nums(await firstText(page, 'topic-progress')));
  const sub = 'v3/mcq/read/ms-office/MS%20PowerPoint';
  await open3(page, sub);
  const q3 = await questionsOf(page);
  const rc3 = norm(await firstText(page, 'read-count'));
  const tags3 = (await textsOf(page, 'exam-tag')).map(norm);
  const mc3 = nums(await firstText(page, 'memo-count'));
  const ex3 = (await textsOf(page, 'expl-details')).length;
  await open4(page, toV4(sub));
  await v4Ok(page, 'P27 read subtopic');
  eq('P27: reading questions and options', q3, await questionsOf(page));
  eq('P27: read-count line', rc3, norm(await firstText(page, 'read-count')));
  eq('P27: exam tags', tags3, (await textsOf(page, 'exam-tag')).map(norm));
  eq('P27: explanation folds', ex3, (await textsOf(page, 'expl-details')).length);
  eq('P28: "x / y memorized"', mc3, nums(await firstText(page, 'memo-count')).slice(0, 2));
});

/* the memorized mark is one store: marking in v3 shows in v4 and back, with the same tallies at every tree level */
row('P28', 'memorized (MCQ): one store, same tallies in both apps', async (page, ctx) => {
  const p = await ctx.fresh(['snapshot']);
  const sub = 'v3/mcq/read/ms-office/MS%20PowerPoint';
  await open3(p, sub);
  await p.$eval(tid('memo-0'), e => e.click());
  await wait(400);
  const mc3 = nums(await firstText(p, 'memo-count'));
  await open4(p, toV4(sub));
  const mc4 = nums(await firstText(p, 'memo-count')).slice(0, 2);
  eq('P28: marked in v3, v4 shows the same "x / y memorized"', mc3, mc4);
  R.check('P28: the v4 toggle is on for that question', (await p.$eval(tid('memo-0'), e => e.getAttribute('aria-checked')).catch(() => null)) === 'true');
  for (let i = 1; await has(p, `memo-${i}`); i++) {
    await p.$eval(tid(`memo-${i}`), e => e.click());
    await wait(250);
  }
  const all4 = nums(await firstText(p, 'memo-count')).slice(0, 2);
  R.check('P28: every question marked in v4', all4.length === 2 && all4[0] === all4[1], show(all4));
  await open3(p, 'v3/mcq/read/ms-office');
  const tp3 = nums(await firstText(p, 'topic-progress'));
  const ss3 = await v3Status(p, tid('sub-tile'));
  await open4(p, 'v4/mcq/read/ms-office');
  eq('P28: subject roll-up after marking a whole subtopic', tp3, nums(await firstText(p, 'topic-progress')));
  statusEq('P28: subtopic ticks after marking', ss3, await v4Status(p, tid('sub-row')));
  R.check('P28: the marked subtopic is ✓ in both', ss3.includes('done') && (await v4Status(p, tid('sub-row'))).includes('done'), show(ss3));
  await p.close();
});

row('P29', 'job solutions: order per sort, search filter', async page => {
  for (const kind of ['mcq', 'written']) {
    for (const sort of ['', '?sort=old', '?sort=added']) {
      const p = `v3/${kind}/jobs${sort}`;
      await open3(page, p);
      const a = await rowsOnScreen(page, 'job-row');
      await open4(page, toV4(p));
      await v4Ok(page, `P29 ${p}`);
      prefixEq(`P29: /${p} rows (names and counts) in the same order`, a, await rowsOnScreen(page, 'job-row'));
    }
    const q = 'BPSC';
    await open3(page, `v3/${kind}/jobs`);
    await page.type(tid('find'), q);
    await wait(600);
    const a = await rowsOnScreen(page, 'job-row');
    await open4(page, `v4/${kind}/jobs`);
    await page.type(tid('find'), q);
    await wait(600);
    prefixEq(`P29: ${kind} jobs filtered by "${q}"`, a, await rowsOnScreen(page, 'job-row'), 1);
  }
});

row('P30', 'job pages (MCQ and written)', async page => {
  const mcq = ROUTE('job').final;
  await open3(page, mcq);
  const a = await questionsOf(page);
  const pg3 = nums(await firstText(page, 'pageno'));
  await open4(page, toV4(mcq));
  await v4Ok(page, 'P30 MCQ job');
  eq('P30: MCQ job page questions, page 1', a, await questionsOf(page));
  eq('P30: MCQ job pager', pg3, nums(await firstText(page, 'pageno')).slice(-2));
  if (!wJobName) return R.warn('P41: no written job in jobs.json');
  const wp = `v3/written/job/${encodeURIComponent(wJobName)}`;
  await open3(page, wp);
  const w3 = (await texts(page, '[data-testid^="wr-q"]')).map(norm).map(q => q.slice(0, 120));
  await open4(page, toV4(wp));
  await v4Ok(page, 'P41 written job');
  eq(`P41: written job "${wJobName}" questions`, w3, (await texts(page, '[data-testid^="wr-q"]')).map(norm).map(q => q.slice(0, 120)));
});

row('P31', 'MCQ exam: title, count, navigator, timer', async (page, ctx) => {
  const p = await ctx.fresh(['snapshot', 'running']);
  await open3(p, 'exam');
  const title3 = norm((await firstText(p, 'exam-head')) || '').replace(/\s*\d+:\d+(:\d+)?$/, '');
  const n3 = nums(await firstText(p, 'count'));
  const nav3 = (await textsOf(p, 'qnav'))[0];
  const qs3 = await questionsOf(p);
  await open4(p, 'v4/exam');
  await v4Ok(p, 'P31');
  eq('P31: exam title', title3, norm(await firstText(p, 'exam-head')).replace(/\s*\d+:\d+(:\d+)?$/, ''));
  eq('P31: "answered / total"', n3, nums(await firstText(p, 'count')));
  eq('P31: question navigator', norm(nav3), norm((await textsOf(p, 'qnav'))[0]));
  eq('P31: questions and options', qs3.map(q => q.opts), (await questionsOf(p)).map(q => q.opts));
  R.check('P31: timer, submit and cancel present', await has(p, 'timer') && await has(p, 'submit') && await has(p, 'cancel'));
  await p.close();
});

row('P33', 'MCQ result: score, stats, target, retry, topics, review', async page => {
  const r = ROUTE('result').path;
  await open3(page, r);
  const stats3 = (await textsOf(page, 'stat-value')).map(norm);
  const target3 = norm(await firstText(page, 'target'));
  const retry3 = norm(await firstText(page, 'retry'));
  const left3 = norm(await firstText(page, 'leftNote'));
  const topics3 = nums((await texts(page, '[data-testid="table"]')).join(' '));
  const expl3 = (await textsOf(page, 'expl-btn')).length;
  await open4(page, toV4(r));
  await v4Ok(page, 'P33');
  const stats4 = [await firstText(page, 'res-score'), ...await Promise.all(['correct', 'wrong', 'skipped', 'time'].map(k => firstText(page, `stat-${k}`)))]
    .map(s => norm(s).replace(/\s*(Correct|Wrong|Skipped|Time)$/, ''));
  eq('P33: score, correct, wrong, skipped, time', stats3, stats4);
  eq('P33: target line', target3, norm(await firstText(page, 'target')));
  eq('P33: retry button', retry3, norm(await firstText(page, 'retry')));
  eq('P33: left note', left3, norm(await firstText(page, 'leftNote')));
  eq('P33: topic table numbers', topics3, nums(await firstText(page, 'res-topics')));
  eq('P33: review cards (all filter)', expl3, (await textsOf(page, 'expl-btn')).length);
});

row('P34', 'exam history: rows, weakest topics', async page => {
  await open3(page, 'results');
  const rows3 = (await textsOf(page, 'hist-row')).map(s => norm(s.replace(/\s*Delete$/, '')));
  const weak3 = (await page.$$eval('[data-testid="table"] tr, [data-testid="table"] [role="row"]', l => l.map(e => e.innerText))).map(nums).filter(n => n.length);
  const weakAll3 = nums((await textsOf(page, 'table')).join(' '));
  await open4(page, 'v4/results');
  await v4Ok(page, 'P34');
  const rows4 = (await textsOf(page, 'hist-row')).map(s => norm(s.replace(/\s*Delete$/, '')));
  eq('P34: history rows (title, date, score)', rows3, rows4);
  const w4 = nums((await textsOf(page, 'weak-row')).join(' '));
  R.check('P34: weakest topics, same numbers', weakAll3.length > 0 && same([...weakAll3].sort(), [...w4].sort()), `v3 ${show(weakAll3)} | v4 ${show(w4)} (${weak3.length} rows)`);
  eq('P34: a Delete per row', (await textsOf(page, 'del')).length >= rows4.length, true);
});

row('P35', 'written Subject Care: subjects, subject, subtopic', async page => {
  const strip = l => l.map(norm).map(s => s.replace(/\s*\d+%$/, ''));
  await open3(page, 'v3/written/care');
  const sel = '[data-testid^="v3w-topic-"]';
  const a = await texts(page, sel);
  const s3 = await v3Status(page, sel);
  const p3 = nums(await firstText(page, 'care-progress')).slice(0, 2);
  await open4(page, 'v4/written/care');
  await v4Ok(page, 'P35 subjects');
  eq('P35: written subject tiles (names, counts, "got N right")', strip(a).sort(), strip(await texts(page, sel)).sort());
  const ids = await page.$$eval(sel, (l, part) => l.map(e => e.getAttribute('data-testid')).filter(i => !new RegExp(part).test(i)), PART.source);
  const s4 = await v4Status(page, sel);
  const by4 = Object.fromEntries(ids.map((k, i) => [k, s4[i]]));
  await open3(page, 'v3/written/care');
  const ids3 = await page.$$eval(sel, (l, part) => l.map(e => e.getAttribute('data-testid')).filter(i => !new RegExp(part).test(i)), PART.source);
  statusEq('P38: written subject ticks', s3, ids3.map(k => by4[k]));
  eq('P35: "X / Y subjects complete"', p3, (await (async () => { await open4(page, 'v4/written/care'); return nums(await firstText(page, 'care-progress')).slice(0, 2); })()));
  await open3(page, 'v3/written/care/database');
  const subs3 = await texts(page, '[data-testid^="v3w-sub-"]');
  const ss3 = await v3Status(page, '[data-testid^="v3w-sub-"]');
  await open4(page, 'v4/written/care/database');
  await v4Ok(page, 'P35 subject');
  eq('P35: written subtopic tiles', strip(subs3), strip(await texts(page, '[data-testid^="v3w-sub-"]')));
  statusEq('P38: written subtopic ticks', ss3, await v4Status(page, '[data-testid^="v3w-sub-"]'));
  const sub = ROUTE('v3-w-care-sub').path;
  await open3(page, sub);
  const cov3 = nums(await firstText(page, 'cover-label') || await firstText(page, 'v3w-cover'));
  const ex3 = (await textsOf(page, 'wexams')).map(norm);
  const q3 = (await texts(page, '[data-testid^="wq"]')).filter(Boolean).length;
  const has3 = [await has(page, 'v3w-exam'), await has(page, 'v3w-read')];
  await open4(page, toV4(sub));
  await v4Ok(page, 'P36 subtopic');
  eq('P36: "got x/y right"', cov3.slice(-2), nums(await firstText(page, 'v3w-meter') || await firstText(page, 'v3w-cover')).slice(-2));
  eq('P36: exam tags', ex3, (await textsOf(page, 'wexams')).map(norm));
  eq('P36: take-exam and reading links', has3, [await has(page, 'v3w-exam'), await has(page, 'v3w-read')]);
  R.check('P37: one "Write and check" per question', (await texts(page, '[data-testid^="wans"]')).filter(s => /Write and check/.test(s)).length >= 1
    && q3 > 0, `v3 ${q3} question nodes`);
});

row('P39', 'written reading mode: subjects, subject, subtopic, memorized', async page => {
  const strip = l => l.map(norm).map(s => s.replace(/\s*\d+%$/, ''));
  await open3(page, 'v3/written/read');
  const a = await texts(page, '[data-testid^="v3w-topic-"]');
  const s3 = await v3Status(page, '[data-testid^="v3w-topic-"]');
  const rp3 = nums(await firstText(page, 'read-progress'));
  await open4(page, 'v4/written/read');
  await v4Ok(page, 'P39 subjects');
  const sel4 = '[data-testid^="wr-topic-"]';
  eq('P39: written reading subject rows', strip(a).sort(), strip(await texts(page, sel4)).sort());
  const t4 = await v4Status(page, sel4);
  R.check('P40: written reading subject ticks (same multiset)', same([...s3.map(x => (x === '0%' ? 'none' : x))].sort(), [...t4].sort()), `v3 ${show(s3)} | v4 ${show(t4)}`);
  eq('P39: "x / y subjects memorized"', rp3, nums(await firstText(page, 'read-progress')));
  await open3(page, 'v3/written/read/database');
  const subs3 = await texts(page, '[data-testid^="v3w-sub-"]');
  await open4(page, 'v4/written/read/database');
  await v4Ok(page, 'P39 subject');
  eq('P39: written reading subtopic rows', strip(subs3), strip(await texts(page, '[data-testid^="wr-sub-"]')));
  const sub = ROUTE('v3-w-read-sub').path;
  await open3(page, sub);
  const mc3 = nums(await firstText(page, 'memo-count'));
  const tags3 = (await textsOf(page, 'wr-exam')).map(norm);
  const q3 = (await texts(page, '[data-testid^="wr-q"]')).map(norm).map(q => q.slice(0, 120));
  await open4(page, toV4(sub));
  await v4Ok(page, 'P39 subtopic');
  eq('P40: "x / y memorized"', mc3, nums(await firstText(page, 'memo-count')).slice(0, 2));
  eq('P39: exam tags', tags3, (await textsOf(page, 'wr-exam')).map(norm));
  eq('P39: questions', q3, (await texts(page, '[data-testid^="wr-q"]')).map(norm).map(q => q.slice(0, 120)));
});

row('P40', 'memorized (written): one store, same tallies', async (page, ctx) => {
  const p = await ctx.fresh(['snapshot']);
  const sub = ROUTE('v3-w-read-sub').path;
  await open4(p, toV4(sub));
  await p.$eval(tid('wr-memo0'), e => e.click());
  await wait(400);
  const mc4 = nums(await firstText(p, 'memo-count')).slice(0, 2);
  await open3(p, sub);
  eq('P40: marked in v4, v3 shows the same "x / y memorized"', nums(await firstText(p, 'memo-count')), mc4);
  await p.close();
});

row('P42', 'written exam paper: title, questions, marks, timer', async (page, ctx) => {
  const p = await ctx.fresh(['snapshot', 'wrunning']);
  await open3(p, 'v3/written/exam');
  const title3 = norm(await firstText(p, 'exam-head')).replace(/\s*\d+:\d+(:\d+)?$/, '');
  const paper3 = norm(await firstText(p, 'v3x-paper'));
  const n3 = nums((await firstText(p, 'bar')) || '')[0];
  const marks3 = (paper3.match(/Full marks \d+[^.]*?\d+ marks each/) || [''])[0];
  await open4(p, 'v4/written/exam');
  await v4Ok(p, 'P42');
  eq('P42: exam title', title3, norm(await firstText(p, 'exam-head')).replace(/\s*\d+:\d+(:\d+)?$/, ''));
  eq('P42: number of questions', n3, nums(await firstText(p, 'count')).slice(-1)[0]);
  const body4 = norm(await bodyText(p));
  R.check('P42: full marks, time and marks per question shown', !marks3 || body4.includes(marks3) || nums(marks3).every(n => nums(body4).includes(n)), marks3);
  R.check('P42: privacy note, timer, submit, cancel', await has(p, 'v3x-privacy') && await has(p, 'timer') && await has(p, 'submit') && await has(p, 'cancel'));
  await p.close();
});

row('P45', 'written result: marks, analysis, topics, questions', async page => {
  const r = ROUTE('wresult').path;
  await open3(page, r);
  const an3 = norm(await firstText(page, 'wres-analysis'));
  const top3 = nums(await firstText(page, 'wres-topics'));
  const qs3 = nums(await firstText(page, 'wres-qs'));
  const tiles3 = (await textsOf(page, 'stattiles')).map(norm);
  await open4(page, toV4(r));
  await v4Ok(page, 'P45');
  eq('P45: paper analysis', an3, norm(await firstText(page, 'wres-analysis')));
  const top4 = nums(await firstText(page, 'wres-topics'));
  R.check('P45: by-topic marks', top3.length > 0 && top3.every(n => top4.includes(n)), `v3 ${show(top3)} | v4 ${show(top4)}`);
  const qs4 = nums(await firstText(page, 'wres-qs'));
  R.check('P45: by-question marks', qs3.length > 0 && qs3.every(n => qs4.includes(n)), `v3 ${show(qs3)} | v4 ${show(qs4)}`);
  eq('P45: total marks', nums(tiles3[0]).slice(0, 2), nums(await firstText(page, 'wtot')));
  const t4 = norm(await firstText(page, 'v4x-tiles'));
  eq('P45: score / good / partial / missed / time tiles', nums(tiles3[0]).slice(2), nums(t4));
});

row('P46', 'search: scope line and hit counts', async page => {
  await open3(page, 'search');
  const scope3 = nums(await page.evaluate(() => (document.body.innerText.match(/Searches \d+ MCQ and \d+ written questions\./) || [''])[0]));
  await open4(page, 'v4/search');
  await v4Ok(page, 'P46');
  eq('P46: "Searches N MCQ and M written questions"', scope3, nums(await firstText(page, 'search-scope')));
  for (const q of ['TCP', 'normalization']) {
    await open3(page, 'search');
    await page.type(tid('find'), q);
    await page.$eval(tid('go'), e => e.click());
    await wait(1200);
    const a = (await page.evaluate(() => (document.body.innerText.match(/MCQ (\d+), written (\d+)/) || []).slice(1).map(Number)));
    await open4(page, 'v4/search');
    await page.type(tid('find'), q);
    await page.$eval(tid('go'), e => e.click());
    await page.waitForSelector(tid('search-sum'), { timeout: 10000 }).catch(() => {});
    await wait(600);
    eq(`P46: hit counts for "${q}" (MCQ, written)`, a, nums(await firstText(page, 'search-sum')));
  }
});

row('P47', 'profile: stats', async page => {
  await open3(page, 'profile');
  const s3 = (await textsOf(page, 'stat')).map(norm);
  await open4(page, 'v4/profile');
  const { placeholder } = await v4Ok(page, 'P47');
  if (placeholder) return SKIP('P47: profile stats', 'v4 Profile is a placeholder (agent A2)');
  eq('P47: profile stats (12 tiles)', s3.map(nums), (await textsOf(page, 'stat')).map(norm).map(nums));
  R.check('P47: name field and sign-in', await has(page, 'pname') && (await has(page, 'ptoggle') || await has(page, 'login')));
});

row('P48', 'weakness analyzer: rows, numbers, order, retake', async page => {
  for (const kind of ['mcq', 'written']) {
    const p = `v3/weak/${kind}`;
    await open3(page, p);
    const a = {
      titles: (await textsOf(page, 'weak-title')).map(norm), nums: (await textsOf(page, 'weak-nums')).map(norm),
      pct: await textsOf(page, 'weak-pct'), retake: await textsOf(page, 'weak-retake'), empty: await has(page, 'weak-empty'),
    };
    await open4(page, toV4(p));
    await v4Ok(page, `P48 ${kind}`);
    const b = {
      titles: (await textsOf(page, 'weak-title')).map(norm), nums: (await textsOf(page, 'weak-nums')).map(norm),
      pct: await textsOf(page, 'weak-pct'), retake: await textsOf(page, 'weak-retake'), empty: await has(page, 'weak-empty'),
    };
    eq(`P48: ${kind} weak list (titles, numbers, %, retake, empty state)`, a, b);
  }
});

row('P49', 'course: lock states and lessons', async (page, ctx) => {
  for (const [fake, ids] of [['none', ['course-request', 'course-lock-none']], ['requested', ['course-lock-requested', 'course-cancel']], ['granted', ['cside', 'cprog']]]) {
    const p = await ctx.fresh(['snapshot'], fake);
    await open3(p, 'course/3');
    const a = await Promise.all(ids.map(i => has(p, i)));
    const prog3 = nums(await firstText(p, 'cprog'));
    const sec3 = (await textsOf(p, 'csection')).length;
    await open4(p, 'v4/course/3');
    const { placeholder } = await v4Ok(p, `P49 ${fake}`);
    if (placeholder) SKIP(`P49/P50: course (${fake})`, 'v4 Course is a placeholder (agent A2)');
    else {
      eq(`P49: course ${fake}: ${ids.join(', ')}`, a, await Promise.all(ids.map(i => has(p, i))));
      if (fake === 'granted') {
        eq('P50: course progress numbers', prog3, nums(await firstText(p, 'cprog')));
        eq('P50: course sections', sec3, (await textsOf(p, 'csection')).length);
      }
    }
    await p.close();
  }
});

row('P51', 'admin', async (page, ctx) => {
  const p = await ctx.fresh(['snapshot'], 'admin');
  await open3(p, 'admin');
  const a = await has(p, 'admin-requests');
  await open4(p, 'v4/admin');
  const { placeholder } = await v4Ok(p, 'P51');
  if (placeholder) SKIP('P51: admin screen', 'v4 Admin is a placeholder (agent A2)');
  else eq('P51: admin request list', a, await has(p, 'admin-requests'));
  await p.close();
  const q = await ctx.fresh(['snapshot']);
  await open4(q, 'v4/admin');
  const ph = await has(q, 'v4-placeholder');
  if (ph) SKIP('P51: non-admin sees no admin screen', 'v4 Admin is a placeholder (agent A2)');
  else R.check('P51: a non-admin does not get the admin list', !(await has(q, 'admin-requests')));
  await q.close();
});

row('P52', 'library: study hub, hand notes, suggestions, viva, documents', async page => {
  await open3(page, 'study');
  const st3 = (await texts(page, '[data-testid^="study-"]')).map(norm);
  await open4(page, 'v4/library');
  await v4Ok(page, 'P52 library');
  eq('P52: study hub tiles and counts', st3, (await texts(page, '[data-testid^="study-"]')).map(norm));
  for (const [p, ids] of [['handnotes', ['hn-doc']], ['suggestions', ['sg-doc']], ['viva', ['vv-doc']]]) {
    await open3(page, p);
    const a = await Promise.all(ids.map(i => textsOf(page, i).then(l => l.map(norm))));
    const groups3 = p === 'handnotes' ? (await texts(page, '[data-testid^="hn-group-"]')).length : 0;
    await open4(page, toV4(p));
    await v4Ok(page, `P52 ${p}`);
    eq(`P52: /${p} documents (titles and counts, in order)`, a, await Promise.all(ids.map(i => textsOf(page, i).then(l => l.map(norm)))));
    if (p === 'handnotes') eq('P52: hand-note groups', groups3, (await texts(page, '[data-testid^="hn-group-"]')).length);
  }
  for (const name of ['hn-petrobangla', 'hn-focus', 'sg', 'vv']) {
    const p = ROUTE(name).path;
    await open3(page, p);
    const body3 = norm((await textsOf(page, 'doc-body')).join(' ')).slice(0, 400);
    const imgs3 = await page.$$eval('[data-testid="gallery"] img', l => l.length);
    await open4(page, toV4(p));
    await v4Ok(page, `P52 ${name}`);
    eq(`P52: /${p} document text`, body3, norm((await textsOf(page, 'doc-body')).join(' ')).slice(0, 400));
    eq(`P53: /${p} gallery images`, imgs3, await page.$$eval('[data-testid="gallery"] img', l => l.length));
  }
});

/* --- run --- */
const browser = await launch();
const opened = [];
const ctx = {
  async fresh(seed = ['snapshot'], course) {
    const p = await newPage(browser, { seed, course, ...VIEW });
    opened.push(p);
    return p;
  },
};
try {
  for (const r of ROWS) {
    if (ONLY.length && !ONLY.includes(r.id)) continue;
    console.log(`\n== ${r.id}: ${r.title}`);
    const page = await ctx.fresh(['snapshot']);
    try {
      await r.fn(page, ctx);
    } catch (e) {
      R.check(`${r.id}: ran without a test error`, false, short(e && e.stack || e, 400));
    }
    const bad = issues(page);
    R.check(`${r.id}: no page errors or failed requests`, !bad.length, short(bad.join(' | '), 300));
    clearIssues(page);
    await page.close();
  }
} finally {
  for (const p of opened) await p.close().catch(() => {});
  await shutdown(browser);
}
process.exitCode = R.done('v4 parity') ? 1 : 0;
