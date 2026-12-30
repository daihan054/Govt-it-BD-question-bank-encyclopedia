import { DARK_KEY, LS_KEY, clickId, launch, newPage, noNativeDialogs, readState, reporter, short, shutdown, wait } from './harness.mjs';
import {
  DESKTOP, PHONE, SITE_TITLE, contrast, count, dataJson, focusRing, h1Count, isDarkUi, issues, noHScroll, openV4, tapTargets, textOf,
} from './v4-kit.mjs';

/* v4 MCQ Reading mode (src/features/v4/mcq/read): the subjects list, a subject page and a subtopic page on phone 390 and
   desktop 1280; the Memorized switch (P28) with its count and the "Not memorized yet" filter; the answers, tags,
   explanation and pager (P27); the tree ticks subtopic -> subject -> Reading mode section (P23 for reading); and the
   question-source setting: with "previous" or "practice" every list, count, "x / y memorized" and tick counts only that
   source, and memorized questions of the hidden source tick nothing. Every expected count is computed from the built
   data/*.json, nothing by name.
   Run: SITE_DIR=<build> PORT=8824 node tests/v4-m2.mjs */

const R = reporter();
const index = dataJson('index.json');
const ids = dataJson('ids.json');
const topicQs = t => dataJson(`mcq/${encodeURIComponent(t)}.json`);
const sum = a => a.reduce((x, y) => x + y, 0);

const byTopic = new Map();
for (const [id, t] of ids.mcq) {
  const k = ids.topics[t];
  if (!byTopic.has(k)) byTopic.set(k, []);
  byTopic.get(k).push(id);
}
const subsOf = t => {
  const m = new Map();
  for (const q of topicQs(t)) {
    if (!m.has(q.sub)) m.set(q.sub, []);
    m.get(q.sub).push(q);
  }
  return m;
};
/* a subject with a one-page subtopic (3..20 questions) and at least one other subtopic */
const [TOPIC, SUB, SUB_QS] = (() => {
  for (const [t] of [...byTopic].sort((a, b) => a[1].length - b[1].length)) {
    const subs = subsOf(t);
    if (subs.size < 2) continue;
    const hit = [...subs].filter(([s, l]) => l.length >= 3 && l.length <= 20 && !/[/%#?]/.test(s)).sort((a, b) => a[1].length - b[1].length)[0];
    if (hit) return [t, hit[0], hit[1]];
  }
  throw new Error('no subject with a one-page subtopic');
})();
const SUB_IDS = SUB_QS.map(q => q.id);
/* a subtopic with more than one page (over 20 questions) */
const [BIG_T, BIG_S, BIG_N] = (() => {
  for (const t of index.mcq.topics) for (const s of t.subs) if (s.n[0] + s.n[1] > 20 && !/[/%#?]/.test(s.sub)) return [t.topic, s.sub, s.n[0] + s.n[1]];
  return [null, null, 0];
})();
const topicIdx = index.mcq.topics.find(t => t.topic === TOPIC);
const SUBJECTS = index.mcq.topics.filter(t => sum(t.subs.map(s => s.n[0] + s.n[1])) > 0).length;
const SUBS = topicIdx.subs.filter(s => s.n[0] + s.n[1] > 0).length;
const TOPIC_N = sum(topicIdx.subs.map(s => s.n[0] + s.n[1]));

const subPath = (t, s) => `mcq/read/${encodeURIComponent(t)}/${encodeURIComponent(s)}`;
const memoOf = list => Object.fromEntries(list.map((id, i) => [id, 1_800_000_000 + i]));
const state = extra => JSON.stringify({ results: [], practice: [], written: [], writtenResults: [], drafts: {}, bookmarks: [], settings: {}, course: {}, ...extra });

async function seeded(browser, value, opts = {}, dark = false) {
  const p = await newPage(browser, opts);
  await p.evaluateOnNewDocument((k, v, dk, dark) => {
    try {
      if (sessionStorage.getItem('__m2_seeded')) return;
      sessionStorage.setItem('__m2_seeded', '1');
      localStorage.setItem(k, v);
      if (dark) localStorage.setItem(dk, '1');
    } catch { /* storage blocked */ }
  }, LS_KEY, value, DARK_KEY, dark);
  return p;
}

const rows = (p, id) => p.$$eval(`[data-testid="${id}"]`, (l, id) => l.map(e => {
  const a = e.closest('a') || e;
  const b = e.querySelector(`[data-testid="${id}-status"]`);
  return { href: decodeURIComponent(a.getAttribute('href') || ''), text: e.innerText.trim(), state: b ? b.getAttribute('data-state') : null, label: b ? b.getAttribute('aria-label') : null };
}), id);
const columns = (p, id) => p.$$eval(`[data-testid="${id}"]`, l => new Set(l.map(e => Math.round(e.getBoundingClientRect().left))).size);
const statusOf = (p, id) => p.$eval(`[data-testid="${id}"]`, e => e.getAttribute('data-state')).catch(() => null);
const waitFor = async (fn, test, timeout = 15000) => {
  const end = Date.now() + timeout;
  let last;
  while (Date.now() < end) {
    last = await fn().catch(() => undefined);
    if (test(last)) return last;
    await wait(200);
  }
  return last;
};
const checked = (p, id) => p.$eval(`[data-testid="${id}"]`, e => e.getAttribute('aria-checked')).catch(() => null);
const cards = p => count(p, '[data-testid^="q"][data-testid$="-opt0"]');

async function layout(p, name) {
  R.check(`${name}: one H1`, (await h1Count(p)) === 1, String(await h1Count(p)));
  R.check(`${name}: document title`, (await p.title()).endsWith(SITE_TITLE), await p.title());
  R.check(`${name}: no sideways scroll`, await noHScroll(p));
  const small = await tapTargets(p);
  R.check(`${name}: tap targets are at least 44x44`, !small.length, small.slice(0, 6).join(', '));
}

async function pages(browser) {
  for (const [vn, view] of [['phone', PHONE], ['desktop', DESKTOP]]) {
    const p = await seeded(browser, state({}), view);
    await openV4(p, 'mcq/read');
    await p.waitForSelector('[data-testid="subject-row"]', { timeout: 15000 }).catch(() => {});
    await layout(p, `${vn} subjects`);
    const subj = await rows(p, 'subject-row');
    R.check(`${vn} subjects: one row per subject with MCQs (${SUBJECTS}), each a link with a status badge`,
      subj.length === SUBJECTS && subj.every(r => r.href.includes('/v4/mcq/read/') && r.state === 'none'), `${subj.length} rows`);
    R.check(`${vn} subjects: the section badge says Not started`, (await p.$eval('[data-testid="read-section"]', e => e.getAttribute('aria-label')).catch(() => null)) === 'Not started');
    R.check(`${vn} subjects: rows are at least 56 px`, (await p.$$eval('[data-testid="subject-row"]', l => l.every(e => e.getBoundingClientRect().height >= 55.5))));
    const cols = vn === 'desktop' ? 2 : 1;
    R.check(`${vn} subjects: rows in ${cols} column(s)`, (await columns(p, 'subject-row')) === cols, String(await columns(p, 'subject-row')));
    const ring = await focusRing(p, 6);
    R.check(`${vn} subjects: focus ring is visible`, !ring.length, ring.join(', '));

    await openV4(p, `mcq/read/${encodeURIComponent(TOPIC)}`);
    await p.waitForSelector('[data-testid="sub-row"]', { timeout: 15000 }).catch(() => {});
    await layout(p, `${vn} subject`);
    const subs = await rows(p, 'sub-row');
    R.check(`${vn} subject: All questions plus one row per subtopic (${SUBS})`, subs.length === SUBS && (await count(p, '[data-testid="row-all"]')) === 1, String(subs.length));
    R.check(`${vn} subject: subtopic rows in ${cols} column(s)`, (await columns(p, 'sub-row')) === cols, String(await columns(p, 'sub-row')));
    R.check(`${vn} subject: All questions says ${TOPIC_N} questions`, ((await textOf(p, 'row-all')) || '').includes(`${TOPIC_N} question`), await textOf(p, 'row-all'));
    const tp = await waitFor(() => textOf(p, 'topic-progress'), t => /subtopics memorized/.test(t || ''));
    R.check(`${vn} subject: the meter says 0/${SUBS} subtopics memorized, 0/${TOPIC_N} questions`,
      (tp || '').includes(`0/${SUBS} subtopics memorized`) && (tp || '').includes(`0/${TOPIC_N} questions`), short(tp));

    await openV4(p, subPath(TOPIC, SUB));
    await p.waitForSelector('[data-testid="memo-0"]', { timeout: 15000 }).catch(() => {});
    await layout(p, `${vn} subtopic`);
    const N = SUB_IDS.length;
    R.check(`${vn} subtopic: read-count says ${N} questions`, ((await textOf(p, 'read-count')) || '').startsWith(`${N} question`), await textOf(p, 'read-count'));
    R.check(`${vn} subtopic: every card has its memorized switch, off`, (await count(p, '[data-testid^="memo-"][role="switch"]')) === N && (await checked(p, 'memo-0')) === 'false');
    const right = await p.$$eval('[data-state="right"]', l => l.length);
    const gradable = SUB_QS.filter(q => q.answer !== null && q.answer !== undefined && q.answer < q.options.length).length;
    R.check(`${vn} subtopic: the correct option is marked on every gradable card (${gradable})`, right === gradable, String(right));
    const first = SUB_QS.findIndex(q => q.answer !== null && q.answer !== undefined);
    if (first >= 0) R.check(`${vn} subtopic: card ${first} marks option ${SUB_QS[first].answer}`, (await statusOf(p, `q${first}-opt${SUB_QS[first].answer}`)) === 'right');
    const exams = sum(SUB_QS.map(q => (q.exams || []).length));
    const prac = SUB_QS.filter(q => q.source === 'practice' && q.tag).length;
    R.check(`${vn} subtopic: exam tags from the data (${exams})`, (await count(p, '[data-testid="exam-tag"]')) === exams, String(await count(p, '[data-testid="exam-tag"]')));
    R.check(`${vn} subtopic: practice tags shown for practice questions`, prac ? (await count(p, '[data-testid="practice-tag"]')) >= prac : true);
    const expl = SUB_QS.filter(q => q.hasExpl).length;
    R.check(`${vn} subtopic: one explanation fold per question with one (${expl})`, (await count(p, '[data-testid="expl-details"]')) === expl);
    const mb = await p.$eval('[data-testid="memo-0"]', e => { const r = e.getBoundingClientRect(); return { h: r.height, l: r.left, r: r.right, w: innerWidth }; });
    R.check(`${vn} subtopic: the switch is at least 44 px tall and on screen`, mb.h >= 44 && mb.l >= 0 && mb.r <= mb.w, JSON.stringify(mb));
    R.check(`${vn} subtopic: the switch sits in the card after the explanation fold`, await p.evaluate(() => {
      const card = document.querySelector('[data-testid="q0"]'), m = document.querySelector('[data-testid="memo-0"]');
      const ans = card && [...card.querySelectorAll('[data-testid="expl-details"]')].pop();
      return !!(card && m && card.contains(m) && (!ans || (ans.compareDocumentPosition(m) & Node.DOCUMENT_POSITION_FOLLOWING)));
    }));
    const type = await p.$eval('[data-testid="q0"] .v4-read [dir="auto"]', e => { const s = getComputedStyle(e); return { f: parseFloat(s.fontSize), l: parseFloat(s.lineHeight) / parseFloat(s.fontSize) }; }).catch(() => null);
    R.check(`${vn} subtopic: question text is at least 17 px with line-height 1.7`, !!type && type.f >= 17 && type.l >= 1.7, JSON.stringify(type));
    if (vn === 'desktop') {
      /* the page area is the scroller without its two 24 px gutters; the read width caps the card at 1120 - 48 */
      const c = await p.$eval('[data-testid="q0"]', e => ({ w: e.getBoundingClientRect().width, area: e.closest('[data-testid="v4-page"]').clientWidth - 48 }));
      R.check('desktop subtopic: the card is at most 1072 px and fills the page area', c.w <= 1072.5 && c.w >= 900 && c.w >= Math.min(1072, c.area) - 1, JSON.stringify(c));
    }
    if (expl) {
      const k = SUB_QS.findIndex(q => q.hasExpl);
      await p.$eval(`[data-testid="q${k}"] [data-testid="expl-details-head"]`, e => e.click());
      const body = await waitFor(() => p.$eval(`[data-testid="q${k}"] [data-testid="expl-details-body"]`, e => e.innerText.trim()), t => !!t && t.length > 5);
      R.check(`${vn} subtopic: the explanation loads when opened`, !!body && body.length > 5, short(body));
    }
    R.check(`${vn}: no page errors, failed requests or native dialogs`, !issues(p).length && noNativeDialogs(p), short(issues(p).join(' | '), 300));
    await p.close();
  }
}

async function memo(browser) {
  const p = await seeded(browser, state({}), PHONE);
  const N = SUB_IDS.length;
  await openV4(p, subPath(TOPIC, SUB));
  await p.waitForSelector('[data-testid="memo-0"]', { timeout: 15000 }).catch(() => {});
  R.check('memo: count says 0 / N memorized', ((await textOf(p, 'memo-count')) || '').startsWith(`0 / ${N} memorized`), await textOf(p, 'memo-count'));
  await clickId(p, 'memo-0');
  const c1 = await waitFor(() => textOf(p, 'memo-count'), t => (t || '').startsWith(`1 / ${N} memorized`));
  R.check('memo: marking one makes it 1 / N', (c1 || '').startsWith(`1 / ${N} memorized`), short(c1));
  R.check('memo: the switch is on (aria-checked) and the card gets the green edge', (await checked(p, 'memo-0')) === 'true' && !!(await p.$('[data-testid="memo-edge-0"]')));
  await wait(400);
  const saved = JSON.parse((await readState(p)) || '{}');
  R.check('memo: localStorage keeps memo with the question id', !!saved.memo && saved.memo[SUB_IDS[0]] > 0, short(JSON.stringify(saved.memo || null), 100));
  await p.reload({ waitUntil: 'domcontentloaded' });
  const c2 = await waitFor(() => textOf(p, 'memo-count'), t => /memorized/.test(t || ''));
  R.check('memo: the mark survives a reload', (c2 || '').startsWith(`1 / ${N}`) && (await checked(p, 'memo-0')) === 'true', short(c2));

  await clickId(p, 'memo-left');
  await wait(300);
  R.check('filter: "Not memorized yet" shows the N-1 left and is checked', (await cards(p)) === N - 1
    && (await p.$eval('[data-testid="memo-left"]', e => e.getAttribute('aria-checked'))) === 'true', String(await cards(p)));
  await clickId(p, 'memo-0');
  await waitFor(() => textOf(p, 'memo-count'), t => (t || '').startsWith(`2 / ${N}`));
  R.check('filter: marking one keeps it in place, now green', (await cards(p)) === N - 1 && (await checked(p, 'memo-0')) === 'true' && !!(await p.$('[data-testid="memo-edge-0"]')));
  await clickId(p, 'memo-all');
  await wait(300);
  await clickId(p, 'memo-left');
  await wait(300);
  R.check('filter: pressing it again drops the newly memorized one', (await cards(p)) === N - 2, String(await cards(p)));
  await clickId(p, 'memo-all');
  await wait(300);
  R.check('filter: All shows every question again', (await cards(p)) === N);
  await clickId(p, 'memo-0');
  const c3 = await waitFor(() => textOf(p, 'memo-count'), t => (t || '').startsWith(`1 / ${N}`));
  R.check('unmark: the count goes back down, the switch is off', (c3 || '').startsWith(`1 / ${N}`) && (await checked(p, 'memo-0')) === 'false', short(c3));
  await wait(400);
  const s2 = JSON.parse((await readState(p)) || '{}');
  R.check('unmark: localStorage keeps it as unmarked (negative time)', !!s2.memo && s2.memo[SUB_IDS[0]] < 0, String(s2.memo && s2.memo[SUB_IDS[0]]));
  R.check('memo flow: no page errors or failed requests', !issues(p).length, short(issues(p).join(' | '), 300));
  await p.close();
}

async function pager(browser) {
  if (!BIG_T) { R.warn('pager: no subtopic over 20 questions'); return; }
  const p = await seeded(browser, state({}), DESKTOP);
  await openV4(p, subPath(BIG_T, BIG_S));
  await p.waitForSelector('[data-testid="pageno"]', { timeout: 15000 }).catch(() => {});
  const pagesN = Math.ceil(BIG_N / 20);
  R.check(`pager: ${BIG_N} questions -> Page 1 of ${pagesN}, 20 cards`, (await textOf(p, 'pageno')) === `Page 1 of ${pagesN}` && (await cards(p)) === 20, `${await textOf(p, 'pageno')} ${await cards(p)}`);
  await clickId(p, 'next');
  await waitFor(() => textOf(p, 'pageno'), t => t === `Page 2 of ${pagesN}`);
  const n1 = await p.$eval('[data-testid="q0"]', e => e.innerText).catch(() => '');
  R.check('pager: Next shows page 2 starting at question 21', (await textOf(p, 'pageno')) === `Page 2 of ${pagesN}` && n1.includes('Question 21'), short(n1, 40));
  await p.close();
}

async function ticks(browser) {
  let p = await seeded(browser, state({ memo: memoOf(SUB_IDS) }), DESKTOP);
  await openV4(p, `mcq/read/${encodeURIComponent(TOPIC)}`);
  const subs = await waitFor(() => rows(p, 'sub-row'), l => (l || []).some(x => x.state === 'done'));
  R.check('subtopic memorized: its row shows ✓, the others do not', (subs || []).filter(x => x.state === 'done').map(x => x.href.split('/').pop()).join() === SUB,
    JSON.stringify((subs || []).map(x => [x.href.split('/').pop(), x.state])));
  R.check('subtopic memorized: All questions (the subject) shows %, not ✓', (await statusOf(p, 'row-all-status')) === 'partial');
  R.check('subtopic memorized: the meter says 1 subtopic memorized', ((await textOf(p, 'topic-progress')) || '').includes(`1/${SUBS} subtopics memorized`), await textOf(p, 'topic-progress'));
  await openV4(p, subPath(TOPIC, SUB));
  const mc = await waitFor(() => textOf(p, 'memo-count'), t => /all memorized ✓/.test(t || ''));
  R.check('subtopic memorized: its page says all memorized ✓', /all memorized ✓/.test(mc || ''), short(mc));
  await openV4(p, 'mcq/read');
  const s1 = await waitFor(() => rows(p, 'subject-row'), l => (l || []).some(x => x.state === 'partial'));
  const mine = (s1 || []).find(x => x.href.endsWith('/v4/mcq/read/' + TOPIC));
  R.check('subtopic memorized: the subject row shows %, the section badge %', mine?.state === 'partial' && (await statusOf(p, 'read-section')) === 'partial',
    JSON.stringify(mine));
  await p.close();

  p = await seeded(browser, state({ memo: memoOf(byTopic.get(TOPIC)) }), DESKTOP);
  await openV4(p, `mcq/read/${encodeURIComponent(TOPIC)}`);
  await waitFor(() => statusOf(p, 'row-all-status'), s => s === 'done');
  const all = await rows(p, 'sub-row');
  R.check('subject memorized: All questions, the header and every subtopic show ✓', (await statusOf(p, 'row-all-status')) === 'done'
    && (await statusOf(p, 'subject-status')) === 'done' && all.length > 0 && all.every(x => x.state === 'done'), JSON.stringify(all.map(x => x.state)));
  await openV4(p, 'mcq/read');
  const s2 = await waitFor(() => rows(p, 'subject-row'), l => (l || []).some(x => x.state === 'done'));
  R.check('subject memorized: only its subject row shows ✓', (s2 || []).filter(x => x.state === 'done').map(x => x.href.split('/').pop()).join() === TOPIC);
  R.check('subject memorized: the Reading mode section badge shows %, not ✓', (await statusOf(p, 'read-section')) === 'partial');
  await p.close();

  p = await seeded(browser, state({ memo: memoOf(ids.mcq.map(([id]) => id)) }), PHONE);
  await openV4(p, 'mcq/read');
  await waitFor(() => statusOf(p, 'read-section'), s => s === 'done');
  const s3 = await rows(p, 'subject-row');
  R.check('every MCQ memorized: the section badge and every subject row show ✓', (await statusOf(p, 'read-section')) === 'done' && s3.length === SUBJECTS
    && s3.every(x => x.state === 'done'), String(s3.filter(x => x.state !== 'done').length));
  R.check('ticks: no page errors or failed requests', !issues(p).length, short(issues(p).join(' | '), 300));
  await p.close();
}

/* a subject and a subtopic with questions of both sources, for the source-setting checks */
const SRC = ['previous', 'practice'];
const [MIX, MIX_SUB] = (() => {
  for (const t of index.mcq.topics) {
    const s = t.subs.find(x => x.n[0] > 0 && x.n[1] > 0 && !/[/%#?]/.test(x.sub));
    if (s) return [t.topic, s.sub];
  }
  return [null, null];
})();
const idsOf = (t, k) => ids.mcq.filter(([, ti, s]) => ids.topics[ti] === t && s === k).map(([id]) => id);

async function source(browser) {
  if (!MIX) { R.warn('source: no subtopic with both previous and practice MCQs'); return; }
  const mixIdx = index.mcq.topics.find(t => t.topic === MIX);
  const mixQs = topicQs(MIX).filter(q => q.sub === MIX_SUB);
  for (const [k, src] of SRC.entries()) {
    const subjects = index.mcq.topics.filter(t => sum(t.subs.map(x => x.n[k])) > 0);
    const subs = mixIdx.subs.filter(x => x.n[k] > 0).length;
    const topicN = sum(mixIdx.subs.map(x => x.n[k]));
    const subQs = mixQs.filter(q => q.source === src);
    let p = await seeded(browser, state({ settings: { questionSource: src }, memo: memoOf(idsOf(MIX, 1 - k)) }), DESKTOP);
    await openV4(p, 'mcq/read');
    await p.waitForSelector('[data-testid="subject-row"]', { timeout: 15000 }).catch(() => {});
    await wait(800);
    const subj = await rows(p, 'subject-row');
    const mine = subj.find(x => x.href.endsWith('/v4/mcq/read/' + MIX));
    R.check(`source ${src} subjects: one row per subject with ${src} MCQs (${subjects.length})`, subj.length === subjects.length, String(subj.length));
    R.check(`source ${src} subjects: ${MIX} counts only its ${topicN} ${src} questions`, !!mine && mine.text.includes(`${topicN} question`), short(mine?.text));
    R.check(`source ${src} subjects: memorized ${SRC[1 - k]} questions tick nothing (row and section Not started)`,
      mine?.state === 'none' && (await statusOf(p, 'read-section')) === 'none', `${mine?.state} ${await statusOf(p, 'read-section')}`);
    await openV4(p, `mcq/read/${encodeURIComponent(MIX)}`);
    await p.waitForSelector('[data-testid="sub-row"]', { timeout: 15000 }).catch(() => {});
    R.check(`source ${src} subject: one row per subtopic with ${src} MCQs (${subs}) and All questions says ${topicN}`,
      (await count(p, '[data-testid="sub-row"]')) === subs && ((await textOf(p, 'row-all')) || '').includes(`${topicN} question`),
      `${await count(p, '[data-testid="sub-row"]')} ${await textOf(p, 'row-all')}`);
    const tp = await waitFor(() => textOf(p, 'topic-progress'), t => /subtopics memorized/.test(t || ''));
    R.check(`source ${src} subject: the meter says 0/${subs} subtopics, 0/${topicN} questions`,
      (tp || '').includes(`0/${subs} subtopics memorized`) && (tp || '').includes(`0/${topicN} questions`), short(tp));
    R.check(`source ${src} subject: the subject badge is Not started`, (await statusOf(p, 'subject-status')) === 'none');
    await openV4(p, subPath(MIX, MIX_SUB));
    await p.waitForSelector('[data-testid="memo-count"]', { timeout: 15000 }).catch(() => {});
    R.check(`source ${src} subtopic: read-count and "0 / ${subQs.length} memorized" count only ${src} questions`,
      ((await textOf(p, 'read-count')) || '').startsWith(`${subQs.length} question`) && ((await textOf(p, 'memo-count')) || '').startsWith(`0 / ${subQs.length} memorized`),
      `${short(await textOf(p, 'read-count'), 40)} | ${await textOf(p, 'memo-count')}`);
    const pills = subQs.slice(0, 20).reduce((a, q) => a + (q.source === 'practice' && q.tag ? q.tag.split('], [').length : 0), 0);
    R.check(`source ${src} subtopic: ${Math.min(20, subQs.length)} cards, ${pills} practice set pills as on Subject Care`,
      (await cards(p)) === Math.min(20, subQs.length) && (await count(p, '[data-testid="practice-tag"]')) === pills,
      `${await cards(p)} | ${await count(p, '[data-testid="practice-tag"]')}`);
    R.check(`source ${src}: no page errors or failed requests`, !issues(p).length, short(issues(p).join(' | '), 300));
    await p.close();

    p = await seeded(browser, state({ settings: { questionSource: src }, memo: memoOf(idsOf(MIX, k)) }), DESKTOP);
    await openV4(p, 'mcq/read');
    const s2 = await waitFor(() => rows(p, 'subject-row'), l => (l || []).some(x => x.state === 'done'));
    R.check(`source ${src}: every ${src} question of ${MIX} memorized ticks its row ✓ (the ${SRC[1 - k]} ones do not count)`,
      (s2 || []).filter(x => x.state === 'done').map(x => x.href.split('/').pop()).join() === MIX, JSON.stringify((s2 || []).filter(x => x.state !== 'none').map(x => x.href.split('/').pop())));
    await openV4(p, subPath(MIX, MIX_SUB));
    const mc = await waitFor(() => textOf(p, 'memo-count'), t => /memorized/.test(t || ''));
    R.check(`source ${src} subtopic: "${subQs.length} / ${subQs.length} memorized · all memorized ✓"`, (mc || '').startsWith(`${subQs.length} / ${subQs.length} memorized`) && /all memorized ✓/.test(mc || ''), short(mc));
    await p.close();
  }
  const p = await seeded(browser, state({ memo: memoOf(idsOf(MIX, 1)) }), DESKTOP);
  await openV4(p, 'mcq/read');
  const s3 = await waitFor(() => rows(p, 'subject-row'), l => (l || []).some(x => x.state === 'partial'));
  R.check(`source both: the same practice marks show ${MIX} as started (%)`, (s3 || []).find(x => x.href.endsWith('/v4/mcq/read/' + MIX))?.state === 'partial');
  await p.close();
}

async function dark(browser) {
  for (const [vn, view] of [['phone', PHONE], ['desktop', DESKTOP]]) {
    const p = await seeded(browser, state({ memo: memoOf(SUB_IDS.slice(0, 1)) }), view, true);
    await openV4(p, subPath(TOPIC, SUB));
    await p.waitForSelector('[data-testid="memo-0"]', { timeout: 15000 }).catch(() => {});
    R.check(`dark ${vn}: the subtopic page is dark`, await isDarkUi(p));
    const bad = await contrast(p, ['[data-testid="read-count"]', '[data-testid="memo-count"] [dir="auto"]', '[data-testid="memo-0-text"]', '[data-testid="memo-1-text"]', '[data-testid="q0"] [dir="auto"]']);
    const letters = bad.filter(b => /"[A-E]" [\d.]+$/.test(b));
    if (letters.length) R.warn(`dark ${vn}: kit McqQuestion option letter on the green circle is below AA (kit issue, reported)`, letters[0]);
    const rest = bad.filter(b => !letters.includes(b));
    R.check(`dark ${vn}: text contrast passes AA`, !rest.length, rest.slice(0, 4).join(' ; '));
    await layout(p, `dark ${vn} subtopic`);
    await openV4(p, 'mcq/read');
    const bad2 = await contrast(p, ['[data-testid="subject-row"] [dir="auto"]']);
    R.check(`dark ${vn}: subjects text contrast passes AA`, !bad2.length, bad2.slice(0, 4).join(' ; '));
    await p.close();
  }
}

/* a failed explanations load says so with a retry (never "No explanation."), and the retry shows the text; a subject
   without questions of the chosen source shows the empty state, not "Pick a subtopic" over a 0-question row */
async function failures(browser) {
  const k = SUB_QS.findIndex(q => q.hasExpl);
  if (k >= 0) {
    const p = await seeded(browser, state({}), DESKTOP);
    let block = true;
    await p.setRequestInterception(true);
    p.on('request', r => (block && r.url().includes('/data/explanations/') ? r.respond({ status: 503, body: 'down' }) : r.continue()));
    await openV4(p, subPath(TOPIC, SUB));
    await p.waitForSelector(`[data-testid="q${k}"]`, { timeout: 15000 }).catch(() => {});
    await p.$eval(`[data-testid="q${k}"] [data-testid="expl-details-head"]`, e => e.click());
    const err = await waitFor(() => p.$(`[data-testid="q${k}"] [data-testid="expl-error"]`), Boolean, 15000);
    const body = await p.$eval(`[data-testid="q${k}"] [data-testid="expl-details-body"]`, e => e.innerText).catch(() => '');
    R.check('explanation load fails: an error with a retry, not "No explanation."', !!err && !body.includes(RCOPY_NO_EXPL), short(body, 120));
    block = false;
    await clickId(p, 'expl-error-retry');
    const text = await waitFor(() => p.$eval(`[data-testid="q${k}"] [data-testid="expl-details-body"]`, e => e.innerText.trim()).catch(() => ''),
      t => !!t && t.length > 5 && !/Try again/.test(t), 15000);
    R.check('explanation retry: the text shows', !!text && !(await p.$(`[data-testid="q${k}"] [data-testid="expl-error"]`)), short(text, 80));
    p.failed.length = 0;
    R.check('explanation failure: no page errors', !p.errors.length, p.errors.join(' | '));
    await p.close();
  }
  const none = index.mcq.topics.find(t => t.subs.some(x => x.n[0] > 0) && t.subs.every(x => x.n[1] === 0));
  if (none) {
    const p = await seeded(browser, state({ settings: { questionSource: 'practice' } }), PHONE);
    await openV4(p, `mcq/read/${encodeURIComponent(none.topic)}`);
    await p.waitForSelector('[data-testid="read-empty"]', { timeout: 15000 }).catch(() => {});
    R.check(`practice source: ${none.topic} (no practice questions) shows the empty state, no 0-question row`,
      !!(await p.$('[data-testid="read-empty"]')) && !(await p.$('[data-testid="row-all"]')), String(await textOf(p, 'read-empty')));
    R.check('practice source empty subject: no errors or failed requests', !issues(p).length, issues(p).join(' | '));
    await p.close();
  }
}
const RCOPY_NO_EXPL = 'No explanation.';

const browser = await launch();
let failed = 0;
try {
  R.info(`picked ${TOPIC} / ${SUB} (${SUB_IDS.length} questions); pager on ${BIG_T} / ${BIG_S} (${BIG_N})`);
  await pages(browser);
  await memo(browser);
  await pager(browser);
  await ticks(browser);
  await source(browser);
  await failures(browser);
  await dark(browser);
  failed = R.done('v4 mcq reading (M2)');
} catch (e) {
  console.error('V4 M2 CRASHED', e);
  failed = 1;
} finally {
  await shutdown(browser);
}
process.exit(failed ? 1 : 0);
