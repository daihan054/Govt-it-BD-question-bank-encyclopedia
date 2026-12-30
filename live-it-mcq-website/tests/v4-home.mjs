import { LS_KEY, RUNNING_KEY, SNAPSHOT, WRUNNING_KEY, launch, newPage, noNativeDialogs, reporter, short, shutdown, wait } from './harness.mjs';
import { computeRating, streakBonus } from '../src/lib/rating.ts';
import { DESKTOP, PHONE, SITE_TITLE, contrast, dataJson, focusRing, h1Count, has, isDarkUi, issues, noHScroll, openV4, pathOf, tapTargets, textOf } from './v4-kit.mjs';

/* The v4 home (/v4, src/features/v4/home): the greeting H1 with the rank and name in the rank's colour; under it Exam
   History (count, last 3 exams with score, points and date) and the rating card, whose numbers must equal the engine's
   (src/lib/rating.ts) for the stored results; then Continue cards for the running MCQ and written exams with the time left and
   Resume (P18); the MCQ and Written sections with their Subject Care and Reading mode ticks, Job Solutions and Weakness;
   the Library tiles counted from index.json; Search, and Video course only with
   course access (P19). The MCQ ticks follow the question-source setting: marks and exams on the hidden source tick nothing.
   Phone 390 and desktop 1280: one H1, no sideways scroll, 44 px targets, focus ring, dark mode.
   Run: SITE_DIR=<build> PORT=8831 node tests/v4-home.mjs */

const R = reporter();
const ok = (name, page, extra = []) => R.check(name, !issues(page).length && !extra.length && noNativeDialogs(page), short([...issues(page), ...extra].join(' | '), 300));
const idx = dataJson('index.json');
const plural = (n, one, many = one + 's') => `${n} ${n === 1 ? one : many}`;
const hnCount = idx.handnotes.reduce((n, g) => n + g.docs.length, 0);
const hnGroups = idx.handnotes.filter(g => g.docs.length).length;
const STUDY = {
  hn: { href: '/v4/handnotes', note: plural(hnCount, 'note') + (hnGroups > 1 ? ` in ${hnGroups} sets` : ''), n: hnCount },
  sg: { href: '/v4/suggestions', note: plural(idx.suggestions.length, 'exam pack'), n: idx.suggestions.length },
  vv: { href: '/v4/viva', note: plural(idx.viva.items.length, 'viva write-up'), n: idx.viva.items.length },
};
const LINKS = {
  'v4-home-mcq-care': '/v4/mcq/care', 'v4-home-mcq-read': '/v4/mcq/read', 'v4-home-mcq-jobs': '/v4/mcq/jobs', 'v4-home-mcq-weak': '/v4/weak/mcq', 'v4-home-mcq-custom': '/v4/mcq/custom',
  'v4-home-w-care': '/v4/written/care', 'v4-home-w-read': '/v4/written/read', 'v4-home-w-jobs': '/v4/written/jobs', 'v4-home-w-weak': '/v4/weak/written', 'v4-home-w-custom': '/v4/written/custom',
  'v4-home-history': '/v4/results', 'v4-home-search': '/v4/search',
};
for (const [k, s] of Object.entries(STUDY)) if (s.n) LINKS[`v4-home-${k}`] = s.href;

const ids = dataJson('ids.json');
const pool = dataJson('pool.json');
const SRC = ['previous', 'practice'];
const srcIds = k => ids.mcq.filter(([, , s]) => s === k).map(([id]) => id);
/* one correct subject-exam answer on every subtopic, each on a question of source k */
const srcResults = k => Object.entries(pool).flatMap(([topic, subs]) => Object.entries(subs).filter(([, pair]) => pair[k].length).map(([sub, pair], i) => ({
  exam_id: 'custom', exam_title: `${topic} — ${sub}`, submitted_at: `2026-12-01T10:00:${String(i % 60).padStart(2, '0')}.000Z`, time_used_sec: 10, time_limit_sec: 60,
  auto_submitted: false, marks: { correct: 1, wrong: -0.25 }, score: 1, max_score: 1, correct: 1, wrong: 0, skipped: 0,
  answers: pair[k].map((id, n) => ({ id, n: n + 1, topic, chosen: 0, correct_idx: 0, status: 'correct', q: 'q', options: ['a', 'b'] })),
  scope: { topic, sub }, file: `custom_src${k}_${topic.replace(/[^A-Za-z0-9_.-]/g, '')}_${i}.json`,
})));
const srcState = (src, k) => JSON.stringify({
  results: srcResults(k), practice: [], written: [], writtenResults: [], drafts: {}, bookmarks: [], course: {},
  settings: src === 'both' ? {} : { questionSource: src }, memo: Object.fromEntries(srcIds(k).map((id, i) => [id, 1_800_000_000 + i])),
});
async function srcPage(browser, value) {
  const p = await newPage(browser, DESKTOP);
  await p.evaluateOnNewDocument((k, v) => {
    try {
      if (sessionStorage.getItem('__home_src')) return;
      sessionStorage.setItem('__home_src', '1');
      localStorage.setItem(k, v);
    } catch { /* storage blocked */ }
  }, LS_KEY, value);
  return p;
}

const hrefOf = (p, id) => p.$eval(`[data-testid="${id}"]`, e => decodeURIComponent(new URL(e.closest('a').href).pathname).replace(/^\/[^/]+/, '')).catch(() => null);
const statusOf = (p, id) => p.$eval(`[data-testid="${id}-status"]`, e => e.getAttribute('aria-label')).catch(() => null);
const storeExams = p => p.evaluate(k => { const s = JSON.parse(localStorage.getItem(k) || '{}'); return (s.results || []).length + (s.writtenResults || []).length; }, LS_KEY);
const waitTicks = p => p.waitForSelector('[data-testid="v4-home-mcq-care-status"]', { timeout: 15000 }).catch(() => {});
const mmss = s => { const m = s.match(/(?:(\d+):)?(\d{2}):(\d{2}) left/); return m ? (+(m[1] || 0)) * 3600 + +m[2] * 60 + +m[3] : null; };

/* the rating of what the page has stored, by the engine itself (cut 50 is the default target) */
const stored = p => p.evaluate(k => JSON.parse(localStorage.getItem(k) || '{}'), LS_KEY);
const ratingFor = s => computeRating(s.results || [], s.writtenResults || [], (s.settings && s.settings.cut) ?? 50);
const signed = n => (n > 0 ? `+${n}` : n < 0 ? `−${-n}` : '±0');
const norm = t => String(t || '').replace(/\s+/g, ' ').trim();
/* the colour --rank-<key> gives on this page */
const rankCss = (p, key) => p.evaluate(k => {
  const e = document.createElement('i');
  e.style.color = `rgb(var(--rank-${k}))`;
  document.querySelector('.v4').append(e);
  const c = getComputedStyle(e).color;
  e.remove();
  return c;
}, key);
const colorOf = (p, sel) => p.$eval(sel, e => getComputedStyle(e).color).catch(() => null);
const recentRows = p => p.$$eval('[data-testid="v4-home-recent"]', l => l.map(e => ({
  text: e.innerText.replace(/\s+/g, ' ').trim(), href: decodeURIComponent(new URL(e.closest('a').href).pathname).replace(/^\/[^/]+/, ''),
})));

/* the top of the page: greeting, Exam History, rating card */
async function topRow(p, label, desk) {
  const s = await stored(p), r = ratingFor(s);
  const all = [...(s.results || []), ...(s.writtenResults || [])];
  R.check(`${label}: the greeting is the H1 inside rating-greeting, with the rank`, await p.evaluate(() => !!document.querySelector('[data-testid="rating-greeting"] [data-testid="v4-h1"]'))
    && norm(await textOf(p, 'v4-h1')).startsWith(`Hi! ${r.rank.name} `), String(await textOf(p, 'v4-h1')));
  const want = await rankCss(p, r.rank.key), got = await colorOf(p, '[data-testid="v4-h1"] > *');
  R.check(`${label}: the rank and name are in the ${r.rank.name} colour`, got === want, `${got} vs ${want}`);
  R.check(`${label}: greeting, history and rating are in place`, await p.evaluate(desk => {
    const b = id => document.querySelector(`[data-testid="${id}"]`).getBoundingClientRect();
    const g = b('rating-greeting'), h = b('v4-home-history-card'), r = b('rating-hero'), m = b('v4-home-mcq'), home = b('v4-home');
    const cont = document.querySelector('[data-testid="v4-home-continue"]');
    /* a running exam: under both cards on desktop, between them on a phone */
    const c = cont && cont.getBoundingClientRect();
    return g.top <= home.top + 2 && h.top >= g.bottom && Math.abs(h.left - home.left) < 2 && Math.max(h.bottom, r.bottom) <= m.top
      && (!c || (desk ? c.top >= Math.max(h.bottom, r.bottom) : c.top >= h.bottom && c.bottom <= r.top))
      && (desk ? Math.abs(h.top - r.top) < 2 && r.left > h.right && Math.abs(h.bottom - r.bottom) < 2 : r.top >= h.bottom && Math.abs(h.left - r.left) < 2);
  }, desk));
  R.check(`${label}: Exam History is in the card on top, no longer under More`, await p.evaluate(() =>
    document.querySelectorAll('[data-testid="v4-home-history"]').length === 1 && !!document.querySelector('[data-testid="v4-home-history-card"] [data-testid="v4-home-history"]')));

  const rows = await recentRows(p), last = r.entries.slice(-3).reverse();
  const bad = last.map((e, i) => {
    const res = (e.kind === 'written' ? s.writtenResults : s.results).find(x => x.file === e.file);
    const at = new Date(e.at), date = new Date(at.getTime() - at.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    const row = rows[i] || { text: '', href: '' };
    const parts = [norm(e.title), date, `${res.score}/${res.max_score}`, e.rated ? `${signed(e.delta)} pts` : 'Not rated'];
    return parts.every(x => row.text.includes(x)) && row.href === `/v4/${e.kind === 'written' ? 'wresult' : 'result'}/${e.file}` ? '' : `${parts.join(' ')} vs ${row.text} ${row.href}`;
  }).filter(Boolean);
  R.check(`${label}: the last ${last.length} exams show title, date, score and points, newest first, and link to their result`,
    rows.length === last.length && !bad.length, short(bad.join(' | '), 300));

  const hero = norm(await textOf(p, 'rating-hero'));
  if (!all.length) {
    R.check(`${label}: no exam yet: an invitation, no numbers`, hero.includes('Take your first exam to start your rating') && !(await has(p, 'rating-value')) && !(await has(p, 'rating-next'))
      && (await hrefOf(p, 'rating-cta')) === '/v4/mcq/custom', short(hero));
    return;
  }
  const lastRated = r.entries.filter(e => e.rated).pop();
  R.check(`${label}: the rating card shows the engine's rating, peak, last change and exam count`, norm(await textOf(p, 'rating-value')) === String(r.rating) && hero.includes(r.rank.name)
    && norm(await textOf(p, 'rating-peak')).endsWith(` ${r.max}`) && norm(await textOf(p, 'rating-last')).endsWith(` ${signed(lastRated.delta)}`)
    && norm(await textOf(p, 'rating-exams')).endsWith(` ${r.exams}`), short(hero, 300));
  const left = r.next && r.next.from - r.rating;
  R.check(`${label}: the way to the next rank`, norm(await textOf(p, 'rating-next')).startsWith(r.next ? `${left} point${left === 1 ? '' : 's'} to ${r.next.name}` : 'You hold the top rank')
    && (await p.$eval('[data-testid="rating-next"] [role="progressbar"]', e => +e.getAttribute('aria-valuenow'))) === Math.floor(r.progress * 100), String(await textOf(p, 'rating-next')));
  await wait(900);
  const share = await p.$eval('[data-testid="rating-next"] [role="progressbar"]', e => e.firstElementChild.getBoundingClientRect().width / e.getBoundingClientRect().width);
  R.check(`${label}: the bar is drawn to that share`, Math.abs(share - r.progress) < 0.02, `${share.toFixed(3)} vs ${r.progress.toFixed(3)}`);
  const nudge = r.today ? `${r.streak}-day streak` : r.streak ? `Take an exam today to keep your ${r.streak}-day streak` : 'Take an exam today to start a streak';
  R.check(`${label}: the streak line is "${nudge}"`, norm(await textOf(p, 'rating-streak')).startsWith(nudge) && (await has(p, 'rating-cta')) === !r.today, String(await textOf(p, 'rating-streak')));
}

async function common(p, label) {
  await topRow(p, label, label.startsWith('desktop'));
  R.check(`${label}: one H1, the document title stays "Home"`, (await h1Count(p)) === 1 && (await p.title()) === `Home · ${SITE_TITLE}`,
    `${await h1Count(p)} ${await p.title()}`);
  R.check(`${label}: no sideways scroll`, await noHScroll(p));
  const small = await tapTargets(p);
  R.check(`${label}: tap targets are at least 44x44`, !small.length, small.join(', '));
  for (const [id, want] of Object.entries(LINKS)) {
    const h = await hrefOf(p, id);
    if (h !== want) R.check(`${label}: ${id} links to ${want}`, false, String(h));
  }
  R.check(`${label}: every row links to its v4 page`, true);
  const notes = {};
  for (const k of Object.keys(STUDY)) notes[k] = await textOf(p, `v4-home-${k}`);
  R.check(`${label}: Library tiles show the index.json counts`, Object.entries(STUDY).every(([k, s]) => (s.n ? (notes[k] || '').includes(s.note) : notes[k] === null)),
    JSON.stringify(notes));
  const n = await storeExams(p);
  R.check(`${label}: Exam History shows the store's count (${n})`, ((await textOf(p, 'v4-home-history')) || '').includes(`${n} exam${n === 1 ? '' : 's'}`),
    String(await textOf(p, 'v4-home-history')));
  R.check(`${label}: no Video course while signed out`, !(await has(p, 'v4-home-course')));
}

async function phone(browser) {
  const p = await newPage(browser, { seed: ['snapshot', 'running', 'wrunning'], ...PHONE });
  await openV4(p, '');
  await waitTicks(p);
  R.check('phone: Continue comes right after Exam History, before the rating, MCQ then written card', await p.evaluate(() => {
    const y = id => { const e = document.querySelector(`[data-testid="${id}"]`); return e ? e.getBoundingClientRect().top : -1; };
    return y('v4-home-continue') > y('v4-home-history-card') && y('v4-home-continue') < y('rating-hero') && y('v4-home-running') < y('v4-home-wrunning');
  }));
  const run = JSON.parse(await p.evaluate(k => localStorage.getItem(k), RUNNING_KEY));
  const wrun = JSON.parse(await p.evaluate(k => localStorage.getItem(k), WRUNNING_KEY));
  const left = mmss((await textOf(p, 'v4-home-running-left')) || '');
  const wleft = mmss((await textOf(p, 'v4-home-wrunning-left')) || '');
  const exp = r => r.minutes * 60 - (Date.now() - r.startedAt) / 1000;
  R.check('phone: the MCQ card shows its title and the time left', ((await textOf(p, 'v4-home-running')) || '').includes(run.title) && left !== null && Math.abs(left - exp(run)) <= 5,
    `${left} vs ${Math.round(exp(run))}`);
  R.check('phone: the written card shows its title and the time left', ((await textOf(p, 'v4-home-wrunning')) || '').includes(wrun.title) && wleft !== null && Math.abs(wleft - exp(wrun)) <= 5,
    `${wleft} vs ${Math.round(exp(wrun))}`);
  await wait(2200);
  const later = mmss((await textOf(p, 'v4-home-running-left')) || '');
  R.check('phone: the time left counts down', later !== null && later < left, `${left} -> ${later}`);
  const firstY = await p.$eval('[data-testid="v4-home-history"]', e => e.getBoundingClientRect().top);
  R.check('phone: the first actionable element (Exam History) is within the first 300 px', firstY < 300, String(Math.round(firstY)));
  R.check('phone: one column', await p.evaluate(() => {
    const a = document.querySelector('[data-testid="v4-home-mcq"]').getBoundingClientRect();
    const b = document.querySelector('[data-testid="v4-home-w"]').getBoundingClientRect();
    return Math.abs(a.left - b.left) < 2 && b.top > a.top;
  }));
  const st = {};
  for (const id of ['v4-home-mcq-care', 'v4-home-mcq-read', 'v4-home-w-care', 'v4-home-w-read']) st[id] = await statusOf(p, id);
  R.check('phone: the four section rows show a labelled tick', Object.values(st).every(s => /^(Done|Not started|\d+ % done)$/.test(s || '')), JSON.stringify(st));
  R.check('phone: Job Solutions and Weakness rows have no tick', !(await has(p, 'v4-home-mcq-jobs-status')) && !(await has(p, 'v4-home-w-weak-status')));
  await common(p, 'phone');

  await p.$eval('[data-testid="v4-home-running-resume"]', e => e.click());
  await p.waitForFunction(() => location.pathname.endsWith('/v4/exam'), { timeout: 8000 }).catch(() => {});
  R.check('phone: Resume opens /v4/exam', pathOf(p) === '/v4/exam', pathOf(p));
  await openV4(p, '');
  await p.$eval('[data-testid="v4-home-wrunning-resume"]', e => e.click());
  await p.waitForFunction(() => location.pathname.endsWith('/v4/written/exam'), { timeout: 8000 }).catch(() => {});
  R.check('phone: written Resume opens /v4/written/exam', pathOf(p) === '/v4/written/exam', pathOf(p));
  await wait(500);
  R.check('phone: the running exams are kept', !!(await p.evaluate(k => localStorage.getItem(k), RUNNING_KEY)) && !!(await p.evaluate(k => localStorage.getItem(k), WRUNNING_KEY)));

  await openV4(p, '');
  await p.$eval('[data-testid="v4-home-mcq-care"]', e => e.click());
  await p.waitForFunction(() => location.pathname.endsWith('/v4/mcq/care'), { timeout: 8000 }).catch(() => {});
  R.check('phone: tapping the whole Subject Care row opens /v4/mcq/care', pathOf(p) === '/v4/mcq/care', pathOf(p));
  ok('phone: no errors, failed requests or native dialogs', p);
  await p.close();

  const e = await newPage(browser, { seed: [], ...PHONE });
  await openV4(e, '');
  await waitTicks(e);
  R.check('fresh: no Continue section', !(await has(e, 'v4-home-continue')));
  const fresh = [];
  for (const id of ['v4-home-mcq-care', 'v4-home-mcq-read', 'v4-home-w-care', 'v4-home-w-read']) fresh.push(await statusOf(e, id));
  R.check('fresh: every section is Not started', fresh.every(s => s === 'Not started'), fresh.join(', '));
  R.check('fresh: Exam History shows 0 exams', ((await textOf(e, 'v4-home-history')) || '').includes('0 exams'));
  const freshY = await e.$eval('[data-testid="v4-home-history"]', el => el.getBoundingClientRect().top);
  R.check('fresh: the first actionable row (Exam History) is within the first 300 px', freshY < 300, String(Math.round(freshY)));
  await topRow(e, 'fresh', false);
  R.check('fresh: no sideways scroll', await noHScroll(e));
  const small = await tapTargets(e);
  R.check('fresh: tap targets are at least 44x44', !small.length, small.join(', '));
  ok('fresh: no errors', e);
  await e.close();
}

async function desktop(browser) {
  const p = await newPage(browser, { seed: ['snapshot', 'running'], ...DESKTOP });
  await openV4(p, '');
  await waitTicks(p);
  await wait(500);
  R.check('desktop: only the MCQ Continue card', await has(p, 'v4-home-running') && !(await has(p, 'v4-home-wrunning')));
  R.check('desktop: two columns (MCQ | Written, Library | More)', await p.evaluate(() => {
    const r = id => document.querySelector(`[data-testid="${id}"]`).getBoundingClientRect();
    const a = r('v4-home-mcq'), b = r('v4-home-w'), c = r('v4-home-more');
    return Math.abs(a.top - b.top) < 2 && b.left > a.right - 1 && c.left > a.right - 1;
  }));
  for (const [width, min, max] of [[1280, 950, 984], [1525, 1200, 1232]]) {
    await p.setViewport({ ...DESKTOP, width });
    await wait(400);
    const g = await p.evaluate(() => {
      const r = id => document.querySelector(`[data-testid="${id}"]`).getBoundingClientRect();
      const a = r('v4-home-mcq'), b = r('v4-home-w'), c = r('v4-home-running');
      return { all: Math.round(b.right - a.left), left: Math.round(a.width), right: Math.round(b.width), card: Math.round(c.width), cardOff: Math.round(c.left - a.left) };
    });
    R.check(`desktop ${width}: two equal columns fill the page, a single Continue card keeps to the left one`,
      g.all >= min && g.all <= max && Math.abs(g.left - g.right) < 2 && Math.abs(g.card - g.left) < 2 && Math.abs(g.cardOff) < 2, JSON.stringify(g));
    R.check(`desktop ${width}: no sideways scroll`, await noHScroll(p));
  }
  await p.setViewport(DESKTOP);
  await wait(400);
  for (const [home, nav] of [['v4-home-mcq-care', 'v4-nav-mcq-care'], ['v4-home-mcq-read', 'v4-nav-mcq-read'], ['v4-home-w-care', 'v4-nav-w-care'], ['v4-home-w-read', 'v4-nav-w-read']]) {
    const h = await statusOf(p, home), n = await statusOf(p, nav);
    R.check(`desktop: ${home} tick matches the side navigation`, h === (n || 'Not started'), `${h} / ${n}`);
  }
  await common(p, 'desktop');
  const misses = await focusRing(p, 12);
  R.check('desktop: every focused control shows a 2 px or wider ring', !misses.length, misses.join(', '));
  const light = await contrast(p, ['[data-testid="v4-home"] [dir="auto"]']);
  R.check('desktop: text contrast passes AA (light)', !light.length, light.join(' ; '));
  ok('desktop: no errors', p);
  await p.close();

  const d = await newPage(browser, { seed: ['snapshot', 'dark'], ...DESKTOP });
  await openV4(d, '');
  await waitTicks(d);
  R.check('dark: the home draws in dark mode', await isDarkUi(d));
  const dark = await contrast(d, ['[data-testid="v4-home"] [dir="auto"]']);
  R.check('dark: text contrast passes AA', !dark.length, dark.join(' ; '));
  R.check('dark: no sideways scroll', await noHScroll(d));
  ok('dark: no errors', d);
  await d.close();

  for (const fake of ['granted', 'none']) {
    const c = await newPage(browser, { seed: ['snapshot'], ...PHONE, course: fake });
    await openV4(c, '');
    await c.waitForSelector('[data-testid="v4-home-course"]', { timeout: 10000 }).catch(() => {});
    R.check(`course fake ${fake}: Video course row opens /v4/course`, (await hrefOf(c, 'v4-home-course')) === '/v4/course', String(await hrefOf(c, 'v4-home-course')));
    await c.close();
  }
}

/* every question of one source answered correctly and memorized: with that source chosen the MCQ rows are Done, with the
   other source they stay Not started, and with both they show a % (each source alone is only part of the bank) */
async function source(browser) {
  const st = async p => {
    const out = [];
    for (const id of ['v4-home-mcq-care', 'v4-home-mcq-read']) out.push(await statusOf(p, id));
    return out;
  };
  const settle = async (p, test) => {
    const end = Date.now() + 15000;
    let s;
    while (Date.now() < end) { s = await st(p); if (test(s)) return s; await wait(250); }
    return s;
  };
  for (const [k, src] of SRC.entries()) {
    const p = await srcPage(browser, srcState(src, k));
    await openV4(p, '');
    await waitTicks(p);
    const s = await settle(p, x => x.every(v => v === 'Done'));
    R.check(`source ${src}: every ${src} MCQ covered and memorized -> MCQ Subject Care and Reading mode are Done`, s.every(v => v === 'Done'), s.join(', '));
    ok(`source ${src}: no errors`, p);
    await p.close();
    const q = await srcPage(browser, srcState(SRC[1 - k], k));
    await openV4(q, '');
    await waitTicks(q);
    await wait(1500);
    const o = await st(q);
    R.check(`source ${SRC[1 - k]}: the ${src} exams and marks tick nothing (both rows Not started)`, o.every(v => v === 'Not started'), o.join(', '));
    await q.close();
  }
  const b = await srcPage(browser, srcState('both', 1));
  await openV4(b, '');
  await waitTicks(b);
  const s = await settle(b, x => x.every(v => /% done$/.test(v || '')));
  R.check('source both: the practice-only work shows a % on both MCQ rows', s.every(v => /% done$/.test(v || '')), s.join(', '));
  await b.close();
}

/* the snapshot's newest exam moved to `daysAgo` days before now, each earlier one a day before it, and a profile name */
function ratedState(daysAgo, name) {
  const s = JSON.parse(SNAPSHOT);
  const all = [...s.results, ...s.writtenResults].sort((a, b) => (a.submitted_at < b.submitted_at ? 1 : -1));
  all.forEach((r, i) => {
    const d = new Date();
    d.setDate(d.getDate() - daysAgo - i);
    r.submitted_at = d.toISOString();
  });
  s.settings = { ...s.settings, profileName: name };
  return JSON.stringify(s);
}

/* the greeting's name, and the streak in its three states: taken today, still alive from yesterday, lost */
async function streaks(browser) {
  for (const [days, want] of [[0, /^\d+-day streak/], [1, /^Take an exam today to keep your \d+-day streak$/], [3, /^Take an exam today to start a streak$/]]) {
    const p = await srcPage(browser, ratedState(days, 'Daihan'));
    await openV4(p, '');
    const r = ratingFor(await stored(p)), line = norm(await textOf(p, 'rating-streak'));
    R.check(`last exam ${days} days ago: "Hi! ${r.rank.name} Daihan"`, norm(await textOf(p, 'v4-h1')) === `Hi! ${r.rank.name} Daihan`, String(await textOf(p, 'v4-h1')));
    R.check(`last exam ${days} days ago: the streak line fits`, want.test(line) && (!r.streak || line.includes(`${r.streak}-day streak`))
      && (days || line.includes(`${Math.round((streakBonus(r.streak + 1) - 1) * 100)}% more points`)), line);
    await topRow(p, `last exam ${days} days ago`, true);
    ok(`last exam ${days} days ago: no errors`, p);
    await p.close();
  }
  /* a long name wraps inside the page */
  const p = await newPage(browser, PHONE);
  await openV4(p, '');
  await p.evaluate((k, v) => localStorage.setItem(k, v), LS_KEY, ratedState(0, 'Muhammad Abdullah Al Mamun Chowdhury Daihan'));
  await openV4(p, '');
  R.check('phone: a long name wraps, no sideways scroll', norm(await textOf(p, 'v4-h1')).endsWith('Chowdhury Daihan') && await noHScroll(p)
    && await p.$eval('[data-testid="v4-h1"]', e => e.getBoundingClientRect().right <= window.innerWidth), String(await textOf(p, 'v4-h1')));
  await p.close();
}

/* a broken running-exam record (no ids, no answers, a time that is not a number) gets no Continue card, not "NaN:NaN left" */
async function brokenRun(browser) {
  const p = await newPage(browser, PHONE);
  await openV4(p, '');
  await p.evaluate((k, w) => {
    localStorage.setItem(k, JSON.stringify({ id: 'x', title: 'Broken exam', minutes: 'ten', startedAt: Date.now() }));
    localStorage.setItem(w, JSON.stringify({ id: 'y', title: 'Broken written', minutes: 30 }));
  }, RUNNING_KEY, WRUNNING_KEY);
  await openV4(p, '');
  const text = await p.evaluate(() => document.body.innerText);
  R.check('broken running records: no Continue card and no NaN', !(await has(p, 'v4-home-continue')) && !text.includes('NaN'), short(text, 200));
  R.check('broken running records: no errors', !issues(p).length && noNativeDialogs(p), issues(p).join(' | '));
  await p.close();
}

let browser, failed = 0;
try {
  browser = await launch();
  await phone(browser);
  await desktop(browser);
  await source(browser);
  await streaks(browser);
  await brokenRun(browser);
} catch (e) {
  console.error('V4-HOME CRASHED', e);
  failed = 1;
} finally {
  failed = R.done('v4-home') || failed;
  await shutdown(browser);
}
process.exit(failed ? 1 : 0);
