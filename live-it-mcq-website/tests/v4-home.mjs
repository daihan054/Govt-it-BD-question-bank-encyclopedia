import { LS_KEY, RUNNING_KEY, WRUNNING_KEY, launch, newPage, noNativeDialogs, reporter, short, shutdown, wait } from './harness.mjs';
import { DESKTOP, PHONE, SITE_TITLE, contrast, dataJson, focusRing, h1Count, has, isDarkUi, issues, noHScroll, openV4, pathOf, tapTargets, textOf } from './v4-kit.mjs';

/* The v4 home (/v4, src/features/v4/home): Continue cards for the running MCQ and written exams with the time left and
   Resume (P18); the MCQ and Written sections with their Subject Care and Reading mode ticks, Job Solutions and Weakness;
   the Library tiles counted from index.json; Exam History with the store's count, Search, and Video course only with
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

async function common(p, label) {
  R.check(`${label}: one H1 "Home", document title`, (await h1Count(p)) === 1 && (await textOf(p, 'v4-h1')) === 'Home' && (await p.title()) === `Home · ${SITE_TITLE}`,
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
  R.check('phone: Continue comes first, MCQ then written card', await p.evaluate(() => {
    const y = id => { const e = document.querySelector(`[data-testid="${id}"]`); return e ? e.getBoundingClientRect().top : -1; };
    return y('v4-home-continue') >= 0 && y('v4-home-continue') < y('v4-home-mcq') && y('v4-home-running') < y('v4-home-wrunning');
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
  const firstY = await p.$eval('[data-testid="v4-home-running-resume"]', e => e.getBoundingClientRect().top);
  R.check('phone: the first actionable element (Resume) is within the first 300 px', firstY < 300, String(Math.round(firstY)));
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
  const freshY = await e.$eval('[data-testid="v4-home-mcq-care"]', el => el.getBoundingClientRect().top);
  R.check('fresh: the first actionable row is within the first 300 px', freshY < 300, String(Math.round(freshY)));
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
  await brokenRun(browser);
} catch (e) {
  console.error('V4-HOME CRASHED', e);
  failed = 1;
} finally {
  failed = R.done('v4-home') || failed;
  await shutdown(browser);
}
process.exit(failed ? 1 : 0);
