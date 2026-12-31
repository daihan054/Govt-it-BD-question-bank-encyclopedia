import {
  LS_KEY, RUNNING_KEY, SNAPSHOT, dialogCancel, dialogOk, dialogText, launch, newPage, noNativeDialogs, openNew, readKey, reporter, short,
  shutdown, wait,
} from './harness.mjs';
import {
  DESKTOP, PHONE, SITE_TITLE, contrast, count, dataJson, focusRing, h1Count, has, isDarkUi, issues, noHScroll, openV4, pathOf, tapTargets, textOf,
} from './v4-kit.mjs';
import { readFileSync } from 'node:fs';
import { computeRating } from '../src/lib/rating.ts';

/* v4 MCQ result (/v4/result/<file>) and Exam History (/v4/results), agent X2: parity with /result/<file> and /results
   (P33, P34), the rating card on the MCQ and the written result, phone 390 and desktop 1280, expectations from the seeded snapshot and the v3 pages.
   Run: SITE_DIR=<build> PORT=8822 node tests/v4-x2.mjs */

const R = reporter();
const SNAP = JSON.parse(SNAPSHOT);
const newest = l => l.slice().sort((a, b) => (a.submitted_at < b.submitted_at ? 1 : -1));
const MCQ = newest(SNAP.results), WR = newest(SNAP.writtenResults || []);
const ok = (name, page, extra = []) => R.check(name, !issues(page).length && !extra.length && noNativeDialogs(page), short([...issues(page), ...extra].join(' | '), 300));
const cards = p => p.$$eval('[data-testid]', l => l.filter(e => /^q\d+$/.test(e.getAttribute('data-testid'))).length);
const stored = async p => JSON.parse((await readKey(p, LS_KEY)) || '{}');
const click = (p, id) => p.$eval(`[data-testid="${id}"]`, e => e.click());
const waitPath = (p, want, timeout = 10000) => p.waitForFunction(w => decodeURIComponent(location.pathname).endsWith(w), { timeout }, want).then(() => true).catch(() => false);

/* the v3 twins: target line, retry card text, the weak-topic names in order. Since the v4 cut-over the v3 pages
   (/result/<file>, /results) redirect to their /v4 twins, so the values the v3 pages showed are derived here from the
   seeded snapshot with the same rules (src/lib/exam.ts leftNote/leftButton, src/lib/history.ts weakTopics). */
function v3Facts() {
  const r = MCQ[0], cut = (SNAP.settings && SNAP.settings.cut) || 60;
  const pct = Math.round((r.score / r.max_score) * 100);
  const c = { wrong: r.wrong, untouched: r.skipped };
  const target = `${pct >= cut ? '✅ Target reached' : '❌ Below target'} · You ${pct}%, target ${cut}%`;
  const retry = `Retake the ${c.wrong + c.untouched} ${c.wrong && c.untouched ? 'wrong & unanswered' : c.wrong ? 'wrong' : 'unanswered'}`;
  const leftNote = `Last exams: ${[c.untouched ? `${c.untouched} not answered yet` : '', c.wrong ? `${c.wrong} wrong` : ''].filter(Boolean).join(', ')}. Take an exam on these to earn the green ✓`;
  /* weakest first: OOP (0/17 right) and AI & ML (the 2 wrong practice answers) at 0%, ties keep first-seen order, then Cloud Computing */
  const weak = ['OOP', 'AI & ML', 'Cloud Computing'];
  return { target, retry, leftNote, weak };
}

async function common(p, label, title) {
  R.check(`${label}: one H1`, (await h1Count(p)) === 1, String(await h1Count(p)));
  R.check(`${label}: document title`, (await p.title()) === `${title} · ${SITE_TITLE}`, await p.title());
  R.check(`${label}: no sideways scroll`, await noHScroll(p));
  const small = await tapTargets(p);
  R.check(`${label}: tap targets are at least 44x44`, !small.length, small.join(', '));
}

async function history(browser, vp, name, v3) {
  const desk = vp === DESKTOP;
  const p = await newPage(browser, { seed: ['snapshot'], ...vp });
  await openV4(p, 'results');
  await p.waitForSelector('[data-testid="mcqHist"]', { timeout: 15000 }).catch(() => {});
  await common(p, `${name} history`, 'Exam History');
  R.check(`${name} history: H1 is the v3 heading`, (await textOf(p, 'v4-h1')) === 'Exam History: results and progress', String(await textOf(p, 'v4-h1')));
  const titles = id => p.$$eval(`[data-testid="${id}"] [data-testid="hist-row"]`, l => l.map(e => e.querySelector('[data-testid="hist-link"]').innerText.split('\n')[0].trim()));
  R.check(`${name} history: MCQ rows = the snapshot's results, newest first`, JSON.stringify(await titles('mcqHist')) === JSON.stringify(MCQ.map(r => r.exam_title)),
    (await titles('mcqHist')).join(' | '));
  R.check(`${name} history: Written rows = the snapshot's written results`, JSON.stringify(await titles('wHist')) === JSON.stringify(WR.map(r => r.exam_title)),
    (await titles('wHist')).join(' | '));
  const hrefs = await p.$$eval('[data-testid="hist-link"]', l => l.map(e => decodeURIComponent(e.getAttribute('href') || '')));
  const want = [...MCQ.map(r => `/v4/result/${r.file}`), ...WR.map(r => `/v4/wresult/${r.file}`)];
  R.check(`${name} history: rows link to /v4/result/<file> and /v4/wresult/<file>`, want.every((w, i) => hrefs[i] && hrefs[i].endsWith(w)), hrefs.join(' '));
  const weak = await p.$$eval('[data-testid="weak-row"]', l => l.map(e => ({ t: e.innerText.split('\n')[0].trim(), h: decodeURIComponent(e.getAttribute('href') || '') })));
  R.check(`${name} history: weakest topics equal the v3 list, in order`, weak.length > 0 && JSON.stringify(weak.map(w => w.t)) === JSON.stringify(v3.weak),
    `${weak.map(w => w.t).join(',')} vs ${v3.weak.join(',')}`);
  R.check(`${name} history: weak topics open /v4/mcq/care/<topic>`, weak.every(w => /\/v4\/mcq\/care\/[^/]+$/.test(w.h)), weak.map(w => w.h).join(' '));
  R.check(`${name} history: Delete is ${desk ? 'a button on each row' : 'under a ⋯ menu per row'}`,
    desk ? (await count(p, '[data-testid="hist-row"] [data-testid="del"]')) === MCQ.length + WR.length
      : (await count(p, '[data-testid="hist-more"]')) === MCQ.length + WR.length && (await count(p, '[data-testid="del"]')) === 0);

  const openDel = async () => {
    if (desk) await p.$eval('[data-testid="mcqHist"] [data-testid="del"]', e => e.click());
    else {
      await p.$eval('[data-testid="mcqHist"] [data-testid="hist-more"]', e => e.click());
      await p.waitForSelector('[data-testid="hist-menu"] [data-testid="del"]', { visible: true, timeout: 8000 }).catch(() => {});
      R.check(`${name} history: ⋯ opens a sheet with Delete`, await has(p, 'del'));
      await click(p, 'del');
    }
    return dialogText(p).catch(() => '');
  };
  const before = (await stored(p)).results.length;
  const ask1 = await openDel();
  R.check(`${name} history: Delete asks "Delete this exam?" in the app dialog`, /Delete this exam\?/.test(ask1) && ask1.includes(MCQ[0].exam_title), short(ask1));
  await dialogCancel(p);
  await wait(300);
  R.check(`${name} history: Cancel keeps it`, (await stored(p)).results.length === before && (await count(p, '[data-testid="mcqHist"] [data-testid="hist-row"]')) === before);
  await openDel();
  await dialogOk(p);
  await p.waitForSelector('[data-testid="v4-toast"]', { timeout: 5000 }).catch(() => {});
  const toast = await textOf(p, 'v4-toast');
  await wait(300);
  const s = await stored(p);
  R.check(`${name} history: Delete removes the newest MCQ exam and tombstones it`, s.results.length === before - 1 && !s.results.some(r => r.file === MCQ[0].file)
    && (s.deleted || []).includes(MCQ[0].file) && (await count(p, '[data-testid="mcqHist"] [data-testid="hist-row"]')) === before - 1,
  `${s.results.length}/${before} ${JSON.stringify(s.deleted)}`);
  R.check(`${name} history: a "Deleted" toast follows`, /Deleted/.test(toast || ''), String(toast));
  if (desk) {
    const miss = await focusRing(p, 10);
    R.check(`${name} history: focus ring on every Tab stop`, !miss.length, miss.join(', '));
  }
  ok(`${name} history: no errors, failed requests or native dialogs`, p);
  await p.close();
}

/* the four stat tiles lie inside the score card, in one row of equal widths on desktop and 2 x 2 on a phone */
async function tiles(p, label, rows) {
  const { hero, t } = await p.evaluate(() => {
    const box = id => { const r = document.querySelector(`[data-testid="${id}"]`).getBoundingClientRect(); return { l: r.left, r: r.right, t: r.top, b: r.bottom, w: r.width }; };
    return { hero: box('res-hero'), t: ['stat-correct', 'stat-wrong', 'stat-skipped', 'stat-time'].map(box) };
  });
  const seen = JSON.stringify({ hero, t });
  R.check(`${label}: every stat tile is inside the score card`, t.every(x => x.w > 0 && x.l >= hero.l && x.r <= hero.r && x.t >= hero.t && x.b <= hero.b), seen);
  const tops = t.map(x => Math.round(x.t)), perRow = 4 / rows;
  R.check(`${label}: the tiles are in ${rows} row(s) of ${perRow}, equally wide`, new Set(tops).size === rows && tops.every((y, i) => y === tops[i - (i % perRow)])
    && t.every(x => Math.abs(x.w - t[0].w) <= 1), seen);
}

async function result(browser, vp, name, v3) {
  const res = MCQ[0];
  const p = await newPage(browser, { seed: ['snapshot'], ...vp });
  await openV4(p, `result/${encodeURIComponent(res.file)}`);
  await p.waitForSelector('[data-testid="res-hero"]', { timeout: 15000 }).catch(() => {});
  await common(p, `${name} result`, 'Result');
  R.check(`${name} result: H1 is the exam title`, (await textOf(p, 'v4-h1')) === res.exam_title, String(await textOf(p, 'v4-h1')));
  R.check(`${name} result: score ${res.score}/${res.max_score}`, (await textOf(p, 'res-score')) === `${res.score}/${res.max_score}`, String(await textOf(p, 'res-score')));
  const stats = await textOf(p, 'res-stats') || '';
  R.check(`${name} result: Correct / Wrong / Skipped / Time tiles`, ['Correct', 'Wrong', 'Skipped', 'Time'].every(w => stats.includes(w)), stats);
  for (const [id, v] of [['stat-correct', res.correct], ['stat-wrong', res.wrong], ['stat-skipped', res.skipped]]) {
    R.check(`${name} result: ${id} = ${v}`, ((await textOf(p, id)) || '').startsWith(String(v)), String(await textOf(p, id)));
  }
  if (vp === DESKTOP) {
    for (const width of [1024, 1525, 1920, DESKTOP.width]) {
      await p.setViewport({ ...DESKTOP, width });
      await wait(400);
      await tiles(p, `${name} result at ${width} px`, 1);
    }
  } else await tiles(p, `${name} result`, 2);
  R.check(`${name} result: the target line equals v3`, (await textOf(p, 'target')) === v3.target, `${await textOf(p, 'target')} vs ${v3.target}`);
  const topics = await p.$$eval('[data-testid="res-topic"]', l => l.map(e => e.innerText.split('\n').pop().trim()).sort());
  const by = new Map();
  for (const a of res.answers) { const t = by.get(a.topic) || { ok: 0, n: 0 }; t.n++; if (a.status === 'correct') t.ok++; by.set(a.topic, t); }
  const wantTopics = [...by.values()].map(v => `${v.ok}/${v.n}`).sort();
  R.check(`${name} result: topic bars from the answers`, JSON.stringify(topics) === JSON.stringify(wantTopics), `${topics} vs ${wantTopics}`);
  const first = res.wrong ? 'wrong' : 'all';
  R.check(`${name} result: the "${first}" filter is on first`, (await p.$eval(`[data-testid="rf-${first}"]`, e => e.getAttribute('aria-checked'))) === 'true');
  for (const f of ['wrong', 'skipped', 'correct', 'all']) {
    await click(p, `rf-${f}`);
    await wait(400);
    const want = res.answers.filter(a => f === 'all' || a.status === f).length;
    const got = await cards(p);
    R.check(`${name} result: filter ${f} shows ${want} review cards`, got === want || (!want && await has(p, 'res-empty')), String(got));
  }
  await click(p, 'rf-all');
  await wait(300);
  const st = await p.$$eval('[data-testid="q0"] [data-state]', l => l.map(e => e.getAttribute('data-state')));
  const a0 = res.answers[0];
  R.check(`${name} result: review card marks the right option (and the wrong choice)`, st[a0.correct_idx] === 'right'
    && (a0.chosen === null || a0.chosen === a0.correct_idx || st[a0.chosen] === 'wrong'), st.join(','));
  const retry = await p.$eval('[data-testid="retry"]', e => e.innerText.trim()).catch(() => null);
  R.check(`${name} result: the retry card equals v3`, !!(await has(p, 'retrycard')) && retry === v3.retry && (await textOf(p, 'leftNote')) === v3.leftNote,
    `${retry} vs ${v3.retry}`);
  if (await has(p, 'expl-btn')) {
    await p.$eval('[data-testid="expl-btn"]', e => e.click());
    await p.waitForSelector('[data-testid="expl-modal"]', { visible: true, timeout: 8000 }).catch(() => {});
    R.check(`${name} result: the explanation opens in the shared modal`, await has(p, 'expl-modal'));
    await p.keyboard.press('Escape');
    await wait(300);
  }
  if (vp === DESKTOP) {
    const miss = await focusRing(p, 10);
    R.check(`${name} result: focus ring on every Tab stop`, !miss.length, miss.join(', '));
  }
  const n = Number(((retry || '').match(/\d+/) || [])[0]);
  await click(p, 'retry');
  const went = await waitPath(p, '/v4/exam');
  await wait(400);
  const S = JSON.parse((await readKey(p, RUNNING_KEY)) || 'null');
  R.check(`${name} result: retry starts /v4/exam with exactly the left ones (${n})`, went && !!S && S.ids.length === n && S.scope && S.scope.topic === res.scope.topic,
    `${pathOf(p)} ${S && S.ids.length}`);
  ok(`${name} result: no errors, failed requests or native dialogs`, p);
  await p.close();
}

/* the question-source setting: a non-subject exam's "retake the unanswered" and Exam History's weak topics count only the
   questions of the setting (the history rows stay: they are records) */
const SOURCE_OF = (() => {
  const ids = dataJson('ids.json');
  return new Map(ids.mcq.map(([id, , s]) => [id, s ? 'practice' : 'previous']));
})();
function sourced(src, extra = []) {
  const snap = JSON.parse(SNAPSHOT);
  snap.settings = { ...(snap.settings || {}), questionSource: src };
  snap.results = [...snap.results, ...extra];
  return JSON.stringify(snap);
}
async function seeded(browser, vp, state) {
  const p = await newPage(browser, vp);
  await p.evaluateOnNewDocument((k, v) => {
    if (sessionStorage.getItem('__seeded')) return;
    sessionStorage.setItem('__seeded', '1');
    localStorage.setItem(k, v);
  }, LS_KEY, state);
  return p;
}

async function source(browser) {
  const mixed = MCQ.find(r => new Set(r.answers.map(a => SOURCE_OF.get(a.id))).size === 2);
  R.check('source: the snapshot has an exam with questions of both sources', !!mixed);
  if (!mixed) return;
  const answers = mixed.answers.map(a => ({ ...a, chosen: null, status: 'skipped' }));
  const res = {
    ...mixed, file: 'quiz_20261227090000000.json', exam_id: 'quiz', exam_title: 'Quiz Master', submitted_at: '2026-12-27T09:00:00.000Z',
    answers, correct: 0, wrong: 0, skipped: answers.length, score: 0,
  };
  delete res.scope;
  for (const src of ['previous', 'practice']) {
    const want = answers.filter(a => SOURCE_OF.get(a.id) === src && a.options && a.options.length > 1 && a.correct_idx !== null).length;
    const p = await seeded(browser, PHONE, sourced(src, [res]));
    await openV4(p, `result/${encodeURIComponent(res.file)}`);
    await p.waitForSelector('[data-testid="retry"]', { timeout: 15000 }).catch(() => {});
    const retry = await p.$eval('[data-testid="retry"]', e => e.innerText.trim()).catch(() => '');
    R.check(`source ${src}: the unanswered retry counts only ${src} questions (${want} of ${answers.length})`, retry === `Retake the ${want} unanswered`, retry);
    await click(p, 'retry');
    const went = await waitPath(p, '/v4/exam');
    await wait(400);
    const S = JSON.parse((await readKey(p, RUNNING_KEY)) || 'null');
    R.check(`source ${src}: the retry exam holds only ${src} questions`, went && !!S && S.ids.length === want && S.ids.every(id => SOURCE_OF.get(id) === src),
      `${pathOf(p)} ${S && S.ids.length}`);
    await openV4(p, 'results');
    await p.waitForSelector('[data-testid="mcqHist"]', { timeout: 15000 }).catch(() => {});
    await wait(300);
    const rows = await count(p, '[data-testid="mcqHist"] [data-testid="hist-row"]');
    const weak = await p.$$eval('[data-testid="weak-row"]', l => l.map(e => e.innerText.split('\n')[0].trim()));
    R.check(`source ${src}: Exam History still lists every MCQ exam (${MCQ.length + 1})`, rows === MCQ.length + 1, String(rows));
    const cloud = weak.includes('Cloud Computing');
    R.check(`source ${src}: weak topics ${src === 'practice' ? 'leave out Cloud Computing (previous-year answers only)' : 'keep Cloud Computing'}`,
      weak.includes('OOP') && (src === 'practice' ? !cloud : cloud), weak.join(','));
    ok(`source ${src}: no errors`, p);
    await p.close();
  }
}

/* the rating card of a saved result: the numbers are the engine's own (src/lib/rating.ts) on the same seeded results.
   `perfect`: full-score exams of long ago, so that one of them reached a new rank */
const CUT = (SNAP.settings && +SNAP.settings.cut) || 60;
const signed = n => (n > 0 ? `+${n}` : n < 0 ? `\u2212${-n}` : '\u00b10');
const perfect = Array.from({ length: 4 }, (_, k) => ({
  ...MCQ[0], scope: undefined, file: `quiz_2025010${k + 1}090000000.json`, exam_id: 'quiz', exam_title: `Old exam ${k + 1}`,
  submitted_at: `2025-01-0${k + 1}T09:00:00.000Z`, score: 100, max_score: 100, correct: 100, wrong: 0, skipped: 0,
  answers: Array.from({ length: 100 }, (_x, i) => ({ ...MCQ[0].answers[0], n: i + 1, id: `old-${k}-${i}`, chosen: MCQ[0].answers[0].correct_idx, status: 'correct' })),
}));

/* records, from the first frame on, every text the delta shows (a count-up shows several) and every animation that runs in
   the card; a hover or focus transition is no celebration */
const watchCard = p => p.evaluateOnNewDocument(() => {
  const seen = { deltas: [], moves: [] };
  window.__card = seen;
  const add = (l, x) => { if (!l.includes(x)) l.push(x); };
  const look = () => {
    const d = document.querySelector('[data-testid="rating-delta"]');
    if (d) add(seen.deltas, d.innerText.trim());
    for (const a of document.getAnimations()) {
      const el = a.effect && a.effect.target;
      if (!(a instanceof CSSTransition) && el && el.closest('[data-testid="rating-change"]')) add(seen.moves, a.animationName || 'animate()');
    }
    requestAnimationFrame(look);
  };
  requestAnimationFrame(look);
});

async function rating(browser) {
  const base = computeRating(SNAP.results, SNAP.writtenResults || [], CUT, new Date(), SNAP.memo);
  const more = computeRating([...SNAP.results, ...perfect], SNAP.writtenResults || [], CUT, new Date(), SNAP.memo);
  const rankUp = perfect.map(r => more.byFile.get(r.file)).find(e => e.promoted);
  R.check('rating fixture: the engine rates the snapshot, and an old exam reached a new rank', !!base.byFile.get(MCQ[0].file)?.delta
    && !!base.byFile.get(WR[0].file)?.delta && !!rankUp);
  const cases = [
    ['MCQ', base.byFile.get(MCQ[0].file), SNAPSHOT, 'res-hero'],
    ['written', base.byFile.get(WR[0].file), SNAPSHOT, 'v4x-hero'],
    ['old rank-up', rankUp, sourced('both', perfect), 'res-hero'],
  ];
  for (const [vp, nm] of [[PHONE, 'phone'], [DESKTOP, 'desktop']]) {
    for (const [what, e, state, hero] of cases) {
      const label = `rating ${nm} ${what}`;
      const p = await seeded(browser, vp, state);
      await watchCard(p);
      await openV4(p, `${e.kind === 'written' ? 'wresult' : 'result'}/${encodeURIComponent(e.file)}`);
      await p.waitForSelector('[data-testid="rating-delta"]', { timeout: 15000 }).catch(() => {});
      await wait(1500);
      R.check(`${label}: one rating card on the page`, (await count(p, '[data-testid="rating-change"]')) === 1);
      const delta = ((await textOf(p, 'rating-delta')) || '').trim();
      R.check(`${label}: the delta is the engine's ${signed(e.delta)}`, (delta.match(/[+\u2212\u00b1]\d+/) || [])[0] === signed(e.delta), delta);
      const b = await p.evaluate(id => {
        const box = s => { const x = document.querySelector(`[data-testid="${s}"]`)?.getBoundingClientRect(); return x && { l: x.left, r: x.right, t: x.top, b: x.bottom }; };
        return { h1: box('v4-h1'), card: box('rating-change'), hero: box(id), date: box('res-date') };
      }, hero);
      R.check(`${label}: it sits under the header and above the score card, as wide as it, with a gap`, !!b.h1 && !!b.card && !!b.hero && b.card.t >= (b.date || b.h1).b
        && b.hero.t - b.card.b >= 8 && Math.abs(b.card.l - b.hero.l) <= 1 && Math.abs(b.card.r - b.hero.r) <= 1, JSON.stringify(b));
      R.check(`${label}: no sideways scroll`, await noHScroll(p));
      const small = await tapTargets(p, '[data-testid="rating-change"]');
      R.check(`${label}: tap targets are at least 44x44`, !small.length, small.join(', '));
      const seen = await p.evaluate(() => window.__card);
      R.check(`${label}: an old result shows no celebration (no count-up, nothing animates)`, seen.deltas.length === 1 && !seen.moves.length, JSON.stringify(seen));
      ok(`${label}: no errors`, p);
      await p.close();
    }
  }
}

async function missing(browser) {
  const p = await newPage(browser, { seed: ['snapshot'], ...PHONE });
  await openV4(p, 'result/nope.json');
  R.check('missing result: goes to /v4/results', await waitPath(p, '/v4/results'), pathOf(p));
  ok('missing result: no errors', p);
  await p.close();
}

async function dark(browser) {
  for (const [vp, nm] of [[PHONE, 'phone'], [DESKTOP, 'desktop']]) {
    const p = await newPage(browser, { seed: ['snapshot', 'dark'], ...vp });
    for (const [path, id] of [[`result/${encodeURIComponent(MCQ[0].file)}`, 'res-hero'], ['results', 'mcqHist']]) {
      await openV4(p, path);
      await p.waitForSelector(`[data-testid="${id}"]`, { timeout: 15000 }).catch(() => {});
      const bad = await contrast(p, ['.v4 [data-testid="v4-h1"]', '.v4 [data-testid="res-hero"] [dir="auto"]', '.v4 [data-testid="rating-change"] [dir="auto"]',
        '.v4 [data-testid="mcqHist"] [dir="auto"]',
        '.v4 [data-testid="weakHist"] [dir="auto"]', '.v4 [data-testid="leftNote"]', '.v4 [data-testid="retry-meter"] [dir="auto"]', '.v4 [data-testid="res-topics"] [dir="auto"]']);
      R.check(`dark ${nm} ${path.split('/')[0]}: dark theme, text passes AA`, (await isDarkUi(p)) && !bad.length, bad.slice(0, 6).join(' ; '));
    }
    ok(`dark ${nm}: no errors`, p);
    await p.close();
  }
}

/* the end of a running exam (its saved result is what this page shows): a confirm open when the time runs out closes with
   the exam; a second tab on the same exam leaves when the first one submits, and saves no second result; a broken
   livemcq-running record goes home without a crash */
const RUN = JSON.parse(JSON.parse(readFileSync(new URL('./fixtures/running.json', import.meta.url), 'utf8')).mcq);
const putRunning = (p, minutes) => p.evaluate((k, v, m) => { const o = JSON.parse(v); o.minutes = m; o.startedAt = Date.now(); localStorage.setItem(k, JSON.stringify(o)); }, RUNNING_KEY, JSON.stringify(RUN), minutes);

async function examEnd(browser) {
  const p = await newPage(browser, { seed: ['snapshot'], ...PHONE });
  await openV4(p, '');
  await putRunning(p, 0.3);
  await openV4(p, 'exam');
  await p.waitForSelector('[data-testid="q0-opt0"]', { timeout: 15000 });
  await click(p, 'submit');
  const t = await dialogText(p).catch(() => '');
  R.check('exam end: Submit asks before the time runs out', t.includes('Submit the exam?'), short(t));
  await p.waitForFunction(() => location.pathname.includes('/v4/result/'), { timeout: 30000 }).catch(() => {});
  await wait(600);
  R.check('exam end: the time runs out under the open Submit confirm -> the result opens with no confirm left over',
    pathOf(p).startsWith('/v4/result/') && !(await has(p, 'dlg')), `${pathOf(p)} dlg=${await has(p, 'dlg')}`);
  ok('exam end: no errors', p);
  await p.close();
}

async function twoTabs(browser) {
  const p = await newPage(browser, { seed: ['snapshot'], ...DESKTOP });
  await openV4(p, '');
  await putRunning(p, 60);
  const before = (await stored(p)).results.length;
  await openV4(p, 'exam');
  await p.waitForSelector('[data-testid="q0-opt0"]', { timeout: 15000 });
  const p2 = await p.browserContext().newPage();
  Object.assign(p2, { errors: [], failed: [], nativeDialogs: [] });
  p2.on('pageerror', e => p2.errors.push(String(e && e.message || e)));
  p2.on('dialog', d => { p2.nativeDialogs.push(d.message()); d.accept().catch(() => {}); });
  await p2.setViewport(DESKTOP);
  await openV4(p2, 'exam');
  await p2.waitForSelector('[data-testid="q0-opt0"]', { timeout: 15000 });
  await p2.$eval('[data-testid="q1-opt1"]', e => e.click()); await wait(300);
  await p.bringToFront();
  R.check('two tabs: an answer in one tab shows in the other', await p.$eval('[data-testid="q1-opt1"]', e => e.getAttribute('data-state')).catch(() => null) === 'sel');
  await click(p, 'q0-opt0'); await wait(200);
  await click(p, 'submit'); await dialogOk(p);
  await p.waitForFunction(() => location.pathname.includes('/v4/result/'), { timeout: 10000 }).catch(() => {});
  await p2.bringToFront();
  await p2.waitForFunction(() => !location.pathname.endsWith('/exam'), { timeout: 10000 }).catch(() => {});
  await p2.$eval('[data-testid="q2-opt0"]', e => e.click()).catch(() => {});
  await wait(800);
  const after = await stored(p);
  const saved = after.results[after.results.length - 1];
  R.check('two tabs: submitting in one tab sends the other one away from the exam', pathOf(p2) === '/v4', pathOf(p2));
  R.check('two tabs: one result, with both tabs\' answers, and no running exam left behind',
    after.results.length === before + 1 && !!saved && saved.answers.filter(a => a.chosen !== null).length === 2 && !(await readKey(p, RUNNING_KEY)),
    `${after.results.length - before} ${saved && saved.answers.map(a => a.chosen).join(',')}`);
  ok('two tabs: no errors', p2);
  await p2.close();
  await p.close();
}

async function broken(browser) {
  const p = await newPage(browser, { seed: ['snapshot'], ...PHONE });
  await openV4(p, '');
  await p.evaluate(k => localStorage.setItem(k, '{"title":"old"}'), RUNNING_KEY);
  await openV4(p, 'exam').catch(() => {});
  await p.waitForFunction(() => !location.pathname.endsWith('/exam'), { timeout: 10000 }).catch(() => {});
  R.check('broken running record: /v4/exam goes home and drops it', pathOf(p) === '/v4' && !(await readKey(p, RUNNING_KEY)), pathOf(p));
  ok('broken running record: no errors', p);
  await p.close();
}

const browser = await launch();
try {
  let v3 = { weak: [] };
  try { v3 = v3Facts(); } catch (e) { R.check('v3 facts: ran', false, short(e && e.stack || e, 300)); }
  R.check('fixture: the snapshot has MCQ and written results, the newest is a subject exam', MCQ.length >= 2 && WR.length >= 1 && !!MCQ[0].scope);
  for (const [vp, nm] of [[PHONE, 'phone'], [DESKTOP, 'desktop']]) {
    for (const t of [result, history]) {
      try { await t(browser, vp, nm, v3); } catch (e) { R.check(`${nm} ${t.name}: ran to the end`, false, short(e && e.stack || e, 400)); }
    }
  }
  for (const t of [rating, missing, dark, source, examEnd, twoTabs, broken]) {
    try { await t(browser); } catch (e) { R.check(`${t.name}: ran to the end`, false, short(e && e.stack || e, 400)); }
  }
} finally {
  await shutdown(browser);
}
process.exit(R.done('v4-x2') ? 1 : 0);
