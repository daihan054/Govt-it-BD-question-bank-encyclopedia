import { DARK_KEY, LS_KEY, RUNNING_KEY, clickId, dialogOk, launch, liveMcq, newPage, reporter, short, shutdown, siteData, wait } from './harness.mjs';
import { DESKTOP, PHONE, contrast, dataJson, has, isDarkUi, issues, noHScroll, openV4, pathOf, tapTargets } from './v4-kit.mjs';
import { MEMO_DAY, RANKS, computeRating, examRating, maxPoints, pointsFor, rankIndex } from '../src/lib/rating.ts';

/* The rating system on every screen that shows it, against the engine itself (src/lib/rating.ts, run here in node on the
   same progress): for each of the 11 ranks a history whose rating lands in it (Home, left pane, Exam History, Profile,
   light and dark, 390 to 1920 px); no exam and a few exams (a gain, a loss, a written one, one with nothing answered);
   and real exams taken to the end: the promised points, a new rank celebrated once, the first exam, a loss, reduced
   motion, and deleting the exam again; and questions marked memorized with real clicks on the reading pages: the toast, the
   stored mark, the rating on every screen, the limits (20 a day, 100 between exams), a new rank, and unmarking. TABS pages
   run at a time.
   Run: SITE_DIR=<build> PORT=8850 node tests/v4-rating.mjs   (--only=pupil,promotion runs the parts with these words) */

const R = reporter();
const TABS = 4, CUT = 50, NAME = 'Rahim';
const HEIGHT = DESKTOP.height;

const id = s => `[data-testid="${s}"]`;
const norm = s => String(s ?? '').replace(/\s+/g, ' ').trim();
const signed = n => (n > 0 ? `+${n}` : n < 0 ? `−${-n}` : '±0');
const points = n => `${n} point${n === 1 ? '' : 's'}`;
const engine = s => computeRating(s.results || [], s.writtenResults || [], (s.settings && s.settings.cut) ?? CUT, new Date(), s.memo);
const stored = p => p.evaluate(k => JSON.parse(localStorage.getItem(k) || '{}'), LS_KEY);

async function waitFor(test, timeout = 10000) {
  const end = Date.now() + timeout;
  while (Date.now() < end) { if (await test()) return true; await wait(100); }
  return false;
}

/* ---- the seeded progress ---- */

/* midday, `days` days ago in the local time zone, plus some minutes: never near a day boundary */
function at(days, minutes = 0) {
  const d = new Date();
  d.setDate(d.getDate() - days);
  d.setHours(12, minutes, 0, 0);
  return d.toISOString();
}

const TOPICS = siteData('ids').topics;
const progress = (results = [], writtenResults = [], memo = {}) => ({
  results, practice: [], written: [], writtenResults, drafts: {}, bookmarks: [], settings: { profileName: NAME, cut: CUT }, course: {}, memo,
});

/* n marks made at this moment, on questions that are in no bank */
let made = 0;
const marks = (n, when) => Object.fromEntries(Array.from({ length: n }, () => [(0xfade00000000 + ++made).toString(16), Math.floor(Date.parse(when) / 1000)]));
/* a minute ago, but still today */
const today = () => new Date(Math.max(new Date().setHours(0, 0, 0, 0), Date.now() - 60000)).toISOString();

/* an exam of n questions with `ok` right and `bad` wrong; without `ids` they are in no bank, so every question is fresh */
function mcqResult(file, when, n, topics, ok, bad = 0, ids = null) {
  const answers = Array.from({ length: n }, (_, i) => ({
    id: ids ? ids[i] : `${file}-${i}`, n: i + 1, topic: TOPICS[i % topics], chosen: i < ok ? 0 : i < ok + bad ? 1 : null, correct_idx: 0,
    status: i < ok ? 'correct' : i < ok + bad ? 'wrong' : 'skipped',
  }));
  return {
    exam_id: 'custom', exam_title: `Exam ${file}`, submitted_at: when, time_used_sec: 60, time_limit_sec: n * 36, auto_submitted: false,
    marks: { correct: 1, wrong: -0.25 }, score: ok - bad * 0.25, max_score: n, correct: ok, wrong: bad, skipped: n - ok - bad, answers, file: `${file}.json`,
  };
}
function writtenResult(file, when, n, topics, ok, ids = null) {
  const answers = Array.from({ length: n }, (_, i) => ({
    id: ids ? ids[i] : `${file}-${i}`, n: i + 1, topic: TOPICS[i % topics], q: 'A question', marks: 10, got: i < ok ? 10 : 0, grade: i < ok ? 'ok' : 'no',
  }));
  return {
    exam_id: 'w-custom', exam_title: `Written ${file}`, submitted_at: when, time_used_sec: 60, time_limit_sec: n * 540, per_question: 10,
    max_score: n * 10, score: ok * 10, answers, file: `${file}.json`,
  };
}

/* a history whose engine rating ends between lo and hi: each step takes the exam that climbs the most without passing hi.
   PER_DAY exams a day without a missed day, the last ones yesterday. */
const PER_DAY = 6;
const SIZES = [[true, 100], [false, 100], [true, 10], [false, 20], [false, 10], [false, 5]];
const SHARES = Array.from({ length: 20 }, (_, i) => (20 - i) / 20);
function historyFor(lo, hi) {
  const picks = [];
  let rating = 0;
  while (rating < lo) {
    if (picks.length > 400) throw new Error(`no history reaches ${lo}`);
    const k = picks.length, streak = Math.floor(k / PER_DAY) + 1;
    let best = null;
    for (const [written, n] of SIZES) {
      /* every third exam is an MCQ one, so both lists have rows */
      if (written && k % 3 === 0) continue;
      const topics = Math.min(10, n, TOPICS.length);
      for (const share of SHARES) {
        const ok = Math.max(1, Math.round(n * share));
        const after = rating + pointsFor(rating, { questions: n, topics, written, fresh: 1 }, ok / n, { before: k, streak, cut: CUT });
        if (after <= hi && after > rating && (!best || after > best.after)) best = { written, n, topics, ok, after };
      }
    }
    if (!best) throw new Error(`stuck at ${rating} on the way to ${lo}-${hi}`);
    picks.push(best);
    rating = best.after;
  }
  const days = Math.floor((picks.length - 1) / PER_DAY) + 1;
  const mcq = [], written = [];
  picks.forEach((e, k) => {
    const when = at(days - Math.floor(k / PER_DAY), (k % PER_DAY) * 10), file = `h${String(k + 1).padStart(3, '0')}`;
    if (e.written) written.push(writtenResult(file, when, e.n, e.topics, e.ok));
    else mcq.push(mcqResult(file, when, e.n, e.topics, e.ok));
  });
  const p = progress(mcq, written), got = engine(p).rating;
  if (got < lo || got > hi) throw new Error(`the history for ${lo}-${hi} rates ${got}`);
  return p;
}
const inRank = i => {
  const from = RANKS[i].from, to = i + 1 < RANKS.length ? RANKS[i + 1].from : from + 100;
  return historyFor(Math.round(from + (to - from) * 0.3), Math.round(from + (to - from) * 0.7));
};
const justBelow = (key, by) => { const from = RANKS[rankIndex(key)].from; return historyFor(from - by, from - 1); };

/* a gain, a written gain, a loss, three marks and an exam with nothing answered, on real questions */
function fewExams() {
  /* not the questions the memorizing parts mark: one answered right here would pay nothing there */
  const ids = siteData('ids'), free = l => l.map(x => x[0]).filter(x => !READ.ids.includes(x) && !WREAD.ids.includes(x)), mcq = free(ids.mcq), w = free(ids.written);
  const seed = progress(
    [mcqResult('first', at(6), 20, 1, 18, 2, mcq.slice(0, 20)), mcqResult('loss', at(3), 10, 2, 1, 9, mcq.slice(20, 30)), mcqResult('blank', at(1), 5, 1, 0, 0, mcq.slice(30, 35))],
    [writtenResult('written', at(4), 5, 2, 4, w.slice(0, 5))], marks(3, at(2)));
  const e = engine(seed).entries;
  R.check('few exams: the seed has gains, a loss and an unrated exam', e.map(x => (x.rated ? Math.sign(x.delta) : 'x')).join() === '1,1,-1,x', e.map(x => x.delta).join());
  return seed;
}

/* a real exam to run: the first n gradable questions of one subject of the built bank */
const SUBJECT = liveMcq('c-programming').topic;
const BANK = dataJson(`mcq/${SUBJECT}.json`).filter(q => q.answer !== null && q.options.length > 2 && !q.conflict);
const runOf = n => ({
  id: 'custom', title: 'Rating test exam', minutes: 60, ids: BANK.slice(0, n).map(q => q.id), marks: { correct: 1, wrong: -0.25 }, answers: {},
  scope: { topic: SUBJECT, sub: null },
});

/* a subtopic of 5 to 20 questions (one reading page) and its questions, in the page's order */
function readPage(kind) {
  for (const t of siteData('index')[kind].topics.filter(t => !t.general)) {
    const size = x => [x.n].flat().reduce((a, b) => a + b, 0), s = (t.subs || []).find(x => size(x) >= 5 && size(x) <= 20 && !/[/%#?]/.test(x.sub));
    if (s) return { path: `${kind}/read/${encodeURIComponent(t.topic)}/${encodeURIComponent(s.sub)}`, ids: dataJson(`${kind}/${t.topic}.json`).filter(q => q.sub === s.sub).map(q => q.id) };
  }
  throw new Error(`no ${kind} subtopic of one page`);
}
const READ = readPage('mcq'), WREAD = readPage('written');

/* ---- pages ---- */

/* the text of every toast, in order */
function watchToasts() {
  const seen = window.__toasts = [];
  new MutationObserver(l => l.forEach(m => m.addedNodes.forEach(n => {
    const t = n.nodeType === 1 && (n.matches('[data-testid="v4-toast"]') ? n : n.querySelector('[data-testid="v4-toast"]'));
    if (t) seen.push(t.textContent);
  }))).observe(document, { subtree: true, childList: true });
}

/* what the change card showed over time, from the first paint: the numbers, the hidden new-rank line, the party, the pops */
function watchCard() {
  const w = window.__rate = { seen: [], hidden: false, party: false, pop: false };
  const look = () => {
    const c = document.querySelector('[data-testid="rating-change"]');
    if (!c) return;
    const v = c.querySelector('[data-testid="rating-value"]'), t = v && v.textContent;
    if (t && w.seen[w.seen.length - 1] !== t) w.seen.push(t);
    const line = c.querySelector('[data-testid="rating-promoted"]');
    if (line && getComputedStyle(line).opacity === '0') w.hidden = true;
    if (c.querySelector('.rc-party, .rc-ring')) w.party = true;
    if (c.querySelector('.rc-pop, .rc-crest')) w.pop = true;
  };
  new MutationObserver(look).observe(document, { subtree: true, childList: true, characterData: true, attributes: true });
}

async function open(browser, { seed, run = null, dark = false, reduce = false, view = DESKTOP }) {
  const p = await newPage(browser, view);
  /* several tabs at a time: each behaves as the one in front, so its frames and focus are not held back */
  const cdp = await p.createCDPSession();
  await cdp.send('Emulation.setFocusEmulationEnabled', { enabled: true });
  await p.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: reduce ? 'reduce' : 'no-preference' }]);
  await p.evaluateOnNewDocument(watchCard);
  await p.evaluateOnNewDocument(watchToasts);
  const values = { [LS_KEY]: JSON.stringify(seed), [DARK_KEY]: dark ? '1' : '' };
  if (run) values[RUNNING_KEY] = JSON.stringify({ ...run, startedAt: Date.now() });
  await p.evaluateOnNewDocument(values => {
    try {
      if (window.top !== window || sessionStorage.getItem('__rated')) return;
      sessionStorage.setItem('__rated', '1');
      for (const [k, v] of Object.entries(values)) localStorage.setItem(k, v);
    } catch { /* storage blocked */ }
  }, values);
  return p;
}
const setDark = (p, dark) => p.evaluate((k, v) => localStorage.setItem(k, v), DARK_KEY, dark ? '1' : '');

async function resize(p, width) {
  const phone = width < 1024;
  await p.setViewport({ width, height: phone ? PHONE.height : HEIGHT, deviceScaleFactor: 1 });
  await p.waitForSelector(id(phone ? 'v4-tabbar' : 'v4-sidenav'), { timeout: 8000 });
  await wait(250);
  return phone;
}

/* the colour --rank-<key> gives on this page */
const rankCss = (p, key) => p.evaluate(k => {
  const e = document.createElement('i');
  e.style.color = `rgb(var(--rank-${k}))`;
  document.querySelector('.v4').append(e);
  const c = getComputedStyle(e).color;
  e.remove();
  return c;
}, key);
/* the colour of the innermost element in sel whose text is `text`, or else holds it; the graph's own labels do not count */
const colorOfText = (p, sel, text) => p.evaluate((sel, text) => {
  const says = e => e.textContent.replace(/\s+/g, ' ').trim();
  const all = [...document.querySelectorAll(`${sel}, ${sel} *`)].filter(e => !e.closest('svg') && says(e).includes(text));
  const hit = all.filter(e => says(e) === text).pop() ?? all.pop();
  return hit ? getComputedStyle(hit).color : null;
}, sel, text);
const textIn = async (p, sel) => norm(await p.$eval(sel, e => e.innerText).catch(() => ''));
const crestOf = (p, sel) => p.$eval(`${sel} ${id('rank-icon')}`, e => e.getAttribute('data-rank')).catch(() => null);

/* text only: a box's own colour is not on screen; the blue buttons are the kit's */
const textsOf = root => [`${root} [dir="auto"]`, `${root} [dir="auto"] span`].map(s => `${s}:not(${id('rating-cta')} *):not(${id('rating-start-btn')} *)`);
const clean = p => {
  const bad = [...issues(p), ...p.nativeDialogs.map(d => 'dialog: ' + d)];
  return [!bad.length, short(bad.join(' | '), 300)];
};

/* one check for a list of [what, ok, seen]: the line names what failed */
function group(name, list) {
  const bad = list.filter(x => !x[1]);
  R.check(name, !bad.length, short(bad.map(([what, , seen]) => `${what}${seen === undefined ? '' : ` (${seen})`}`).join(' | '), 700));
}

/* ---- the checks of one screen ---- */

/* no sideways scroll, AA contrast, tap targets of 44 px */
async function looks(p, roots) {
  const dim = await contrast(p, roots.flatMap(textsOf)), small = [];
  for (const r of roots) small.push(...await tapTargets(p, r));
  return [['sideways scroll', await noHScroll(p)], ['contrast', !dim.length, dim.join(', ')], ['tap targets', !small.length, small.join(', ')]];
}

/* desktop: Exam History is the first link of the left pane, above Home; the rank line has the engine's rank and rating */
async function leftPane(p, r) {
  const line = `${id('top')} ${id('acct-rank')}`;
  const first = await p.$eval(`${id('v4-sidenav')} a`, e => e.getAttribute('data-testid')).catch(() => null);
  const above = await p.evaluate(() => {
    const y = i => document.querySelector(`[data-testid="${i}"]`)?.getBoundingClientRect().top;
    return y('v4-nav-history') < y('v4-nav-home');
  });
  const out = [['Exam History first in the left pane', first === 'v4-nav-history' && above, String(first)]];
  if (!r.started) return [...out, ['no rank line before the first exam or mark', !(await p.$(line))]];
  const text = await textIn(p, line);
  return [...out, ['rank line', text === `${r.rank.name} ${r.rating}`, text],
    ['rank line colour', (await colorOfText(p, line, r.rank.name)) === await rankCss(p, r.rank.key)],
    ['rank line crest', (await crestOf(p, line)) === r.rank.key]];
}

async function home(p, label, r, phone) {
  await p.waitForSelector(id('rating-hero'), { timeout: 10000 }).catch(() => {});
  await waitFor(() => p.evaluate(() => !document.querySelector('[data-testid="rating-hero"][aria-busy="true"]')));
  const hi = await textIn(p, id('v4-h1')), hero = await textIn(p, id('rating-hero'));
  const list = [];
  if (r.started) {
    const css = await rankCss(p, r.rank.key), full = `${r.rank.name} ${NAME}`, number = `${id('rating-hero')} ${id('rating-value')}`;
    const hiCss = await colorOfText(p, id('v4-h1'), full), value = await textIn(p, number), next = await textIn(p, id('rating-next')), streak = await textIn(p, id('rating-streak'));
    list.push(['greeting', hi === `Hi! ${full}`, hi], ['greeting colour', hiCss === css, `${hiCss}, not ${css}`],
      ['crest', (await crestOf(p, id('rating-greeting'))) === r.rank.key], ['rating', value === String(r.rating), `${value}, not ${r.rating}`],
      ['rating colour', (await colorOfText(p, number, String(r.rating))) === css],
      ['next rank', next.startsWith(r.next ? `${points(r.next.from - r.rating)} to ${r.next.name}` : 'You hold the top rank'), next],
      ['streak', !r.streak || streak.includes(`${r.streak}-day streak`), streak]);
    const memo = await textIn(p, id('rating-memo')), last = await textIn(p, id('rating-last')), peak = await textIn(p, id('rating-peak'));
    list.push(['memorizing', memo === (r.memo.limit === 'exam' ? 'Take an exam to earn more points by memorizing' : `Memorizing: ${r.memo.today} of ${MEMO_DAY} points today`), memo],
      ['last change', last.endsWith(` ${signed(r.steps.at(-1).delta)}`), last], ['peak', peak.endsWith(` ${r.max}`), peak]);
  } else {
    list.push(['invitation', hero.includes('Take your first exam to start your rating'), hero], ['no number', !(await has(p, 'rating-value'))],
      ['name in the greeting', hi.startsWith('Hi! ') && hi.endsWith(NAME), hi]);
  }
  /* Exam History is the first card: under the greeting at the leading edge, above (phone) or left of (desktop) the rating */
  const place = await p.evaluate(phone => {
    const b = i => document.querySelector(`[data-testid="${i}"]`)?.getBoundingClientRect();
    const h = b('v4-home-history-card'), g = b('rating-greeting'), r = b('rating-hero'), m = b('v4-home');
    if (!h || !g || !r) return 'missing';
    const first = document.querySelector('[data-testid="v4-home"] a')?.getAttribute('data-testid');
    const ok = Math.abs(h.left - m.left) <= 2 && h.top >= g.bottom - 1 && h.top >= 0 && h.top < innerHeight / 2 && first === 'v4-home-history'
      && (phone ? r.top >= h.bottom - 1 : Math.abs(r.top - h.top) <= 2 && r.left >= h.right - 1);
    return ok ? '' : JSON.stringify({ first, history: [h.left, h.top], rating: [r.left, r.top], page: m.left });
  }, phone);
  list.push(['Exam History top left', !place, place]);
  if (!phone) list.push(...await leftPane(p, r));
  list.push(...await looks(p, [id('rating-greeting'), id('rating-hero')]));
  group(`${label}: greeting, colour, crest, rating card, Exam History first`, list);
}

/* the graph says and, on the last step (an exam or a day of marks), shows the engine's numbers */
async function graph(p, r) {
  const svg = `${id('rating-graph')} svg`;
  await p.waitForSelector(svg, { timeout: 8000 }).catch(() => {});
  const says = await p.$eval(svg, e => e.getAttribute('aria-label')).catch(() => '');
  const last = r.steps.at(-1), title = last.kind === 'exam' ? last.title : `${last.marks} question${last.marks === 1 ? '' : 's'} memorized`;
  /* the marks before and after an exam of the same day are one day */
  const days = new Set(r.steps.filter(s => s.kind === 'memo').map(s => new Date(s.at).toDateString())).size;
  const what = [r.exams && `${r.exams} rated exam${r.exams === 1 ? '' : 's'}`, days && `${days} day${days === 1 ? '' : 's'} of memorizing`].filter(Boolean).join(' and ');
  const want = [`Rating graph: ${what}, `, `Now ${r.rating}, ${r.rank.name}`, `Highest ${r.max}, ${r.maxRank.name}`];
  await p.$eval(svg, e => e.focus()).catch(() => {});
  await p.keyboard.press('End');
  await p.waitForSelector(id('rating-graph-tip'), { timeout: 3000 }).catch(() => {});
  const tip = await textIn(p, id('rating-graph-tip'));
  await p.keyboard.press('Escape');
  return [['graph', want.every(w => says.includes(w)), says], ['graph at the last step', tip.startsWith(`${last.after} ${signed(last.delta)}`) && tip.includes(title), tip]];
}

async function history(p, label, r, phone) {
  await p.waitForSelector(id('mcqHist'), { timeout: 10000 }).catch(() => {});
  const list = [];
  if (r.started) {
    const top = await textIn(p, id('hist-rating'));
    list.push(['rating on top', top.includes(`${r.rating} ${r.rank.name}`) && top.includes(`Highest ${r.max}`), top],
      ['points of memorizing', top.includes(`${points(r.memo.points)} from memorizing`) === r.memo.points > 0, top],
      ['colour', (await colorOfText(p, id('hist-rating'), String(r.rating))) === await rankCss(p, r.rank.key)], ...await graph(p, r));
  } else list.push(['no rating yet', !(await has(p, 'hist-rating')) && !(await has(p, 'rating-graph'))]);
  for (const [kind, box] of [['mcq', 'mcqHist'], ['written', 'wHist']]) {
    const want = r.entries.filter(e => e.kind === kind).reverse()
      .map(e => (e.rated ? signed(e.delta) + (phone ? ' points' : '') : phone ? 'Not rated' : '–'));
    const got = await p.$$eval(`${id(box)} ${id('hist-delta')}`, l => l.map(e => e.innerText.replace(/\s+/g, ' ').trim()));
    list.push([`${kind} points`, got.join() === want.join(), `${got.slice(0, 8).join()} not ${want.slice(0, 8).join()}`]);
  }
  if (!phone) list.push(...await leftPane(p, r));
  list.push(...await looks(p, [id('hist-rating'), id('mcqHist')]));
  group(`${label}: rating, graph and each exam's points`, list);
}

async function profile(p, label, r, phone) {
  await p.waitForSelector(id('rank-ladder'), { timeout: 10000 }).catch(() => {});
  const list = [];
  const rows = await p.$$eval('[data-testid^="rank-row-"]', l => l.map(e => ({
    key: e.getAttribute('data-testid').slice(9), state: e.getAttribute('data-state'), text: e.innerText.replace(/\s+/g, ' '), icon: !!e.querySelector('[data-testid="rank-icon"]'),
  })));
  const want = RANKS.map((k, i) => ({
    key: k.key, state: k.key === r.rank.key ? 'here' : r.started && i <= rankIndex(r.maxRank.key) ? 'reached' : 'ahead', name: k.name, from: k.from,
  })).reverse();
  const bad = want.filter((w, i) => {
    const g = rows[i];
    return !g || g.key !== w.key || g.state !== w.state || !g.icon || !g.text.includes(w.name) || !g.text.includes(String(w.from));
  });
  list.push(['ladder', rows.length === RANKS.length && !bad.length, bad.map(b => b.key).join()]);
  const css = [];
  for (const k of RANKS) css.push([k.key, await rankCss(p, k.key), await colorOfText(p, id(`rank-row-${k.key}`), k.name)]);
  const off = css.filter(([, a, b]) => a !== b).map(([k]) => k);
  list.push(['ladder colours', !off.length, off.join()], ['11 different colours', new Set(css.map(c => c[1])).size === RANKS.length]);
  if (r.started) {
    const next = await textIn(p, id('acct-next')), name = await textIn(p, `#v4-main ${id('acct-rank')}`);
    const now = await textIn(p, id('acct-rating')), peak = await textIn(p, id('acct-peak'));
    const memo = await textIn(p, id('acct-memo')), wantMemo = r.memo.points ? `${points(r.memo.points)} from memorizing · ${r.memo.today} of ${MEMO_DAY} today` : '';
    list.push(['rating', now === String(r.rating), now], ['memorizing', memo === wantMemo, `${memo || 'none'}, not ${wantMemo || 'none'}`], ['peak', peak === String(r.max), peak],
      ['next rank', next === (r.next ? `${points(r.next.from - r.rating)} to ${r.next.name}` : 'You hold the highest rank'), next],
      ['rank by the name', name === `${NAME} ${r.rank.name}`, name], ...await graph(p, r));
  } else list.push(['invitation', (await textIn(p, id('rating-start'))).includes('Take your first exam')], ['no number', !(await has(p, 'acct-rating')) && !(await has(p, 'rating-graph'))]);
  if (!phone) list.push(...await leftPane(p, r));
  list.push(...await looks(p, [id('profile-rating')]));
  group(`${label}: rating, peak, graph and rank ladder`, list);
}

/* the change card of a result: the entry's numbers */
async function card(p, e, r) {
  const box = id('rating-change');
  await p.waitForSelector(box, { timeout: 10000 }).catch(() => {});
  /* the numbers count up for a second after an exam */
  await waitFor(async () => (await textIn(p, `${box} ${id('rating-value')}`)) === String(e.after), 6000);
  const value = await textIn(p, `${box} ${id('rating-value')}`), delta = await textIn(p, `${box} ${id('rating-delta')}`), up = RANKS.find(k => k.from > e.after);
  const next = await textIn(p, `${box} ${id('rating-next')}`), line = await textIn(p, `${box} ${id('rating-promoted')}`);
  return [['one card', (await p.$$(box)).length === 1], ['rating after', value === String(e.after), `${value}, not ${e.after}`],
    ['points', delta === (e.rated ? signed(e.delta) : ''), `${delta}, not ${e.rated ? signed(e.delta) : 'none'}`],
    ['next rank', next === (up ? `${points(up.from - e.after)} to ${up.name}` : 'You hold the highest rank'), next],
    ['new rank line', e.promoted ? line.includes(e.promoted.name) : !line, line || 'none'],
    ['new rank wording', !e.promoted || r.entries.at(-1) !== e || e.after !== r.rating || /^You are now an? /.test(line), line]];
}

/* ---- the parts ---- */

async function rankPart(browser, i) {
  const seed = inRank(i), r = engine(seed), rank = RANKS[i];
  R.check(`${rank.name}: the seeded history rates in this rank`, r.rank.key === rank.key, `${r.rating} after ${r.exams} exams`);
  const p = await open(browser, { seed });
  for (const dark of [false, true]) {
    const tone = dark ? 'dark' : 'light';
    if (dark) await setDark(p, true);
    await p.setViewport({ width: DESKTOP.width, height: HEIGHT, deviceScaleFactor: 1 });
    await openV4(p, '');
    if ((await isDarkUi(p)) !== dark) R.check(`${rank.name}: the ${tone} theme is on`, false);
    for (const width of [DESKTOP.width, dark ? 1024 : 1920, PHONE.width]) await home(p, `${rank.name} home ${tone} ${width}`, r, await resize(p, width));
    /* the other two screens take turns with the themes from rank to rank */
    const [path, look] = (i % 2 === 0) === dark ? ['results', history] : ['profile', profile];
    await openV4(p, path);
    for (const width of [PHONE.width, DESKTOP.width]) await look(p, `${rank.name} ${path} ${tone} ${width}`, r, await resize(p, width));
  }
  R.check(`${rank.name}: no errors`, ...clean(p));
  await p.close();
}

async function plainPart(browser, name, seed, view, dark) {
  const r = engine(seed), phone = !!view.mobile, label = `${name} ${phone ? 'phone' : 'desktop'} ${dark ? 'dark' : 'light'}`;
  const p = await open(browser, { seed, dark, view });
  for (const [path, look] of [['', home], ['results', history], ['profile', profile]]) {
    await openV4(p, path);
    await look(p, `${label} ${path || 'home'}`, r, phone);
  }
  for (const e of r.entries) {
    await openV4(p, `${e.kind === 'written' ? 'wresult' : 'result'}/${e.file}`);
    group(`${label}: the result of ${e.title} shows its points (${e.rated ? signed(e.delta) : 'not rated'})`, [...await card(p, e, r), ...await looks(p, [id('rating-change')])]);
  }
  R.check(`${label}: no errors`, ...clean(p));
  await p.close();
}

/* take a real exam to the end, `ok` answers right and the rest wrong; then see it from Home, delete it, and be back */
async function examPart(browser, name, { seed, n, ok, view, dark = false, reduce = false, promotes = null }) {
  const phone = !!view.mobile, label = `${name} (${phone ? 'phone' : 'desktop'} ${dark ? 'dark' : 'light'}${reduce ? ', reduced motion' : ''})`;
  const qs = BANK.slice(0, n), was = engine(seed);
  const p = await open(browser, { seed, run: runOf(n), dark, reduce, view });
  await openV4(p, 'exam');
  await p.waitForSelector(id('exam-rating'), { timeout: 15000 }).catch(() => {});
  const shape = { questions: n, topics: 1, fresh: 1 };
  const most = maxPoints(was.rating, shape, was.exams, was.today ? was.streak : was.streak + 1);
  const chip = await textIn(p, id('exam-rating'));
  group(`${label}: the running exam shows its rating and what a full score pays`,
    [['exam rating', chip.includes(`Exam rating ${examRating(shape)}`), chip], ['points', chip.includes(`up to ${signed(most)} point`), `${chip}, not ${signed(most)}`],
      ...await looks(p, [id('exam-rating')])]);

  for (let i = 0; i < n; i++) await clickId(p, `q${i}-opt${i < ok ? qs[i].answer : (qs[i].answer + 1) % qs[i].options.length}`);
  await clickId(p, 'submit');
  await dialogOk(p);
  const there = await waitFor(async () => pathOf(p).startsWith('/v4/result/'));
  const s = await stored(p), now = engine(s), e = now.entries.at(-1), file = pathOf(p).split('/').pop();
  const saved = (s.results || []).find(x => x.file === file);
  R.check(`${label}: the exam is saved with ${ok} of ${n} right and its result opens`, there && e?.file === file && now.exams === was.exams + 1 && saved?.correct === ok,
    `${pathOf(p)}, ${now.exams} exams`);
  if (ok === n) R.check(`${label}: a full score pays exactly the promised points`, e.delta === most && now.rating === was.rating + most, `${was.rating} ${signed(e.delta)} = ${now.rating}`);
  else R.check(`${label}: a weak score costs points`, e.delta < 0 && now.rating < was.rating, `${was.rating} ${signed(e.delta)} = ${now.rating}`);
  R.check(`${label}: ${promotes ? `the exam reaches ${promotes}` : 'the exam reaches no new rank'}`, (e.promoted?.key ?? null) === promotes, `${was.rating} to ${now.rating}`);

  group(`${label}: the change card matches the engine`, await card(p, e, now));
  const w = await p.evaluate(() => ({
    ...window.__rate, running: document.querySelector('[data-testid="rating-change"]').getAnimations({ subtree: true }).filter(a => a.playState === 'running').length,
  }));
  if (reduce) {
    R.check(`${label}: the final state shows at once: no counting, pop or confetti`, w.seen.join() === String(e.after) && !w.hidden && !w.party && !w.pop && !w.running, JSON.stringify(w));
  } else {
    R.check(`${label}: the rating counts from ${e.before} to ${e.after}`, w.seen.length > 1 && w.seen.at(-1) === String(e.after)
      && w.seen.every(x => +x >= Math.min(e.before, e.after) && +x <= Math.max(e.before, e.after)), w.seen.join().slice(0, 80));
    if (promotes) await waitFor(() => p.evaluate(() => window.__rate.party), 3000);
    R.check(`${label}: ${promotes ? 'the new rank is celebrated' : 'no celebration'}`, (await p.evaluate(() => window.__rate.party)) === !!promotes);
    /* the ring and the confetti leave the page by themselves */
    R.check(`${label}: every animation ends`, await waitFor(() => p.evaluate(() => {
      const c = document.querySelector('[data-testid="rating-change"]');
      return !c.querySelector('.rc-party, .rc-ring') && !c.getAnimations({ subtree: true }).some(a => a.playState === 'running');
    }), 8000));
  }
  await clickId(p, 'rating-why-head');
  await p.waitForSelector(id('rating-why-body'), { timeout: 5000 }).catch(() => {});
  const why = await textIn(p, id('rating-why-body'));
  group(`${label}: "Why these points" has the exam rating and the score`, [['exam rating', why.includes(`Exam rating ${e.exam}`), why],
    ['score', why.includes(`Your score ${Math.round(e.score * 100)}%`), why], ...await looks(p, [id('rating-change')])]);

  /* in the same visit: Home, then the same result again */
  await clickId(p, phone ? 'v4-tab-home' : 'v4-nav-home');
  await p.waitForSelector(id('v4-home-recent'), { timeout: 10000 }).catch(() => {});
  await wait(400);
  await home(p, `${label}: home after the exam`, now, phone);
  await p.evaluate(() => { Object.assign(window.__rate, { seen: [], hidden: false, party: false, pop: false }); });
  await clickId(p, 'v4-home-recent');
  await waitFor(async () => pathOf(p) === `/v4/result/${file}`);
  const again = await card(p, e, now);
  await wait(1500);
  const w2 = await p.evaluate(() => window.__rate);
  group(`${label}: opened again, the result has the same numbers and celebrates nothing twice`,
    [...again, ['replayed', w2.seen.join() === String(e.after) && !w2.hidden && !w2.party && !w2.pop, JSON.stringify(w2)]]);

  /* delete the exam: its points go with it */
  await openV4(p, 'results');
  await history(p, `${label}: Exam History with the exam`, now, phone);
  if (phone) await p.$eval(`${id('mcqHist')} ${id('hist-more')}`, x => x.click());
  const del = `${id(phone ? 'hist-menu' : 'mcqHist')} ${id('del')}`;
  await p.waitForSelector(del, { visible: true, timeout: 8000 });
  await p.$eval(del, x => x.click());
  await dialogOk(p);
  await waitFor(async () => (await stored(p)).results.length === seed.results.length);
  const back = engine(await stored(p));
  R.check(`${label}: deleting it brings the rating back`, back.rating === was.rating && back.max === was.max && !back.byFile.has(file), `${back.rating}, was ${was.rating}`);
  await wait(500);
  await history(p, `${label}: Exam History after deleting`, was, phone);
  await clickId(p, phone ? 'v4-tab-home' : 'v4-nav-home');
  await p.waitForSelector(id('v4-home'), { timeout: 10000 }).catch(() => {});
  await wait(400);
  await home(p, `${label}: home after deleting`, was, phone);
  R.check(`${label}: no errors`, ...clean(p));
  await p.close();
}

/* press the Memorized switch of question k of the reading page (written: `kind`), then compare the toast, the stored mark,
   the switch and the points; `says` and `pays` are written out in the part, not taken from the engine */
async function press(p, label, kind, k, on, says, pays) {
  const sw = `${kind === 'written' ? 'wr-memo' : 'memo-'}${k}`, qid = (kind === 'written' ? WREAD : READ).ids[k];
  const state = () => p.$eval(id(sw), e => e.getAttribute('aria-checked')).catch(() => null);
  await p.waitForSelector(id(sw), { timeout: 15000 });
  const ready = await waitFor(async () => (await state()) === String(!on));
  const was = await stored(p), n = await p.evaluate(() => window.__toasts.length), from = Math.floor(Date.now() / 1000);
  await clickId(p, sw);
  await waitFor(async () => (await p.evaluate(() => window.__toasts.length)) > n, 5000);
  await waitFor(async () => (await stored(p)).memo?.[qid] !== was.memo?.[qid], 5000);
  const toasts = (await p.evaluate(n => window.__toasts.slice(n), n)).map(norm);
  const fits = await p.$eval(id('v4-toast'), e => { const b = e.getBoundingClientRect(); return b.left >= 0 && b.right <= innerWidth && e.scrollWidth <= e.clientWidth + 1; }).catch(() => false);
  const s = await stored(p), t = s.memo?.[qid] ?? 0, a = engine(was).rating, b = engine(s).rating;
  const others = m => JSON.stringify(Object.entries(m || {}).filter(([x]) => x !== qid).sort());
  group(`${label}: ${on ? 'marking' : 'unmarking'} question ${k + 1} (${signed(pays)})`, [['the switch before', ready], ['one toast', toasts.join(' | ') === says, `${toasts.join(' | ')}, not ${says}`],
    ['the toast fits the screen', fits], ['stored mark', (on ? t : -t) >= from, String(t)], ['other marks kept', others(s.memo) === others(was.memo)],
    ['the switch after', (await state()) === String(on)], ['points', b - a === pays, `${a} to ${b}`]]);
}

/* acts, in order: [k, on, toast, points] presses a switch on the reading page; 'home' (by a click, in the same visit),
   'results' and 'profile' look at that screen */
async function memoPart(browser, name, { seed, view, dark = false, kind = 'mcq', acts }) {
  const phone = !!view.mobile, label = `memorizing, ${name} (${phone ? 'phone' : 'desktop'} ${dark ? 'dark' : 'light'})`;
  const p = await open(browser, { seed, view, dark });
  const pane = async when => { if (!phone) group(`${label}: the left pane of the reading page ${when}`, await leftPane(p, engine(await stored(p)))); };
  let reading = false;
  for (const [i, act] of acts.entries()) {
    if (Array.isArray(act)) {
      if (!reading) await openV4(p, (kind === 'written' ? WREAD : READ).path);
      if (!i) await pane('before');
      reading = true;
      await press(p, label, kind, ...act);
      if (!Array.isArray(acts[i + 1])) await pane('follows the marks');
      continue;
    }
    if (act === 'home' && reading) {
      await clickId(p, phone ? 'v4-tab-home' : 'v4-nav-home');
      await p.waitForSelector(id('v4-home'), { timeout: 10000 }).catch(() => {});
      await wait(400);
    } else await openV4(p, act === 'home' ? '' : act);
    reading = false;
    await { home, results: history, profile }[act](p, `${label}: ${act} after ${i} step${i === 1 ? '' : 's'}`, engine(await stored(p)), phone);
  }
  R.check(`${label}: no errors`, ...clean(p));
  await p.close();
}

const ON = 'Marked as memorized', OFF = 'Memorized mark removed';
const paid = n => `${ON} · +1 point (${n} of 20 today)`;
/* no exam: three marks start the rating, taking them back ends it */
const FROM_ZERO = [[0, true, paid(1), 1], [1, true, paid(2), 1], [2, true, paid(3), 1], 'home', 'results', 'profile',
  [0, false, `${OFF} · −1 point`, -1], [1, false, `${OFF} · −1 point`, -1], [2, false, `${OFF} · −1 point`, -1], 'home'];

/* 19 points today; the mark after the 20th pays nothing until an earlier one is taken back */
function dayMemo(few) {
  return { seed: { ...few, memo: { ...few.memo, ...marks(19, today()) } }, view: DESKTOP,
    acts: [[0, true, paid(20), 1], [1, true, `${ON} · today's 20 points are earned`, 0], 'home', 'profile', [0, false, OFF, 0], [1, false, `${OFF} · −1 point`, -1]] };
}
/* 99 points on five days since the last exam */
function examMemo() {
  const memo = Object.assign({}, ...[20, 20, 20, 20, 19].map((n, i) => marks(n, at(9 - i))));
  return { seed: progress([mcqResult('old', at(10), 20, 1, 18, 2)], [], memo), view: PHONE, dark: true,
    acts: [[0, true, paid(1), 1], [1, true, `${ON} · take an exam to earn more points`, 0], 'home', 'results', [1, false, OFF, 0]] };
}
/* the first four questions of the page are right in an exam, the fifth is not */
function knownMemo() {
  return { seed: progress([mcqResult('known', at(1), 4, 1, 4, 0, READ.ids.slice(0, 4))]), view: PHONE,
    acts: [[0, true, ON, 0], [4, true, paid(1), 1], 'home', [0, false, OFF, 0]] };
}
/* exams up to yesterday and marks today that end at 399 */
function pupilMemo() {
  const seed = historyFor(385, 399);
  seed.memo = marks(399 - engine(seed).rating, today());
  const r = engine(seed);
  R.check('memorizing: the seed for Pupil rates 399', r.rating === 399 && r.max === 399, `${r.rating}, highest ${r.max}`);
  return { seed, view: DESKTOP, dark: true,
    acts: [[0, true, '+1 point · You are now a Pupil!', 1], 'home', 'profile', [0, false, `${OFF} · −1 point`, -1], 'home'] };
}

const browser = await launch();
try {
  const none = progress(), few = fewExams();
  /* the long parts first, so the tabs end together */
  const parts = [
    ['promotion', b => examPart(b, 'promotion', { seed: justBelow('specialist', 12), n: 6, ok: 6, view: DESKTOP, promotes: 'specialist' })],
    ['promotion still', b => examPart(b, 'promotion', { seed: justBelow('expert', 6), n: 6, ok: 6, view: PHONE, dark: true, reduce: true, promotes: 'expert' })],
    ['first', b => examPart(b, 'first exam', { seed: none, n: 5, ok: 5, view: PHONE })],
    ['loss', b => examPart(b, 'loss', { seed: historyFor(1450, 1550), n: 5, ok: 1, view: DESKTOP, dark: true })],
    ['memo', b => memoPart(b, 'no exam', { seed: none, view: PHONE, acts: FROM_ZERO })],
    ['memo', b => memoPart(b, 'no exam', { seed: none, view: DESKTOP, dark: true, acts: FROM_ZERO })],
    ['memo day', b => memoPart(b, '19 points today', dayMemo(few))], ['memo exam', b => memoPart(b, '99 points since the exam', examMemo())],
    ['memo pupil', b => memoPart(b, '399 points', pupilMemo())], ['memo known', b => memoPart(b, 'a question right in an exam', knownMemo())],
    ['memo written', b => memoPart(b, 'a written question', { seed: few, view: DESKTOP, kind: 'written', acts: [[0, true, paid(1), 1], 'home', 'results'] })],
    ...RANKS.map((k, i) => [k.key, b => rankPart(b, i)]).reverse(),
    ['few', b => plainPart(b, 'few exams', few, PHONE, true)], ['few', b => plainPart(b, 'few exams', few, DESKTOP, false)],
    ['none', b => plainPart(b, 'no exam', none, PHONE, false)], ['none', b => plainPart(b, 'no exam', none, DESKTOP, true)],
  ];
  const only = (process.argv.find(a => a.startsWith('--only=')) || '').slice(7).split(',').filter(Boolean);
  const queue = parts.filter(([name]) => !only.length || only.some(o => name.split(' ').includes(o)));
  R.check('there are parts to run', queue.length > 0);
  await Promise.all(Array.from({ length: TABS }, async () => {
    for (let x = queue.shift(); x; x = queue.shift()) {
      try { await x[1](browser); } catch (e) { R.check(`${x[0]}: ran to the end`, false, short(e && e.stack || e, 400)); }
    }
  }));
} finally {
  await shutdown(browser);
}
process.exit(R.done('v4-rating') ? 1 : 0);
