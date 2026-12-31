import { DARK_KEY, LS_KEY, clickId, launch, liveMcq, newPage, option, reporter, short, shutdown, siteData, wait } from './harness.mjs';
import { DESKTOP, PHONE, dataJson, has, isDarkUi, issues, noHScroll, openV4, pathOf, tapTargets, textOf } from './v4-kit.mjs';
import {
  BOX_DAYS, HIDDEN, MASTERED, SESSION_SIZE, buildDeck, dayOf, deckCounts, dueQueue, forecast, requeue,
} from '../src/lib/flashcards.ts';

/* Flashcards (src/lib/flashcards.ts, src/features/flash/useDeck.ts, src/features/v4/flash): every MCQ answered wrong in an
   exam of the seeded Exam History is a card on a Leitner schedule. Every expectation is worked out here by the engine
   itself (run in node on the same progress, filtered the way useDeck filters: ids still in the bank, the question source
   setting), from real MCQ ids of the built data (ids.json, mcq/<subject>.json), so a content change cannot fail it.
   Parts: no history (empty overview, no Home count, no badge); a seeded history (overview number, stats, 7-day forecast,
   subject rows, Home card, side navigation badge, MCQ hub tile, result page banner); a full review session (progress,
   verdict against the revealed right option, next review text, the stored card after every answer, a wrong card back in
   the same session, end screen, back to the overview); hiding and restoring a card; one subject's review; a new exam
   mistake after a review sends the card back; more than one session of cards (Continue); the keyboard (1, Enter, H);
   phone 390 px and desktop, light and dark (no sideways scroll, 44 px targets, no page errors); the question source
   setting; an unknown subject.
   Run: SITE_DIR=<build> PORT=8971 node tests/v4-flash.mjs   (--only=review,hide runs the parts with these words) */

const R = reporter();
const ONLY = (option('only') || '').split(',').filter(Boolean);
const want = name => !ONLY.length || ONLY.some(w => name.includes(w));

const id = s => `[data-testid="${s}"]`;
const norm = s => String(s ?? '').replace(/\s+/g, ' ').trim();
const ints = s => (String(s ?? '').match(/\d+/g) || []).map(Number);
const plain = s => norm(s).replace(/(\d),(\d)/g, '$1$2');

async function waitFor(test, timeout = 10000) {
  const end = Date.now() + timeout;
  while (Date.now() < end) {
    if (await test().catch(() => false)) return true;
    await wait(100);
  }
  return false;
}

/* one check for a list of [what, ok, seen]: the line names what failed */
function group(name, list) {
  const bad = list.filter(x => !x[1]);
  return R.check(name, !bad.length, short(bad.map(([what, , seen]) => `${what}${seen === undefined ? '' : ` (${seen})`}`).join(' | '), 700));
}

/* ---- the bank: real gradable MCQs of two subjects, of each source ---- */

const IDS = siteData('ids');
const INFO = new Map(IDS.mcq.map(([qid, t, s]) => [qid, { topic: IDS.topics[t], source: s ? 'practice' : 'previous' }]));
const BANKS = new Map();
function bankOf(topic) {
  if (!BANKS.has(topic)) BANKS.set(topic, dataJson(`mcq/${encodeURIComponent(topic)}.json`));
  return BANKS.get(topic);
}
const gradable = q => q.answer !== null && q.answer !== undefined && Array.isArray(q.options) && q.options.length > 2 && !q.conflict
  && INFO.has(q.id);
const pickIds = (topic, source, n) => {
  const got = bankOf(topic).filter(q => gradable(q) && INFO.get(q.id).source === source).slice(0, n);
  if (got.length < n) throw new Error(`only ${got.length} gradable ${source} MCQs in ${topic}`);
  return got;
};
const TOPIC_A = liveMcq('database').topic;
const TOPIC_B = [liveMcq('c-programming').topic, ...IDS.topics].find(t => t !== TOPIC_A
  && bankOf(t).filter(q => gradable(q) && INFO.get(q.id).source === 'previous').length >= 30);
const QA = pickIds(TOPIC_A, 'previous', 30);
const QB = pickIds(TOPIC_B, 'previous', 30);
const PRACTICE = pickIds(TOPIC_A, 'practice', 1)[0];
const Q = new Map([...QA, ...QB, PRACTICE].map(q => [q.id, q]));

/* ---- the seeded progress ---- */

/* midday, `days` days ago in the local time zone, plus some minutes: never near a day boundary */
function at(days, minutes = 0) {
  const d = new Date();
  d.setDate(d.getDate() - days);
  d.setHours(12, minutes, 0, 0);
  return d.toISOString();
}
const progress = (results = [], extra = {}) => ({
  results, practice: [], written: [], writtenResults: [], drafts: {}, bookmarks: [], settings: { profileName: 'Rahim', cut: 50 }, course: {},
  ...extra,
});

/* an exam over these questions: the ids in `wrong` answered wrong, the rest right */
function result(file, when, qs, wrong) {
  const bad = new Set(wrong.map(q => q.id));
  const answers = qs.map((q, i) => {
    const miss = bad.has(q.id);
    return {
      id: q.id, n: i + 1, topic: INFO.get(q.id).topic, chosen: miss ? (q.answer + 1) % q.options.length : q.answer, correct_idx: q.answer,
      status: miss ? 'wrong' : 'correct',
    };
  });
  const ok = answers.length - bad.size;
  return {
    exam_id: 'custom', exam_title: `Flash ${file}`, submitted_at: when, time_used_sec: 60, time_limit_sec: qs.length * 36, auto_submitted: false,
    marks: { correct: 1, wrong: -0.25 }, score: ok - bad.size * 0.25, max_score: qs.length, correct: ok, wrong: bad.size, skipped: 0, answers,
    file: `${file}.json`,
  };
}

/* the main history: 5 cards (3 of subject A, 2 of B), A0 wrong in two exams, and a third exam with no mistake */
const [A0, A1, A2, A3, A4] = QA, [B0, B1, B2, B3] = QB;
const E1 = result('flash-e1', at(5), [A0, A1, B0, A3, B2], [A0, A1, B0]);
const E2 = result('flash-e2', at(3), [A0, B1, A2, B3], [A0, B1, A2]);
const E3 = result('flash-e3', at(2), [A3, A4, B2, B3], []);
const BASE = () => progress([E1, E2, E3]);
const BASE_IDS = [...new Set([A0, A1, B0, B1, A2].map(q => q.id))];

/* ---- the engine on a progress, the way useDeck filters it ---- */

function engine(p, now = Date.now()) {
  const today = dayOf(now), src = (p.settings && p.settings.questionSource) || 'both';
  const cards = [];
  for (const c of buildDeck(p.results || [], p.cards, today)) {
    const info = INFO.get(c.id);
    if (info && (src === 'both' || src === info.source)) cards.push({ ...c, topic: info.topic });
  }
  const rows = new Map();
  for (const c of cards) {
    if (c.status === 'hidden' || c.status === 'mastered') continue;
    const r = rows.get(c.topic) || { topic: c.topic, due: 0, total: 0 };
    r.total++;
    if (c.status === 'new' || c.status === 'due') r.due++;
    rows.set(c.topic, r);
  }
  return {
    today, cards, counts: deckCounts(cards), week: forecast(cards, today), topics: [...rows.values()],
    queue: topic => dueQueue(cards, topic).map(c => c.id), card: cid => cards.find(c => c.id === cid),
  };
}

/* ---- pages ---- */

const stored = p => p.evaluate(k => JSON.parse(localStorage.getItem(k) || '{}'), LS_KEY);
const storedCards = async p => (await stored(p)).cards || {};

async function open(browser, seed, { view = DESKTOP, dark = false } = {}) {
  const p = await newPage(browser, view);
  const values = { [LS_KEY]: JSON.stringify(seed), [DARK_KEY]: dark ? '1' : '' };
  await p.evaluateOnNewDocument(values => {
    try {
      if (window.top !== window || sessionStorage.getItem('__flash')) return;
      sessionStorage.setItem('__flash', '1');
      for (const [k, v] of Object.entries(values)) localStorage.setItem(k, v);
    } catch { /* storage blocked */ }
  }, values);
  return p;
}

const OVERVIEW_READY = ['flash-due', 'flash-empty', 'flash-caught-up'];
const REVIEW_READY = ['flash-q', 'flash-none', 'flash-done'];
async function ready(p, ids, timeout = 15000) {
  return waitFor(() => p.evaluate(ids => ids.some(i => document.querySelector(`[data-testid="${i}"]`)), ids), timeout);
}
async function overview(p) {
  await openV4(p, 'flashcards');
  return ready(p, OVERVIEW_READY);
}
async function review(p, topic) {
  await openV4(p, 'flashcards/review' + (topic ? '/' + encodeURIComponent(topic) : ''));
  return ready(p, REVIEW_READY);
}

const text = async (p, tid) => norm(await textOf(p, tid));
/* the text and aria-label of an element (the forecast bars may say their count only in the label) */
const said = (p, tid) => p.$eval(id(tid), e => `${e.innerText || ''} ${e.getAttribute('aria-label') || ''} ${
  [...e.querySelectorAll('[aria-label]')].map(x => x.getAttribute('aria-label')).join(' ')}`).catch(() => null);
const holds = (s, n) => s !== null && ints(plain(s)).includes(n);
const progressOf = async p => {
  const m = (await text(p, 'flash-progress')).match(/(\d+)\s*\/\s*(\d+)/);
  return m ? [Number(m[1]), Number(m[2])] : null;
};
const clean = p => {
  const bad = [...issues(p), ...p.nativeDialogs.map(d => 'dialog: ' + d)];
  return ['no page errors, failed requests or native dialogs', !bad.length, short(bad.join(' | '), 300)];
};

/* the overview against the engine: the due number, the four stats, the 7 bars, a row per subject */
async function overviewChecks(p, e) {
  const list = [];
  if (!e.counts.total && !e.counts.hidden) {
    list.push(['flash-empty shown', await has(p, 'flash-empty')], ['flash-empty-start', await has(p, 'flash-empty-start')]);
    return list;
  }
  const due = await text(p, 'flash-due');
  if (e.counts.due) list.push(['flash-due', holds(due, e.counts.due), `${due}, want ${e.counts.due}`], ['no caught-up', !(await has(p, 'flash-caught-up'))]);
  else {
    list.push(['flash-caught-up when nothing is due', await has(p, 'flash-caught-up')], ['no due number, no Start', !(await has(p, 'flash-due')) && !(await has(p, 'flash-start'))]);
    list.push(['caught up: when the next card is due, and more practice', (await has(p, 'flash-next')) && (await has(p, 'flash-more'))]);
  }
  list.push(['no flash-empty while the deck has cards', !(await has(p, 'flash-empty'))]);
  for (const [k, n] of [['due', e.counts.due], ['learning', e.counts.learning], ['mastered', e.counts.mastered], ['total', e.counts.total]]) {
    const s = await text(p, `flash-stat-${k}`);
    list.push([`flash-stat-${k}`, holds(s, n), `${s}, want ${n}`]);
  }
  list.push(['flash-forecast', await has(p, 'flash-forecast')]);
  for (let i = 0; i < 7; i++) {
    const s = await said(p, `flash-forecast-${i}`);
    list.push([`flash-forecast-${i}`, holds(s, e.week[i]), `${norm(s)}, want ${e.week[i]}`]);
  }
  list.push(['forecast-0 equals the due number', e.week[0] === e.counts.due, `${e.week[0]} / ${e.counts.due}`]);
  /* "6 of 10 cards due"; a row with nothing due says so */
  for (const r of e.topics) {
    const s = await text(p, `flash-topic-${r.topic}`);
    const ok = r.due ? new RegExp(`\\b${r.due} of ${r.total} cards? due`).test(plain(s)) : /nothing due/i.test(s);
    list.push([`flash-topic-${r.topic}`, ok, `${s}, want ${r.due} of ${r.total} due`]);
  }
  const rows = await p.$$eval('[data-testid^="flash-topic-"]', l => l.map(e => e.getAttribute('data-testid').slice('flash-topic-'.length))
    .filter(t => !t.endsWith('-meter')));
  const extra = rows.filter(t => !e.topics.some(r => r.topic === t));
  list.push(['no subject row the engine does not have', !extra.length, extra.join(', ')]);
  list.push(['flash-start', !e.counts.due || await has(p, 'flash-start')], ['flash-how', await has(p, 'flash-how')]);
  list.push(['flash-hidden only with hidden cards', (await has(p, 'flash-hidden')) === e.counts.hidden > 0]);
  return list;
}

/* the question id the review shows: the React key or a prop of the question card's tree, else null */
const shownId = p => p.evaluate(() => {
  const el = document.querySelector('[data-testid="flash-q"]');
  if (!el) return null;
  const k = Object.keys(el).find(x => x.startsWith('__reactFiber$'));
  const hex = v => (typeof v === 'string' && /^[0-9a-f]{12}$/.test(v) ? v : null);
  for (let f = k ? el[k] : null, n = 0; f && n < 40; f = f.return, n++) {
    const props = f.memoizedProps || {};
    const hit = hex(f.key) || hex(typeof f.key === 'string' ? f.key.split('-')[0] : null) || hex(props.id) || hex(props.card && props.card.id) || hex(props.qid);
    if (hit) return hit;
  }
  return null;
});

/* the id whose stored card changed between two reads, and its new state */
const changed = (before, after) => Object.keys(after).filter(k => JSON.stringify(before[k]) !== JSON.stringify(after[k]));

/* what flash-next-due must say for a stored state */
function nextDueOk(s, state, today) {
  if (!state) return false;
  if (state[0] >= MASTERED) return /mastered/i.test(s);
  const days = state[1] - today;
  if (days <= 0) return /moment/i.test(s);
  if (days === 1) return /\b1 day\b|tomorrow/i.test(s);
  return new RegExp(`\\b${days} days\\b`).test(s);
}

/* answer the card on screen (right or wrong on purpose, from the data), check the reveal, the verdict, the stored card
   and the next review line; returns the id answered */
async function answerOne(p, label, expected, right, list) {
  await p.waitForSelector(id('flash-q'), { visible: true, timeout: 10000 });
  const seen = (await shownId(p)) || expected;
  const q = Q.get(seen) || Q.get(expected);
  const pick = right ? q.answer : (q.answer + 1) % q.options.length;
  const before = await storedCards(p);
  const prog = await stored(p);
  const today = dayOf(Date.now());
  const card = engine(prog).card(seen);
  const subj = await text(p, 'flash-subject'), wr = await text(p, 'flash-wrongs');
  list.push([`${label}: flash-subject names a subject`, subj.length > 1, subj]);
  list.push([`${label}: flash-wrongs counts the exam mistakes`, !!card && (card.wrongs === 1 ? /\bonce\b/i.test(wr) : holds(wr, card.wrongs)), `${wr}, want ${card && card.wrongs}`]);
  await clickId(p, `flash-q-opt${pick}`, 8000);
  const shown = await p.waitForSelector(id('flash-verdict'), { visible: true, timeout: 8000 }).then(() => true).catch(() => false);
  list.push([`${label}: verdict shown`, shown]);
  const verdict = await text(p, 'flash-verdict');
  const state = await p.$eval(id(`flash-q-opt${pick}`), e => e.getAttribute('data-state')).catch(() => null);
  const rightShown = await p.$eval(id(`flash-q-opt${q.answer}`), e => e.getAttribute('data-state')).catch(() => null);
  list.push([`${label}: the right option is revealed`, rightShown === 'right', rightShown]);
  list.push([`${label}: picked option ${right ? 'right' : 'wrong'} on screen`, state === (right ? 'right' : 'wrong'), state]);
  list.push([`${label}: verdict says ${right ? 'Correct' : 'Wrong'}`, right ? /correct/i.test(verdict) && !/wrong/i.test(verdict) : /wrong/i.test(verdict), verdict]);
  let after = before;
  await waitFor(async () => { after = await storedCards(p); return changed(before, after).length > 0; }, 5000);
  const diff = changed(before, after);
  const got = diff[0];
  list.push([`${label}: one stored card changed, the one expected`, diff.length === 1 && got === expected, `${diff.join(',')} vs ${expected}${seen !== expected ? ` (shown ${seen})` : ''}`]);
  const cardBefore = engine(prog).card(got || expected);
  const s = after[got || expected];
  const wantBox = right ? Math.min(MASTERED, Math.max(0, cardBefore ? cardBefore.box : 0) + 1) : 0;
  const wantDue = !right || wantBox >= MASTERED ? today : today + BOX_DAYS[wantBox];
  list.push([`${label}: stored [box, due]`, !!s && s[0] === wantBox && s[1] === wantDue, `${JSON.stringify(s)}, want [${wantBox}, ${wantDue}, ..]`]);
  const nd = await text(p, 'flash-next-due');
  list.push([`${label}: next review line`, nextDueOk(nd, s, today), `${nd} for ${JSON.stringify(s)}`]);
  list.push([`${label}: flash-hide offered`, await has(p, 'flash-hide')]);
  list.push([`${label}: flash-explain only with an explanation`, (await has(p, 'flash-explain')) === !!q.hasExpl, `hasExpl ${q.hasExpl}`]);
  return got || expected;
}

async function next(p) {
  const was = await progressOf(p);
  await clickId(p, 'flash-next', 8000);
  await waitFor(async () => (await has(p, 'flash-done')) || (!(await has(p, 'flash-verdict')) && JSON.stringify(await progressOf(p)) !== JSON.stringify(was)), 8000);
}

/* a whole session: the first card answered wrong, everything else right; the queue is the engine's (snapshot at the start,
   SESSION_SIZE cards, a wrong card back AGAIN_GAP cards later). Returns [answers, right answers, wrong answers, cards] */
async function session(p, label, topic, wrongFirst, list) {
  const e = engine(await stored(p));
  let queue = e.queue(topic).slice(0, SESSION_SIZE);
  const cards = queue.length;
  const first = await progressOf(p);
  list.push([`${label}: flash-progress 1 / ${cards}`, !!first && first[0] === 1 && first[1] === cards, JSON.stringify(first)]);
  let steps = 0, rights = 0, wrongs = 0, back = null, last = 1, lastPr = first;
  while (queue.length && steps < cards * 2 + 2) {
    const expected = queue[0];
    const right = !(wrongFirst && steps === 0);
    if (wrongFirst && steps === 0) back = expected;
    const pr = await progressOf(p);
    /* a card shown again may or may not count as a new step: the place moves on by at most one, the total is the cards
       or the cards plus the repeats so far */
    if (steps) {
      list.push([`${label}: progress at answer ${steps + 1}`, !!pr && pr[0] >= last && pr[0] <= steps + 1 && pr[0] > 0
        && (pr[1] === cards || pr[1] === cards + wrongs), `${JSON.stringify(pr)} after ${JSON.stringify(lastPr)}`]);
    }
    if (pr) { last = pr[0]; lastPr = pr; }
    if (back && steps > 0 && expected === back) list.push([`${label}: the wrong card came back in the session`, true]);
    const did = await answerOne(p, `${label} #${steps + 1}`, expected, right, list);
    queue = requeue(queue, did, right);
    steps++;
    right ? rights++ : wrongs++;
    await next(p);
  }
  if (back) list.push([`${label}: the wrong card was shown again`, steps === cards + 1, `${steps} answers for ${cards} cards`]);
  return [steps, rights, wrongs, cards];
}

async function doneChecks(p, label, [steps, rights, wrongs, cards], list) {
  const done = await p.waitForSelector(id('flash-done'), { visible: true, timeout: 8000 }).then(() => true).catch(() => false);
  list.push([`${label}: flash-done`, done]);
  const r = ints(await text(p, 'flash-done-right'))[0], w = ints(await text(p, 'flash-done-wrong'))[0];
  /* per answer, per card's first try or per card's last try */
  const okCounts = (r === rights && w === wrongs) || (r === cards - wrongs && w === wrongs) || (r === cards && w === 0);
  list.push([`${label}: done counts add up`, okCounts, `right ${r}, wrong ${w}; ${steps} answers (${rights} right) over ${cards} cards`]);
}

/* ---- the parts ---- */

async function noHistory(browser) {
  const p = await open(browser, progress([]));
  const list = [];
  list.push(['overview loads', await overview(p)]);
  list.push(['flash-home', await has(p, 'flash-home')], ['flash-empty', await has(p, 'flash-empty')], ['flash-empty-start', await has(p, 'flash-empty-start')]);
  list.push(['no due number', !(await has(p, 'flash-due'))], ['no Start', !(await has(p, 'flash-start'))]);
  await clickId(p, 'flash-empty-start', 5000).catch(() => {});
  await waitFor(async () => pathOf(p) === '/v4/mcq/custom', 5000);
  list.push(['the empty-state button opens Custom Exam', pathOf(p) === '/v4/mcq/custom', pathOf(p)]);
  await overview(p);
  list.push(['side navigation item', await has(p, 'v4-nav-flash')], ['no badge', !(await has(p, 'v4-nav-flash-badge'))]);
  await openV4(p, '');
  await p.waitForSelector(id('v4-home'), { timeout: 10000 }).catch(() => {});
  list.push(['Home: no Flashcards card without cards', !(await has(p, 'home-flash'))]);
  list.push(['no badge on Home', !(await has(p, 'v4-nav-flash-badge'))]);
  await review(p);
  list.push(['review with no cards: flash-none', await has(p, 'flash-none')], ['no question', !(await has(p, 'flash-q'))]);
  list.push(clean(p));
  group('no history: empty overview, no Home count, no badge, nothing to review', list);
  await p.close();
}

async function seeded(browser) {
  const seed = BASE(), e = engine(seed);
  const list = [];
  list.push(['the seed has one card per distinct wrong id', e.counts.total === BASE_IDS.length && e.counts.due === BASE_IDS.length, JSON.stringify(e.counts)]);
  const rows = Object.fromEntries(e.topics.map(r => [r.topic, r.due]));
  list.push(['the seed has 3 cards of A and 2 of B', rows[TOPIC_A] === 3 && rows[TOPIC_B] === 2, JSON.stringify(rows)]);
  const p = await open(browser, seed);
  list.push(['overview loads', await overview(p)], ['flash-home', await has(p, 'flash-home')], ['no flash-empty', !(await has(p, 'flash-empty'))]);
  list.push(...await overviewChecks(p, e));
  const crumbs = await p.$$eval(id('crumb'), l => l.map(x => x.innerText.trim())).catch(() => []);
  list.push(['crumbs end on Flashcards', crumbs[crumbs.length - 1] === 'Flashcards', crumbs.join(' > ')]);
  const badge = await said(p, 'v4-nav-flash-badge');
  list.push(['side navigation badge', holds(badge, e.counts.due), norm(badge)]);
  await openV4(p, '');
  await p.waitForSelector(id('home-flash'), { timeout: 10000 }).catch(() => {});
  const home = await text(p, 'home-flash-due');
  list.push(['Home card: N MCQs to revise today', holds(home, e.counts.due) && /to revise today/i.test(home), home]);
  list.push(['Home card note', await has(p, 'home-flash-note')], ['Home: Review now', await has(p, 'home-flash-start')]);
  list.push(['Home: no caught-up link while cards are due', !(await has(p, 'home-flash-open'))]);
  await clickId(p, 'home-flash-start', 8000).catch(() => {});
  await waitFor(async () => pathOf(p) === '/v4/flashcards/review', 5000);
  list.push(['Home Review now opens the review', pathOf(p) === '/v4/flashcards/review', pathOf(p)]);
  await openV4(p, 'mcq');
  list.push(['MCQ hub tile', await waitFor(() => has(p, 'mcq-hub-flash'), 8000)]);
  await openV4(p, 'result/' + encodeURIComponent(E1.file));
  await p.waitForSelector(id('res-hero'), { timeout: 10000 }).catch(() => {});
  const banner = await waitFor(() => has(p, 'result-flash'), 8000);
  const bt = await text(p, 'result-flash');
  const wrongIn = new Set(E1.answers.filter(a => a.status === 'wrong').map(a => a.id)).size;
  list.push(['result page banner', banner && new RegExp(`\\b${wrongIn} wrong answers? (added to|are in|is in) Flashcards`).test(bt), `${bt}, want ${wrongIn}`]);
  list.push(['result banner review link', await has(p, 'result-flash-review')]);
  await clickId(p, 'result-flash-review', 8000).catch(() => {});
  await waitFor(async () => pathOf(p) === '/v4/flashcards/review', 5000);
  list.push(['the banner link opens the review', pathOf(p) === '/v4/flashcards/review', pathOf(p)]);
  await openV4(p, 'result/' + encodeURIComponent(E3.file));
  await p.waitForSelector(id('res-hero'), { timeout: 10000 }).catch(() => {});
  await wait(500);
  list.push(['no banner on an exam without mistakes', !(await has(p, 'result-flash'))]);
  list.push(clean(p));
  group('seeded history: overview, stats, forecast, subjects, Home, badge, MCQ hub, result banner', list);
  await p.close();
}

async function fullReview(browser) {
  const p = await open(browser, BASE());
  const list = [];
  list.push(['overview loads', await overview(p)]);
  await clickId(p, 'flash-start', 8000).catch(() => {});
  await waitFor(async () => pathOf(p) === '/v4/flashcards/review', 5000);
  list.push(['Start opens the review', pathOf(p) === '/v4/flashcards/review', pathOf(p)]);
  if (pathOf(p) !== '/v4/flashcards/review') await review(p);
  list.push(['review loads', await ready(p, REVIEW_READY)], ['flash-review', await has(p, 'flash-review')]);
  const crumbs = await p.$$eval(id('crumb'), l => l.map(x => x.innerText.trim())).catch(() => []);
  list.push(['crumbs: Flashcards > Review', crumbs.includes('Flashcards') && /^Review/.test(crumbs[crumbs.length - 1] || ''), crumbs.join(' > ')]);
  const stats = await session(p, 'all', null, true, list);
  await doneChecks(p, 'all', stats, list);
  list.push(['no Continue when nothing more is due', !(await has(p, 'flash-continue'))]);
  await clickId(p, 'flash-back', 8000).catch(() => {});
  await waitFor(async () => pathOf(p) === '/v4/flashcards', 5000);
  list.push(['flash-back returns to the overview', pathOf(p) === '/v4/flashcards', pathOf(p)]);
  await ready(p, OVERVIEW_READY);
  const e = engine(await stored(p));
  list.push(['the engine has nothing due after the session', e.counts.due === 0, JSON.stringify(e.counts)]);
  list.push(...await overviewChecks(p, e));
  list.push(['no badge with nothing due', !(await has(p, 'v4-nav-flash-badge'))]);
  await openV4(p, '');
  await p.waitForSelector(id('home-flash'), { timeout: 10000 }).catch(() => {});
  list.push(['Home: All caught up', /all caught up/i.test(await text(p, 'home-flash-due')), await text(p, 'home-flash-due')]);
  list.push(['Home: caught-up link, no Review now', (await has(p, 'home-flash-open')) && !(await has(p, 'home-flash-start'))]);
  await clickId(p, 'home-flash-open', 8000).catch(() => {});
  await waitFor(async () => pathOf(p) === '/v4/flashcards', 5000);
  list.push(['the caught-up link opens the overview', pathOf(p) === '/v4/flashcards', pathOf(p)]);
  list.push(clean(p));
  group('review: progress, reveal, verdict, next review, stored cards, the wrong card again, end screen, back', list);
  await p.close();
}

async function hideRestore(browser) {
  const seed = BASE();
  const p = await open(browser, seed);
  const list = [];
  /* hide the card on screen (answered first when the screen offers hiding only after an answer); returns its id */
  const hideShown = async label => {
    const target = engine(await stored(p)).queue()[0];
    if (!(await has(p, 'flash-hide'))) await answerOne(p, `${label}: before hiding`, target, true, []);
    const pre = engine(await stored(p)).card(target);
    await clickId(p, 'flash-hide', 8000).catch(() => {});
    let cards = {};
    const hid = await waitFor(async () => { cards = await storedCards(p); return cards[target] && cards[target][0] === HIDDEN; }, 5000);
    list.push([`${label}: the card is stored hidden`, hid, JSON.stringify(cards[target])]);
    list.push([`${label}: the undo bar`, await waitFor(() => has(p, 'flash-undo-bar'), 5000) && (await has(p, 'flash-undo'))]);
    return [target, pre];
  };
  list.push(['review loads', await review(p)]);
  /* Undo puts the card back exactly as it was before the hide */
  const [undone, pre] = await hideShown('first hide');
  await clickId(p, 'flash-undo', 5000).catch(() => {});
  let back = null;
  await waitFor(async () => { back = engine(await stored(p)).card(undone); return back && back.status !== 'hidden'; }, 5000);
  const dueNow = c => c.status === 'new' || c.status === 'due';
  list.push(['Undo restores the card as it was (box, due day, due or not)', !!back && !!pre && dueNow(back) === dueNow(pre) && back.box === pre.box && back.due === pre.due,
    `${JSON.stringify(back && [back.status, back.box, back.due])} vs ${JSON.stringify(pre && [pre.status, pre.box, pre.due])}`]);
  list.push(['Undo: nothing else is hidden', engine(await stored(p)).counts.hidden === 0]);
  await review(p);
  const [first] = await hideShown('second hide');
  await waitFor(async () => (await has(p, 'flash-done')) || ((await has(p, 'flash-q')) && !(await has(p, 'flash-verdict')) && (await shownId(p)) !== first), 5000);
  const now = await shownId(p);
  list.push(['the next card is shown', (await has(p, 'flash-done')) || ((await has(p, 'flash-q')) && now !== first), String(now)]);
  list.push(['overview loads', await overview(p)]);
  const e = engine(await stored(p));
  const dueWant = e.cards.filter(c => c.id !== first && (c.status === 'new' || c.status === 'due')).length;
  list.push(['engine: one hidden', e.counts.hidden === 1 && e.counts.due === dueWant, JSON.stringify(e.counts)]);
  list.push(...await overviewChecks(p, e));
  list.push(['flash-hidden', await has(p, 'flash-hidden')]);
  if (!(await p.$(`${id('flash-restore-' + first)}`).then(h => h && h.isVisible()).catch(() => false))) await clickId(p, 'flash-hidden-head', 5000).catch(() => {});
  list.push(['the hidden card is listed', await waitFor(() => has(p, 'flash-restore-' + first), 5000)]);
  await clickId(p, 'flash-restore-' + first, 5000).catch(() => {});
  let cards = {};
  const restoredOk = await waitFor(async () => { cards = await storedCards(p); return cards[first] && cards[first][0] === 0; }, 5000);
  list.push(['restored: stored in box 0, due today', restoredOk && cards[first][1] === dayOf(Date.now()), JSON.stringify(cards[first])]);
  await waitFor(async () => !(await has(p, 'flash-restore-' + first)), 5000);
  list.push(['no longer listed as hidden', !(await has(p, 'flash-restore-' + first))]);
  const due = await text(p, 'flash-due'), full = engine(await stored(p)).counts.due;
  list.push(['due back up by the restored card', full === dueWant + 1 && holds(due, full), `${due}, want ${full}`]);
  list.push(clean(p));
  group('hide and restore: I know this, the hidden list, restore', list);
  await p.close();
}

async function topicReview(browser) {
  const seed = BASE(), e = engine(seed), row = e.topics.find(r => r.topic === TOPIC_A);
  const p = await open(browser, seed);
  const list = [];
  list.push(['overview loads', await overview(p)]);
  await clickId(p, 'flash-topic-' + TOPIC_A, 8000).catch(() => {});
  const path = '/v4/flashcards/review/' + TOPIC_A;
  await waitFor(async () => pathOf(p) === path, 5000);
  list.push(['the subject row opens its review', pathOf(p) === path, pathOf(p)]);
  if (pathOf(p) !== path) await review(p, TOPIC_A);
  list.push(['review loads', await ready(p, REVIEW_READY)]);
  const pr = await progressOf(p);
  list.push(['flash-progress total is the row\'s due', !!pr && pr[1] === row.due, `${JSON.stringify(pr)}, want ${row.due}`]);
  const crumbs = await p.$$eval(id('crumb'), l => l.map(x => x.innerText.trim())).catch(() => []);
  list.push(['last crumb names the review of the subject', /^Review: ./.test(crumbs[crumbs.length - 1] || ''), crumbs.join(' > ')]);
  const stats = await session(p, TOPIC_A, TOPIC_A, false, list);
  list.push(['only the subject\'s cards were shown', stats[3] === row.due]);
  const after = await storedCards(p);
  const touched = Object.keys(after).filter(k => INFO.get(k).topic !== TOPIC_A);
  list.push(['no card of another subject was answered', !touched.length, touched.join(',')]);
  await doneChecks(p, TOPIC_A, stats, list);
  await clickId(p, 'flash-back', 8000).catch(() => {});
  await waitFor(async () => pathOf(p) === '/v4/flashcards', 5000);
  await ready(p, OVERVIEW_READY);
  const now = engine(await stored(p));
  const due = await text(p, 'flash-due');
  list.push(['back on the overview: due went down by the subject\'s cards', now.counts.due === e.counts.due - row.due && holds(due, now.counts.due), `${due}, want ${now.counts.due}`]);
  /* the direct link */
  await review(p, TOPIC_B);
  const prB = await progressOf(p), rowB = e.topics.find(r => r.topic === TOPIC_B);
  list.push(['direct link to subject B: its due', !!prB && prB[1] === rowB.due, `${JSON.stringify(prB)}, want ${rowB.due}`]);
  list.push(clean(p));
  group('one subject\'s review: progress total, only its cards, due after', list);
  await p.close();
}

async function newMistake(browser) {
  const today = dayOf(Date.now()), min = ms => Math.floor(ms / 60000);
  /* A1 was reviewed 4 days ago (after E1, its only mistake so far) and is due in 3 days; a new exam yesterday got it wrong
     again. B0 was reviewed an hour ago, after every exam: it stays scheduled. */
  const E4 = result('flash-e4', at(1), [A1, A3], [A1]);
  const seed = progress([E1, E2, E3, E4], {
    cards: { [A1.id]: [2, today + 3, min(Date.parse(at(4)))], [B0.id]: [2, today + 3, min(Date.now()) - 60] },
  });
  const e = engine(seed);
  const list = [];
  list.push(['engine: A1 back to new, box 0, due', e.card(A1.id).status === 'new' && e.card(A1.id).box === 0, JSON.stringify(e.card(A1.id))]);
  list.push(['engine: B0 later, in 3 days', e.card(B0.id).status === 'later' && e.week[3] === 1, JSON.stringify(e.card(B0.id))]);
  const p = await open(browser, seed);
  list.push(['overview loads', await overview(p)]);
  list.push(...await overviewChecks(p, e));
  await review(p);
  const pr = await progressOf(p);
  list.push(['the review holds the reset card and not the scheduled one', !!pr && pr[1] === e.counts.due && e.queue().includes(A1.id) && !e.queue().includes(B0.id), JSON.stringify(pr)]);
  list.push(clean(p));
  group('a new exam mistake after a review sends the card back to due', list);
  await p.close();
}

async function continueSession(browser) {
  /* SESSION_SIZE + 2 cards: one session, then Continue offers the rest */
  const many = [...QA, ...QB].slice(0, SESSION_SIZE + 2);
  const seed = progress([result('flash-many', at(2), many, many)]);
  const e = engine(seed);
  const p = await open(browser, seed);
  const list = [];
  list.push(['review loads', await review(p)]);
  const pr = await progressOf(p);
  list.push([`a session is ${SESSION_SIZE} cards`, !!pr && pr[1] === SESSION_SIZE, JSON.stringify(pr)]);
  const stats = await session(p, 'many', null, false, list);
  await doneChecks(p, 'many', stats, list);
  list.push(['Continue offered while cards are due', await has(p, 'flash-continue')]);
  await clickId(p, 'flash-continue', 8000).catch(() => {});
  await waitFor(() => has(p, 'flash-q'), 8000);
  const pr2 = await progressOf(p);
  list.push(['Continue starts a new session of the rest', !!pr2 && pr2[0] === 1 && pr2[1] === e.counts.due - SESSION_SIZE, JSON.stringify(pr2)]);
  list.push(clean(p));
  group('more cards than a session: Continue', list);
  await p.close();
}

async function keyboard(browser) {
  const seed = BASE(), q = engine(seed).queue();
  const p = await open(browser, seed);
  const list = [];
  list.push(['review loads', await review(p)]);
  await p.evaluate(() => document.activeElement && document.activeElement.blur && document.activeElement.blur());
  /* the number key of the right option, so the card moves on (a wrong card stays in the session and keeps its place) */
  const right = Q.get(q[0]).answer;
  let before = await storedCards(p);
  await p.keyboard.press(String(right + 1));
  list.push([`${right + 1} picks option ${right + 1}`, await waitFor(() => has(p, 'flash-verdict'), 5000)]);
  const st = await p.$eval(id(`flash-q-opt${right}`), e => e.getAttribute('data-state')).catch(() => null);
  list.push(['that option is picked, and right', st === 'right' && /correct/i.test(await text(p, 'flash-verdict')), st]);
  let after = before;
  await waitFor(async () => { after = await storedCards(p); return changed(before, after).length > 0; }, 5000);
  list.push(['the answer is stored', changed(before, after).join() === q[0], changed(before, after).join()]);
  await p.keyboard.press('Enter');
  await waitFor(async () => !(await has(p, 'flash-verdict')), 5000);
  const pr = await progressOf(p);
  list.push(['Enter goes to the next card', !!pr && pr[0] === 2 && !(await has(p, 'flash-verdict')), JSON.stringify(pr)]);
  before = await storedCards(p);
  const shown = (await shownId(p)) || null;
  await p.keyboard.press('h');
  await waitFor(async () => { after = await storedCards(p); return changed(before, after).length > 0; }, 5000);
  const hid = changed(before, after);
  list.push(['H hides the card', hid.length === 1 && after[hid[0]][0] === HIDDEN && (!shown || hid[0] === shown), `${hid.join(',')} ${JSON.stringify(after[hid[0]])}`]);
  list.push(clean(p));
  group('keyboard: 1 picks, Enter goes on, H hides', list);
  await p.close();
}

async function looks(browser) {
  for (const [vname, view] of [['phone 390', PHONE], ['desktop', DESKTOP]]) {
    for (const dark of [false, true]) {
      const label = `${vname} ${dark ? 'dark' : 'light'}`;
      const list = [];
      const p = await open(browser, BASE(), { view, dark });
      list.push(['overview loads', await overview(p)]);
      list.push(['dark mode as set', (await isDarkUi(p)) === dark]);
      list.push(['overview: no sideways scroll', await noHScroll(p)]);
      if (view === PHONE) list.push(['phone: due dot on the MCQ tab', await has(p, 'v4-tab-mcq-badge')]);
      const small = await tapTargets(p, id('flash-home'));
      list.push(['overview: 44 px targets', !small.length, small.join(', ')]);
      await review(p);
      list.push(['review: no sideways scroll', await noHScroll(p)]);
      const q = Q.get((await shownId(p)) || engine(BASE()).queue()[0]);
      await clickId(p, `flash-q-opt${q ? q.answer : 0}`, 8000).catch(() => {});
      await waitFor(() => has(p, 'flash-verdict'), 5000);
      list.push(['answered: no sideways scroll', await noHScroll(p)]);
      const smallR = await tapTargets(p, id('flash-review'));
      list.push(['review: 44 px targets', !smallR.length, smallR.join(', ')]);
      await p.close();
      const p2 = await open(browser, progress([]), { view, dark });
      list.push(['empty overview loads', await overview(p2)], ['empty: no sideways scroll', await noHScroll(p2)]);
      if (view === PHONE) list.push(['phone: no MCQ tab dot without cards', !(await has(p2, 'v4-tab-mcq-badge'))]);
      list.push(clean(p), clean(p2));
      await p2.close();
      group(`${label}: overview, review, empty state render without sideways scroll or errors`, list);
    }
  }
}

async function source(browser) {
  const E5 = result('flash-e5', at(1), [PRACTICE, A3], [PRACTICE]);
  for (const src of ['practice', 'previous', 'both']) {
    const seed = progress([E1, E2, E3, E5], { settings: { profileName: 'Rahim', cut: 50, questionSource: src } });
    const e = engine(seed);
    const list = [];
    const due = src === 'practice' ? 1 : src === 'previous' ? BASE_IDS.length : BASE_IDS.length + 1;
    list.push(['engine count for the source', e.counts.due === due, `${e.counts.due}, want ${due}`]);
    const p = await open(browser, seed);
    list.push(['overview loads', await overview(p)]);
    list.push(...await overviewChecks(p, e));
    if (src === 'practice') list.push([`no row for ${TOPIC_B} (previous-year only)`, !(await has(p, 'flash-topic-' + TOPIC_B))]);
    await review(p);
    const pr = await progressOf(p);
    list.push(['the review holds only the shown source', !!pr && pr[1] === due, JSON.stringify(pr)]);
    list.push(clean(p));
    group(`question source '${src}': cards of that source only`, list);
    await p.close();
  }
}

async function unknownTopic(browser) {
  const p = await open(browser, BASE());
  const list = [];
  await review(p, 'unknown-topic');
  list.push(['flash-none', await has(p, 'flash-none')], ['no question', !(await has(p, 'flash-q'))]);
  list.push(['flash-none holds flash-back', await p.$eval(id('flash-none'), e => !!e.querySelector('[data-testid="flash-back"]')).catch(() => false)]);
  list.push(['other subjects have due cards: flash-all', await has(p, 'flash-all')]);
  await clickId(p, 'flash-back', 5000).catch(() => {});
  await waitFor(async () => pathOf(p) === '/v4/flashcards', 5000);
  list.push(['flash-back goes to the overview', pathOf(p) === '/v4/flashcards', pathOf(p)]);
  list.push(['not the not-found page', !(await has(p, 'v4-notfound'))]);
  list.push(clean(p));
  group('an unknown subject: nothing to review', list);
  await p.close();
}

const PARTS = [
  ['empty', noHistory], ['seeded', seeded], ['review', fullReview], ['hide', hideRestore], ['topic', topicReview],
  ['mistake', newMistake], ['continue', continueSession], ['keyboard', keyboard], ['looks', looks], ['source', source], ['unknown', unknownTopic],
];

R.info(`subjects ${TOPIC_A} and ${TOPIC_B}; ${BASE_IDS.length} seeded cards; practice card ${PRACTICE.id}`);
const browser = await launch();
let failed = 0;
try {
  for (const [name, fn] of PARTS) {
    if (!want(name)) continue;
    try {
      await fn(browser);
    } catch (err) {
      R.check(`${name}: ran to the end`, false, short(String(err && err.stack || err), 400));
    }
  }
  failed = R.done('v4 flashcards');
} catch (e) {
  console.error('V4 FLASH CRASHED', e);
  failed = 1;
} finally {
  await shutdown(browser);
}
process.exit(failed ? 1 : 0);
