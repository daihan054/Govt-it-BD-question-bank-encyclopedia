import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { siteDir } from './server.mjs';
import { LS_KEY, SNAPSHOT, launch, newPage, noNativeDialogs, openNew, reporter, short, shutdown, wait } from './harness.mjs';
import {
  DESKTOP, PHONE, contrast, count, focusRing, h1Count, has, isDarkUi, issues, noHScroll, openV4, pathOf, tapTargets, textOf,
} from './v4-kit.mjs';

/* v4 agent A2: the Me tab (/v4/profile), the course with its lock (/v4/course[/<n>]) and the admin page (/v4/admin).
   Parity with the v3 pages on the same seed and course fake: the 12 profile stats, the account card, the rating with its rank ladder, every lock state, the
   lessons (player, Previous / Done / Next, the class list, practice chips) and the admin gate. Under each question-source
   setting the profile's accuracy, bank cover and topics mastered and the course's practice chips count only that source.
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
    if (view === 'desktop') {
      for (const width of [1024, 1280, 1525, 1920]) {
        await p.setViewport({ width, height: vp.height });
        await wait(300);
        const box = await p.evaluate(() => {
          const area = document.querySelector('[data-testid="v4-page"]').getBoundingClientRect().width;
          const s = document.querySelector('[data-testid="profile-stats"]').getBoundingClientRect();
          const l = [...document.querySelectorAll('[data-testid="stat"], [data-testid="me-links"] > *, [data-testid="account-card"], [data-testid="local-name"]')].map(e => e.getBoundingClientRect());
          return { area, width: s.width, out: l.filter(r => r.right > s.right + 1 || r.left < s.left - 1).length };
        });
        R.check(`profile desktop ${width}: the content fills the page up to 1072 px and nothing runs out of it`,
          !box.out && box.width <= 1073 && box.width >= Math.min(box.area, 1120) - 48 - 20, JSON.stringify(box));
      }
      await p.setViewport(vp);
      await wait(300);
    }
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

const DATA = join(siteDir(), 'data');
const json = f => JSON.parse(readFileSync(join(DATA, f), 'utf8'));
const SOURCES = ['both', 'previous', 'practice'];
const visOf = src => (src === 'previous' ? [0] : src === 'practice' ? [1] : [0, 1]);
const stateWith = (settings, practice = [], bookmarks = []) => JSON.stringify({
  results: [], practice, written: [], writtenResults: [], drafts: {}, bookmarks, settings, course: {},
});

async function seeded(browser, vp, st, course) {
  const p = await newPage(browser, { ...vp, course });
  await p.evaluateOnNewDocument((k, v) => {
    try {
      if (!sessionStorage.getItem('__a2src')) {
        sessionStorage.setItem('__a2src', '1');
        localStorage.setItem(k, v);
      }
    } catch { /* storage blocked */ }
  }, LS_KEY, st);
  return p;
}

/* the Rating section: the numbers agree with each other and with the ladder, which shows all 11 ranks, the highest first */
const RANK_KEYS = ['tourist', 'lgm', 'igm', 'gm', 'im', 'master', 'cm', 'expert', 'specialist', 'pupil', 'newbie'];
const ladder = p => p.$$eval('[data-testid^="rank-row-"]', l => l.map(e => ({
  key: e.getAttribute('data-testid').slice(9), state: e.getAttribute('data-state'), current: e.getAttribute('aria-current'),
  icon: !!e.querySelector('[data-testid="rank-icon"]'), text: e.innerText.replace(/\s+/g, ' '),
})));
const RATING_TEXT = ['[data-testid="acct-rank"] [dir="auto"]', '[data-testid="profile-rating"] [dir="auto"]:not([data-testid="rating-start-btn"] *)'];

/* six full scores on new questions, one a day: a rating well past the first ranks */
function strongState() {
  const st = JSON.parse(SNAPSHOT);
  const base = st.results.find(r => r.answers.length);
  const results = Array.from({ length: 6 }, (_, k) => ({
    ...base, file: `rank-${k}.json`, submitted_at: new Date(Date.now() - (6 - k) * 86400000).toISOString(), score: base.max_score,
    answers: Array.from({ length: 40 }, (_, i) => ({ ...base.answers[0], id: `rank-${k}-${i}`, status: 'correct' })),
  }));
  return JSON.stringify({ ...st, results, writtenResults: [] });
}

async function rating(browser) {
  for (const [view, vp] of VIEWS) {
    const p = await newPage(browser, { seed: ['snapshot'], ...vp });
    await openV4(p, 'profile');
    await p.waitForSelector('[data-testid="rank-ladder"]', { timeout: 15000 }).catch(() => {});
    const rows = await ladder(p);
    R.check(`rating ${view}: 11 ranks, the highest at the top, each with its crest and range`,
      rows.map(r => r.key).join() === RANK_KEYS.join() && rows.every(r => r.icon && /\d+ (to \d+|and up)/.test(r.text)), short(JSON.stringify(rows), 300));
    const here = rows.filter(r => r.state === 'here');
    const value = Number(await textOf(p, 'acct-rating')), peak = Number(await textOf(p, 'acct-peak'));
    const [, from, to] = (here[0]?.text.match(/(\d+) to (\d+)/) || []).map(Number);
    R.check(`rating ${view}: one current rank, "You are here", and the rating lies in its range`,
      here.length === 1 && here[0].current === 'true' && /You are here/.test(here[0].text) && value >= from && value <= to, `${value} in ${here[0]?.text}`);
    R.check(`rating ${view}: the points to the next rank are right`,
      !!here[0]?.text.includes(` ${to + 1 - value} point`) && String(await textOf(p, 'acct-next')).startsWith(`${to + 1 - value} point`), `${await textOf(p, 'acct-next')} / ${here[0]?.text}`);
    R.check(`rating ${view}: the peak is not below the rating`, value > 0 && peak >= value, `${peak} vs ${value}`);
    R.check(`rating ${view}: the graph and the rank by the name are there`, await has(p, 'rating-graph') && await has(p, 'acct-rank'));
    const order = await p.evaluate(() => ['account-card', 'profile-rating', 'profile-stats'].map(id => document.querySelector(`[data-testid="${id}"]`)?.getBoundingClientRect().top));
    R.check(`rating ${view}: the section is between the account card and the stats`, order[0] < order[1] && order[1] < order[2], order.join());
    R.check(`rating ${view}: "How the rating works" starts closed`, await has(p, 'rating-how') && !(await has(p, 'rating-how-body')));
    await p.$eval('[data-testid="rating-how-head"]', e => e.click());
    await p.waitForSelector('[data-testid="rating-how-body"]', { timeout: 5000 }).catch(() => {});
    R.check(`rating ${view}: it opens and tells of the expected score and the streak`, /expected[\s\S]*30%/.test(String(await textOf(p, 'rating-how-body'))));
    for (const width of view === 'phone' ? [390] : [1024, 1280, 1920]) {
      if (view === 'desktop') { await p.setViewport({ width, height: vp.height }); await wait(300); }
      const box = await p.evaluate(() => {
        const q = id => document.querySelector(`[data-testid="${id}"]`).getBoundingClientRect();
        const s = q('profile-rating'), n = q('rating-now'), l = q('rank-ladder');
        const out = [...document.querySelectorAll('[data-testid="profile-rating"] *')].filter(e => {
          const b = e.getBoundingClientRect();
          return !e.closest('svg') && b.width && (b.right > s.right + 1 || b.left < s.left - 1);
        }).length;
        return { out, beside: l.left >= n.right && Math.abs(l.top - n.top) < 2, under: l.top >= n.bottom };
      });
      R.check(`rating ${view} ${width}: graph and ladder ${width >= 1280 ? 'side by side' : 'stacked'}, nothing outside the section`,
        !box.out && (width >= 1280 ? box.beside : box.under) && await noHScroll(p), JSON.stringify(box));
    }
    const small = await tapTargets(p);
    R.check(`rating ${view}: tap targets are at least 44x44 with the rules open`, !small.length, small.join(', '));
    const bad = await contrast(p, RATING_TEXT);
    R.check(`rating ${view}: text contrast passes AA, future ranks too`, !bad.length, bad.join(' ; '));
    ok(`rating ${view}: no errors`, p);
    await p.close();
  }

  const s = await seeded(browser, PHONE, strongState());
  await openV4(s, 'profile');
  await s.waitForSelector('[data-testid="rank-ladder"]', { timeout: 15000 }).catch(() => {});
  const up = await ladder(s);
  const at = up.findIndex(r => r.state === 'here');
  R.check('rating after six full scores: past the first rank, every rank under it reached, every rank above it ahead',
    at >= 0 && at < up.length - 1 && up.slice(at + 1).every(r => r.state === 'reached') && up.slice(0, at).every(r => r.state === 'ahead'), up.map(r => r.state).join());
  ok('rating after six full scores: no errors', s);
  await s.close();

  const d = await newPage(browser, { seed: ['snapshot', 'dark'], ...PHONE });
  await openV4(d, 'profile');
  await d.waitForSelector('[data-testid="rank-ladder"]', { timeout: 15000 }).catch(() => {});
  const bad = await contrast(d, RATING_TEXT);
  R.check('rating dark: text contrast passes AA', await has(d, 'rank-ladder') && !bad.length, bad.join(' ; '));
  await d.close();

  const n = await newPage(browser, { ...PHONE });
  await openV4(n, 'profile');
  await n.waitForSelector('[data-testid="rating-start"]', { timeout: 15000 }).catch(() => {});
  const rows = await ladder(n);
  R.check('rating without an exam: an invitation, no number, graph or rank by the name',
    /first exam/.test(String(await textOf(n, 'rating-start'))) && !(await has(n, 'acct-rating')) && !(await has(n, 'rating-graph')) && !(await has(n, 'acct-rank')));
  R.check('rating without an exam: the ladder says where it starts and marks nothing as reached',
    /You start here/.test(rows.at(-1)?.text || '') && rows.every(r => r.state !== 'reached'), rows.map(r => r.state).join());
  await common(n, 'rating without an exam', { focus: false });
  ok('rating without an exam: no errors', n);
  await n.close();
}

/* the profile under each source: accuracy, bank cover, topics mastered and favourites count only that source (as
   masteryFromIndex and profileStats compute them); questions practised is a record and counts every answer */
async function sourceStats(browser) {
  const index = json('index.json'), ids = json('ids.json');
  const info = new Map(ids.mcq.map(([id, t, k]) => [id, { topic: ids.topics[t], source: ['previous', 'practice'][k] }]));
  const prev = ids.mcq.filter(x => x[2] === 0).slice(0, 3).map(x => x[0]);
  const prac = ids.mcq.filter(x => x[2] === 1).slice(0, 2).map(x => x[0]);
  const at = new Date().toISOString();
  const events = [
    ...Array.from({ length: 24 }, (_, i) => ({ id: prev[i % prev.length], status: 'correct', at })),
    ...prac.flatMap(id => [{ id, status: 'wrong', at }, { id, status: 'wrong', at }]),
  ];
  R.check('sources: the bank has previous-year and practice MCQs to answer', prev.length === 3 && prac.length === 2);
  const wAll = index.written.topics.flatMap(t => json(`written/${t.topic}.json`));
  const wPrev = wAll.find(q => q.source !== 'practice'), wPrac = wAll.find(q => q.source === 'practice');
  const marks = [prev[0], prev[1], prac[0], wPrev && wPrev.id, wPrac && wPrac.id].filter(Boolean);
  const favs = { both: marks.length, previous: 2 + (wPrev ? 1 : 0), practice: 1 + (wPrac ? 1 : 0) };
  const expect = src => {
    const vis = visOf(src);
    const shown = id => info.has(id) && (src === 'both' || info.get(id).source === src);
    const totals = new Map(index.mcq.topics.map(t => [t.topic, t.subs.reduce((a, s) => a + vis.reduce((b, k) => b + Math.max(0, s.g[k]), 0), 0)]));
    const hist = new Map();
    for (const e of events) {
      const h = hist.get(e.id) || { seen: 0, wrong: 0 };
      h.seen++;
      if (e.status !== 'correct') h.wrong++;
      hist.set(e.id, h);
    }
    let seen = 0, wrong = 0;
    const agg = new Map();
    for (const [id, h] of hist) {
      if (!shown(id)) continue;
      seen += h.seen;
      wrong += h.wrong;
      const t = info.get(id).topic;
      if (!(totals.get(t) > 0)) continue;
      const a = agg.get(t) || { attempted: 0, seen: 0, correct: 0 };
      a.attempted++;
      a.seen += h.seen;
      a.correct += h.seen - h.wrong;
      agg.set(t, a);
    }
    const total = [...totals.values()].reduce((a, b) => a + b, 0), attempted = [...agg.values()].reduce((a, x) => a + x.attempted, 0);
    return {
      acc: `${seen ? Math.round(((seen - wrong) / seen) * 100) : 0}%`,
      cover: `${total ? Math.round((attempted / total) * 100) : 0}%`,
      mastered: String([...agg.values()].filter(a => a.seen >= 20 && a.correct / a.seen >= 0.8).length),
    };
  };
  const seenAcc = {};
  for (const src of SOURCES) {
    const p = await seeded(browser, DESKTOP, stateWith({ questionSource: src }, events, marks));
    await openV4(p, 'profile');
    await p.waitForFunction(() => document.querySelectorAll('[data-testid="profile-stats"] [data-testid="stat-value"]').length === 12, { timeout: 15000 }).catch(() => {});
    const got = await stats(p, 'profile-stats');
    const want = expect(src);
    seenAcc[src] = got[4];
    R.check(`sources '${src}': accuracy, bank covered and topics mastered count only the shown source`,
      got[4] === want.acc && got[5] === want.cover && got[9] === want.mastered,
      `${got[4]} ${got[5]} ${got[9]} vs ${want.acc} ${want.cover} ${want.mastered}`);
    R.check(`sources '${src}': favourites count only the shown MCQ and written bookmarks`, got[8] === String(favs[src]), `${got[8]} vs ${favs[src]}`);
    R.check(`sources '${src}': bank covered is at most 100%`, parseInt(got[5], 10) <= 100, got[5]);
    R.check(`sources '${src}': questions practised is a record of every answer`, got[3] === String(events.length), `${got[3]} vs ${events.length}`);
    ok(`sources '${src}': no errors`, p);
    await p.close();
  }
  R.check('sources: previous-year only and practice only give different accuracy (100% and 0% here)',
    seenAcc.previous === '100%' && seenAcc.practice === '0%', JSON.stringify(seenAcc));
}

/* class 3's practice chips under each source: MCQ counts from index.json, written counts from the written files; a
   subtopic with no question of the source has no chip, and a class with none has no practice card */
async function sourceCourse(browser) {
  const index = json('index.json');
  const line = readFileSync(new URL('../src/features/course/lessons.ts', import.meta.url), 'utf8').split('\n').find(l => l.includes('{ v: 3,'));
  const spec = k => JSON.parse(line.match(new RegExp(`${k}: (\\{[^}]*\\})`))[1]);
  const mcq = spec('mcq'), w = spec('w');
  const wFiles = Object.fromEntries(Object.keys(w).map(t => [t, json(`written/${t}.json`)]));
  for (const src of SOURCES) {
    const want = [];
    for (const [t, subs] of Object.entries(mcq)) {
      const topic = index.mcq.topics.find(x => x.topic === t);
      for (const s of subs) {
        const sub = topic && topic.subs.find(x => x.sub === s);
        const n = sub ? visOf(src).reduce((a, k) => a + sub.n[k], 0) : 0;
        if (n > 0) want.push(`${s} ${n}`);
      }
    }
    for (const [t, subs] of Object.entries(w)) {
      for (const s of subs) {
        const n = wFiles[t].filter(q => q.sub === s && (src === 'both' || (q.source === 'practice' ? 'practice' : 'previous') === src)).length;
        if (n > 0) want.push(`${s} ${n}`);
      }
    }
    const p = await seeded(browser, DESKTOP, stateWith({ questionSource: src, wQuestionSource: src }), 'granted');
    await openV4(p, 'course/3');
    await p.waitForSelector('[data-testid="player"]', { timeout: 15000 }).catch(() => {});
    if (want.length) await p.waitForSelector('[data-testid="cpractice"] [data-testid="chip"]', { timeout: 10000 }).catch(() => {});
    else await wait(1500);
    const got = await p.$$eval('[data-testid="cpractice"] [data-testid="chip"]', l => l.map(e => e.innerText.replace(/\s+/g, ' ').trim()));
    R.check(`sources course '${src}': class 3's practice chips count only that source (${want.length} chips)`,
      [...got].sort().join('|') === [...want].sort().join('|'), short(`${got.join(', ')} vs ${want.join(', ')}`, 400));
    R.check(`sources course '${src}': the class still plays`, await has(p, 'player') && await has(p, 'cdone'));
    ok(`sources course '${src}': no errors`, p);
    await p.close();
  }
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
      for (const width of [1024, 1525, 1920]) {
        await p.setViewport({ width, height: vp.height });
        await wait(300);
        const box = await p.evaluate(() => {
          const e = id => document.querySelector(`[data-testid="${id}"]`);
          const c = e('course').getBoundingClientRect(), s = e('cside').getBoundingClientRect(), m = e('cmain').getBoundingClientRect();
          return { course: c.width, area: e('v4-page').getBoundingClientRect().width, inside: s.right <= c.right + 1 && s.left >= m.right - 1,
            cut: ['cprev', 'cdone', 'cnext'].filter(id => e(id).scrollWidth > e(id).clientWidth + 1) };
        });
        R.check(`course desktop ${width}: lesson and class list fill the page up to 1232 px, the buttons hold their labels`,
          box.inside && !box.cut.length && box.course <= 1233 && box.course >= Math.min(box.area, 1280) - 48 - 20, JSON.stringify(box));
      }
      await p.setViewport(vp);
      await wait(300);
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
  for (const t of [profile, rating, sourceStats, lock, lessons, sourceCourse, admin]) {
    try { await t(browser); } catch (e) { R.check(`${t.name}: ran to the end`, false, short(e && e.stack || e, 400)); }
  }
} finally {
  await shutdown(browser);
}
process.exit(R.done('v4-a2') ? 1 : 0);
