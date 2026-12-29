import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { siteDir } from './server.mjs';
import { LS_KEY, clickId, launch, newPage, openNew, readState, reporter, short, shutdown, wait } from './harness.mjs';

/* v3 MCQ tree ticks. Reading mode: the per-question "memorized" switch, its count, the "Not memorized yet" filter, and the
   ✓ that rolls up subtopic -> subject -> the hub's Reading mode tile. Subject Care: subject ✓ -> the hub's Subject Care tile
   and the "X / Y subjects complete" line. Everything is picked from the built data, nothing by name.
   Run: SITE_DIR=<build> PORT=<port> node tests/v3-memo-mcq.mjs */

const R = reporter();
const DATA = join(siteDir(), 'data');
const json = f => JSON.parse(readFileSync(join(DATA, f), 'utf8'));
const index = json('index.json');
const ids = json('ids.json');
const pool = json('pool.json');
const SRC = ['previous', 'practice'];

const issues = page => [...page.errors.map(e => 'error: ' + e), ...page.failed.map(f => 'request: ' + f)];
const count = (p, sel) => p.$$eval(sel, l => l.length);
const subPath = (t, s) => `v3/mcq/read/${t}/${encodeURIComponent(s)}`;

/* every MCQ id per subject (source 'both', the default setting) and per subject + subtopic from the topic JSON */
const byTopic = new Map();
for (const [id, t] of ids.mcq) {
  const k = ids.topics[t];
  if (!byTopic.has(k)) byTopic.set(k, []);
  byTopic.get(k).push(id);
}
const smallTopic = [...byTopic].filter(([, l]) => l.length > 1).sort((a, b) => a[1].length - b[1].length)[0][0];
const topicQs = t => json(`mcq/${encodeURIComponent(t)}.json`);
const subsOf = t => {
  const m = new Map();
  for (const q of topicQs(t)) {
    if (!m.has(q.sub)) m.set(q.sub, []);
    m.get(q.sub).push(q.id);
  }
  return m;
};
/* a subject with a subtopic of 3..20 questions (one page) and at least one other subtopic */
const [TOPIC, SUB, SUB_IDS] = (() => {
  for (const [t] of [...byTopic].sort((a, b) => a[1].length - b[1].length)) {
    const subs = subsOf(t);
    if (subs.size < 2) continue;
    const hit = [...subs].filter(([s, l]) => l.length >= 3 && l.length <= 20 && !/[/%#?]/.test(s)).sort((a, b) => a[1].length - b[1].length)[0];
    if (hit) return [t, hit[0], hit[1]];
  }
  throw new Error('no subject with a one-page subtopic');
})();

const memoOf = list => Object.fromEntries(list.map((id, i) => [id, 1_800_000_000 + i]));
const state = extra => JSON.stringify({ results: [], practice: [], written: [], writtenResults: [], drafts: {}, bookmarks: [], settings: {}, course: {}, ...extra });

/* one Subject Care exam per subject (scope = the whole subject), every pool id of it answered correctly */
let fileNo = 0;
function careResult(topic) {
  const all = Object.values(pool[topic] || {}).flatMap(([a, b]) => [...a, ...b]);
  const n = String(++fileNo).padStart(3, '0');
  return {
    exam_id: 'custom', exam_title: topic, submitted_at: `2026-12-01T10:00:00.${n}Z`, time_used_sec: 1, time_limit_sec: 60,
    auto_submitted: false, marks: { correct: 1, wrong: -0.25 }, score: all.length, max_score: all.length, correct: all.length,
    wrong: 0, skipped: 0, scope: { topic, sub: '' }, file: `custom_20261201100000${n}.json`,
    answers: all.map((id, i) => ({ id, n: i + 1, topic, chosen: 0, correct_idx: 0, status: 'correct' })),
  };
}

async function seeded(browser, value, opts = {}) {
  const p = await newPage(browser, opts);
  await p.evaluateOnNewDocument((k, v) => {
    try {
      if (sessionStorage.getItem('__memo_seeded')) return;
      sessionStorage.setItem('__memo_seeded', '1');
      localStorage.setItem(k, v);
    } catch { /* storage blocked */ }
  }, LS_KEY, value);
  return p;
}

/* the tile's badge: 'done' (green ✓), a % text, or '' */
const badges = (p, sel) => p.$$eval(sel, l => l.map(e => {
  const a = e.closest('a') || e;
  const ok = e.querySelector('[data-testid="tile-badge"]'), pr = e.querySelector('[data-testid="tile-progress"]');
  return { href: decodeURIComponent(a.getAttribute('href') || ''), title: (e.querySelector('[data-testid$="-title"]') || e).innerText.trim(), b: ok ? 'done' : pr ? pr.innerText.trim() : '' };
}));
const badgeOf = async (p, id) => (await badges(p, `[data-testid="${id}"]`))[0]?.b ?? 'missing';
const waitBadge = async (p, sel, test, timeout = 15000) => {
  const end = Date.now() + timeout;
  let last = [];
  while (Date.now() < end) {
    last = await badges(p, sel).catch(() => []);
    if (test(last)) return last;
    await wait(200);
  }
  return last;
};
const text = (p, id) => p.$eval(`[data-testid="${id}"]`, e => e.innerText.trim()).catch(() => '');
const waitText = async (p, id, re, timeout = 15000) => {
  const end = Date.now() + timeout;
  let t = '';
  while (Date.now() < end) {
    t = await text(p, id);
    if (re.test(t)) return t;
    await wait(150);
  }
  return t;
};
const checked = (p, id) => p.$eval(`[data-testid="${id}"]`, e => e.getAttribute('aria-checked')).catch(() => null);

function dataChecks() {
  const vis = src => (src === 'previous' ? [0] : src === 'practice' ? [1] : [0, 1]);
  const bad = [];
  for (const src of ['both', 'previous', 'practice'])
    for (const t of index.mcq.topics) {
      const want = t.subs.reduce((a, s) => a + vis(src).reduce((b, k) => b + s.n[k], 0), 0);
      const got = ids.mcq.filter(([, ti, s]) => ids.topics[ti] === t.topic && vis(src).includes(s)).length;
      if (want !== got) bad.push(`${src}/${t.topic}: index ${want} ids ${got}`);
    }
  R.check('data: per subject and source, the ids.json count equals mcqCount from index.json', !bad.length, bad.slice(0, 5).join('; '));
  const odd = ids.mcq.filter(([id]) => !/^[0-9a-f]{12}$/.test(id)).length;
  R.check('data: every MCQ id fits the memo id shape', !odd, String(odd));
  R.info(`picked ${TOPIC} / ${SUB} (${SUB_IDS.length} questions), smallest subject ${smallTopic} (${byTopic.get(smallTopic).length})`);
}

async function toggleAndFilter(browser) {
  const p = await seeded(browser, state({}), { width: 1280, height: 900 });
  const N = SUB_IDS.length;
  await openNew(p, subPath(TOPIC, SUB));
  await p.waitForSelector('[data-testid="memo-0"]', { timeout: 15000 }).catch(() => {});
  R.check('read sub: every card has its memorized switch, off', (await count(p, '[data-testid^="memo-"][role="switch"]')) === N && (await checked(p, 'memo-0')) === 'false',
    String(await count(p, '[data-testid^="memo-"][role="switch"]')));
  R.check('read sub: the switch sits after the answer and the explanation fold', await p.evaluate(() => {
    const card = document.querySelector('[data-testid="q0"]'), m = document.querySelector('[data-testid="memo-0"]');
    const ans = card && [...card.querySelectorAll('[data-testid="expl-details"], [data-testid="expl"]')].pop();
    return !!(card && m && card.contains(m) && (!ans || (ans.compareDocumentPosition(m) & Node.DOCUMENT_POSITION_FOLLOWING)));
  }));
  R.check('read sub: memo-count says 0 / N memorized', (await text(p, 'memo-count')) === `0 / ${N} memorized`, await text(p, 'memo-count'));

  await clickId(p, 'memo-0');
  const c1 = await waitText(p, 'memo-count', new RegExp(`^1 / ${N} memorized`));
  R.check('mark: the count goes to 1 / N', c1 === `1 / ${N} memorized`, c1);
  R.check('mark: the switch is on and the card gets the green edge', (await checked(p, 'memo-0')) === 'true' && !!(await p.$('[data-testid="q0"] [data-testid="memo-edge-0"]')));
  const firstId = SUB_IDS[0];
  await wait(400);
  const saved = JSON.parse((await readState(p)) || '{}');
  R.check('mark: localStorage keeps memo with the question id', !!saved.memo && saved.memo[firstId] > 0, short(JSON.stringify(saved.memo || null), 100));

  await p.reload({ waitUntil: 'domcontentloaded' });
  const c2 = await waitText(p, 'memo-count', /memorized/);
  R.check('reload: the mark stays (1 / N)', c2 === `1 / ${N} memorized` && (await checked(p, 'memo-0')) === 'true', c2);

  await clickId(p, 'memo-left');
  await wait(300);
  const left = await count(p, '[data-testid^="q"][data-testid$="-opt0"]');
  R.check('filter: "Not memorized yet" shows only the N-1 left', left === N - 1 && (await checked(p, 'memo-0')) === 'false', `${left} of ${N}`);
  R.check('filter: the active filter is pressed', await p.$eval('[data-testid="memo-left"]', e => e.getAttribute('aria-pressed') === 'true').catch(() => false));
  await clickId(p, 'memo-0');
  await waitText(p, 'memo-count', new RegExp(`^2 / ${N}`));
  const still = await count(p, '[data-testid^="q"][data-testid$="-opt0"]');
  R.check('filter: marking one keeps it in place (no jump), now green', still === N - 1 && (await checked(p, 'memo-0')) === 'true' && !!(await p.$('[data-testid="memo-edge-0"]')),
    `${still} cards`);
  await clickId(p, 'memo-left');
  await wait(300);
  R.check('filter: pressing it again drops the newly memorized one', (await count(p, '[data-testid^="q"][data-testid$="-opt0"]')) === N - 2);
  await clickId(p, 'memo-all');
  await wait(300);
  R.check('filter: "All" shows every question again', (await count(p, '[data-testid^="q"][data-testid$="-opt0"]')) === N);

  await clickId(p, 'memo-0');
  const c3 = await waitText(p, 'memo-count', new RegExp(`^1 / ${N}`));
  R.check('unmark: the count goes back down, the switch is off', c3 === `1 / ${N} memorized` && (await checked(p, 'memo-0')) === 'false', c3);
  await wait(400);
  const s2 = JSON.parse((await readState(p)) || '{}');
  R.check('unmark: localStorage keeps it as unmarked (negative time)', !!s2.memo && s2.memo[firstId] < 0, String(s2.memo && s2.memo[firstId]));

  await openNew(p, `v3/mcq/read/${TOPIC}`);
  const part = await waitBadge(p, '[data-testid="sub-tile"]', l => l.some(x => x.title === SUB && /%/.test(x.b)));
  R.check('topic page: the partly memorized subtopic shows a % badge', part.some(x => x.title === SUB && /%/.test(x.b)), JSON.stringify(part.filter(x => x.title === SUB)));
  R.check('read flow: no page errors or failed requests', !issues(p).length, short(issues(p).join(' | '), 300));
  await p.close();

  const m = await seeded(browser, state({}), { width: 390, height: 800, mobile: true });
  await openNew(m, subPath(TOPIC, SUB));
  await m.waitForSelector('[data-testid="memo-0"]', { timeout: 15000 }).catch(() => {});
  const box = await m.$eval('[data-testid="memo-0"]', e => { const r = e.getBoundingClientRect(); return { l: r.left, r: r.right, h: r.height, w: innerWidth }; }).catch(() => null);
  R.check('phone (390): the switch fits the screen and is tall enough to tap', !!box && box.l >= 0 && box.r <= box.w && box.h >= 24, JSON.stringify(box));
  const f = await m.$eval('[data-testid="memo-filter"]', e => { const r = e.getBoundingClientRect(); return r.right <= innerWidth; }).catch(() => false);
  R.check('phone (390): the filter fits the screen', f);
  await m.close();
}

async function readTicks(browser) {
  let p = await seeded(browser, state({ memo: memoOf(SUB_IDS) }));
  await openNew(p, `v3/mcq/read/${TOPIC}`);
  const subs = await waitBadge(p, '[data-testid="sub-tile"]', l => l.some(x => x.title === SUB && x.b === 'done'));
  R.check('subtopic memorized: its tile shows the green ✓, the others do not', subs.filter(x => x.b === 'done').map(x => x.title).join() === SUB,
    JSON.stringify(subs.map(x => [x.title, x.b])));
  R.check('subtopic memorized: "All questions" (the subject) shows a % badge, not ✓', /%/.test(await badgeOf(p, 'tile-all')), await badgeOf(p, 'tile-all'));
  await openNew(p, subPath(TOPIC, SUB));
  R.check('subtopic memorized: its page says all memorized ✓', /all memorized ✓/.test(await waitText(p, 'memo-count', /memorized/)), await text(p, 'memo-count'));
  await openNew(p, 'v3/mcq/read');
  const subj = await waitBadge(p, '[data-testid="subject-tile"]', l => l.some(x => x.href.endsWith('/v3/mcq/read/' + TOPIC) && x.b));
  const mine = subj.find(x => x.href.endsWith('/v3/mcq/read/' + TOPIC));
  R.check('subtopic memorized: the subject tile on /v3/mcq/read shows a % badge', !!mine && /%/.test(mine.b), JSON.stringify(mine));
  await p.close();

  const all = byTopic.get(TOPIC);
  p = await seeded(browser, state({ memo: memoOf(all) }));
  await openNew(p, `v3/mcq/read/${TOPIC}`);
  const tAll = await waitBadge(p, '[data-testid="tile-all"]', l => l[0]?.b === 'done');
  const subs2 = await badges(p, '[data-testid="sub-tile"]');
  R.check('subject memorized: "All questions" and every subtopic tile show ✓', tAll[0]?.b === 'done' && subs2.length > 0 && subs2.every(x => x.b === 'done'),
    JSON.stringify(subs2.map(x => x.b)));
  await openNew(p, 'v3/mcq/read');
  const s2 = await waitBadge(p, '[data-testid="subject-tile"]', l => l.some(x => x.b === 'done'));
  R.check('subject memorized: only its subject tile shows ✓', s2.filter(x => x.b === 'done').map(x => x.href.split('/').pop()).join() === TOPIC,
    JSON.stringify(s2.filter(x => x.b).map(x => [x.href.split('/').pop(), x.b])));
  await openNew(p, 'v3/mcq');
  const h1 = await badgeOf(p, 'hub-read');
  R.check('subject memorized: the hub Reading mode tile shows a % badge (at least 1%), not ✓', /^[1-9]\d?%$/.test(h1), h1);
  await p.close();

  p = await seeded(browser, state({ memo: memoOf(ids.mcq.map(([id]) => id)) }));
  await openNew(p, 'v3/mcq');
  const h2 = await waitBadge(p, '[data-testid="hub-read"]', l => l[0]?.b === 'done');
  R.check('every MCQ memorized: the hub Reading mode tile shows the green ✓', h2[0]?.b === 'done', JSON.stringify(h2));
  await openNew(p, 'v3/mcq/read');
  const s3 = await waitBadge(p, '[data-testid="subject-tile"]', l => l.length > 0 && l.every(x => x.b === 'done'));
  R.check('every MCQ memorized: every subject tile shows ✓', s3.length > 10 && s3.every(x => x.b === 'done'), String(s3.filter(x => x.b !== 'done').length));
  R.check('read ticks: no page errors or failed requests', !issues(p).length, short(issues(p).join(' | '), 300));
  await p.close();
}

async function careTicks(browser) {
  const subjects = index.mcq.topics.filter(t => t.subs.some(s => s.e[0] + s.e[1] > 0)).map(t => t.topic);
  const small = subjects.map(t => [t, Object.values(pool[t] || {}).reduce((a, [x, y]) => a + x.length + y.length, 0)]).filter(([, n]) => n > 0).sort((a, b) => a[1] - b[1])[0][0];
  let p = await seeded(browser, state({ results: [careResult(small)] }));
  await openNew(p, 'v3/mcq/care');
  const one = await waitBadge(p, '[data-testid="subject-tile"]', l => l.some(x => x.b === 'done'));
  R.check(`care: a fully covered subject (${small}) shows ✓, no other does`, one.filter(x => x.b === 'done').map(x => x.href.split('/').pop()).join() === small,
    JSON.stringify(one.filter(x => x.b).map(x => [x.href.split('/').pop(), x.b])));
  const line = await waitText(p, 'care-progress', /subjects complete/);
  R.check('care: the page says 1 / Y subjects complete', line === `1 / ${subjects.length} subjects complete`, line);
  await openNew(p, 'v3/mcq');
  const h1 = await waitBadge(p, '[data-testid="hub-care"]', l => !!l[0]?.b);
  R.check('care: the hub Subject Care tile shows a % badge (at least 1%), not ✓', /^[1-9]\d?%$/.test(h1[0]?.b || ''), JSON.stringify(h1));
  await p.close();

  p = await seeded(browser, state({ results: subjects.map(careResult) }));
  await openNew(p, 'v3/mcq');
  const h2 = await waitBadge(p, '[data-testid="hub-care"]', l => l[0]?.b === 'done', 20000);
  R.check('care: every subject covered -> the hub Subject Care tile shows ✓', h2[0]?.b === 'done', JSON.stringify(h2));
  await openNew(p, 'v3/mcq/care');
  const line2 = await waitText(p, 'care-progress', /all of Subject Care done/);
  R.check('care: the page says Y / Y subjects complete, all done', line2 === `${subjects.length} / ${subjects.length} subjects complete: all of Subject Care done ✓`, line2);
  const every = await badges(p, '[data-testid="subject-tile"]');
  R.check('care: every subject tile with exam questions shows ✓', every.filter(x => subjects.some(t => x.href.endsWith('/care/' + t))).every(x => x.b === 'done'),
    JSON.stringify(every.filter(x => x.b !== 'done').map(x => x.href.split('/').pop())));
  R.check('care ticks: no page errors or failed requests', !issues(p).length, short(issues(p).join(' | '), 300));
  await p.close();
}

const browser = await launch();
let failed = 0;
try {
  dataChecks();
  await toggleAndFilter(browser);
  await readTicks(browser);
  await careTicks(browser);
  failed = R.done('v3 memo mcq');
} catch (e) {
  console.error('V3 MEMO MCQ CRASHED', e);
  failed = 1;
} finally {
  await shutdown(browser);
}
process.exit(failed ? 1 : 0);
