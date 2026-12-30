import {
  RUNNING_KEY, WRUNNING_KEY, clickId, launch, newPage, noNativeDialogs, readKey, reporter, short, shutdown, wait,
} from './harness.mjs';
import {
  DESKTOP, PHONE, contrast, dataJson, focusRing, h1Count, has, isDarkUi, issues, noHScroll, openV4, pathOf, tapTargets, textOf,
} from './v4-kit.mjs';

/* v4 Custom Exam (src/features/v4/custom, src/lib/customExam.ts): /v4/mcq/custom and /v4/written/custom. The hub rows
   (hub-custom) and the side-nav items lead there; Start is disabled with its reason until a subject is picked; picking
   subjects fills the summary line; presets and the - / + stepper change the count, capped at what the picks hold; the
   By size / Equal spread; Select all / Clear; the search; subtopic ticks (unticking every subtopic unticks the subject);
   the draft survives a reload (localStorage livemcq-custom-<kind>); Start lands on /v4/exam (or /v4/written/exam) with
   exactly N questions, all from the picked subjects; its Cancel (labelled, and in the desktop panel) asks, then goes back to the form. Every expectation comes from the built data/*.json.
   Phone 390 and desktop 1280: one H1, no sideways scroll, 44 px tap targets, focus ring, dark mode, no errors.
   Run: SITE_DIR=<build> PORT=8830 node tests/v4-custom.mjs */

const R = reporter();
const index = dataJson('index.json');
const PRESETS = { mcq: [10, 25, 50, 100], written: [3, 5, 8, 10] };
const MAX = { mcq: 200, written: 20 };
const DEFAULT_COUNT = { mcq: 25, written: 5 };
const DRAFT = { mcq: 'livemcq-custom-mcq', written: 'livemcq-custom-written' };
const PAGE = { mcq: 'mcq/custom', written: 'written/custom' };
const ROOT = { mcq: 'v4-cx-mcq', written: 'v4-cx-written' };
const HUB = { mcq: 'mcq', written: 'written' };
const NAV = { mcq: 'v4-nav-mcq-custom', written: 'v4-nav-w-custom' };
const sum = pair => pair[0] + pair[1];

/* the subjects as the picker should list them (default source 'both'; MCQ counts gradable questions only) */
const SUBJECTS = {
  mcq: index.mcq.topics.map(t => ({
    topic: t.topic, name: t.name, n: t.subs.reduce((a, s) => a + sum(s.g), 0),
    subs: t.subs.filter(s => sum(s.g) > 0).map(s => s.sub),
  })).filter(t => t.n > 0),
  written: index.written.topics.map(t => ({ topic: t.topic, name: t.name, n: t.n, subs: t.subs.filter(s => s.n > 0).map(s => s.sub) }))
    .filter(t => t.n > 0),
};

/* two small subjects to pick (so the cap is reachable), and one with two or more subtopics for the subtopic check */
function choose(kind) {
  const list = [...SUBJECTS[kind]].filter(t => t.n >= 3).sort((a, b) => a.n - b.n || a.topic.localeCompare(b.topic));
  const [a, b] = list;
  const multi = list.find(t => t.subs.length >= 2 && t !== a && t !== b);
  return { a, b, multi, total: a && b ? a.n + b.n : 0 };
}
const PICK = { mcq: choose('mcq'), written: choose('written') };

/* the ids of every question of a subject, to check where a started exam drew from */
const idsOf = (kind, topic) => new Set(dataJson(`${kind}/${topic}.json`).map(q => q.id));

const ok = (name, p) => R.check(name, !issues(p).length && noNativeDialogs(p), short([...issues(p), ...p.nativeDialogs].join(' | '), 300));
async function waitPath(p, test, timeout = 15000) {
  const end = Date.now() + timeout;
  while (Date.now() < end) { if (test(pathOf(p))) return true; await wait(150); }
  return false;
}
const attr = (p, id, a) => p.$eval(`[data-testid="${id}"]`, (e, a) => e.getAttribute(a), a).catch(() => null);
const checked = (p, id) => attr(p, id, 'aria-checked');
const disabled = (p, id) => p.$eval(`[data-testid="${id}"]`, e => e.hasAttribute('disabled') || e.getAttribute('aria-disabled') === 'true'
  || !!e.closest('[aria-disabled="true"]')).catch(() => null);
const startReady = p => p.waitForFunction(() => {
  const e = document.querySelector('[data-testid="cx-start"]');
  return e && !e.hasAttribute('disabled') && e.getAttribute('aria-disabled') !== 'true';
}, { timeout: 20000 }).catch(() => {});
const countValue = async p => Number(await p.$eval('[data-testid="cx-count"]', e => e.value).catch(() => NaN));
const subjectRows = p => p.$$eval('[data-testid^="cx-subj-"][role="checkbox"]', l => l.map(e => ({
  topic: e.getAttribute('data-testid').slice(8), on: e.getAttribute('aria-checked'),
})));
const subRows = (p, topic) => p.$$eval('[data-testid^="cx-sub-"][role="checkbox"]', (l, topic) => {
  const re = new RegExp('^cx-sub-' + topic.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '-\\d+$');
  return l.filter(e => re.test(e.getAttribute('data-testid'))).map(e => ({ id: e.getAttribute('data-testid'), on: e.getAttribute('aria-checked') }));
}, topic);
const pageText = p => p.evaluate(() => document.body.innerText);

async function selectAllIn(p, sel) {
  await p.focus(sel);
  const len = await p.$eval(sel, e => (e.value || '').length).catch(() => 0);
  await p.keyboard.press('End');
  for (let i = 0; i < len; i++) await p.keyboard.press('Backspace');
}
async function typeCount(p, n) {
  await selectAllIn(p, '[data-testid="cx-count"]');
  for (let i = 0; i < 5; i++) await p.keyboard.press('Backspace');
  await p.keyboard.type(String(n));
  await p.keyboard.press('Tab');
  await wait(250);
}

async function layout(p, tag) {
  R.check(`${tag}: one H1`, (await h1Count(p)) === 1, String(await h1Count(p)));
  R.check(`${tag}: no sideways scroll`, await noHScroll(p));
  const small = await tapTargets(p);
  R.check(`${tag}: tap targets are at least 44x44`, !small.length, small.slice(0, 6).join(', '));
}

async function open(p, kind) {
  await openV4(p, PAGE[kind]);
  await p.waitForSelector('[data-testid^="cx-subj-"]', { timeout: 20000 }).catch(() => {});
}

/* the hub row and the side-nav item */
async function entry(browser, kind, view, vn) {
  const p = await newPage(browser, view);
  await openV4(p, HUB[kind]);
  await p.waitForSelector('[data-testid="hub-custom"]', { timeout: 15000 }).catch(() => {});
  const href = decodeURIComponent(await p.$eval('[data-testid="hub-custom"]', e => e.getAttribute('href') || (e.closest('a') || e).getAttribute('href') || '')
    .catch(() => ''));
  R.check(`${vn} ${kind} hub: a Custom Exam row links to /v4/${PAGE[kind]}`, href.endsWith(`/v4/${PAGE[kind]}`), href);
  await clickId(p, 'hub-custom');
  R.check(`${vn} ${kind} hub: the row opens the Custom Exam page`, await waitPath(p, x => x === `/v4/${PAGE[kind]}`), pathOf(p));
  await p.waitForSelector(`[data-testid="${ROOT[kind]}"]`, { timeout: 15000 }).catch(() => {});
  R.check(`${vn} ${kind}: the page root ${ROOT[kind]}`, await has(p, ROOT[kind]));
  if (vn === 'desktop') {
    const cur = await attr(p, NAV[kind], 'aria-current');
    R.check(`desktop ${kind}: the side-nav item ${NAV[kind]} is current`, cur === 'page' || cur === 'location', String(cur));
  }
  ok(`${vn} ${kind} hub: no errors`, p);
  await p.close();
}

/* the form: subjects, count, spread, draft, then Start */
async function form(browser, kind, view, vn) {
  const { a, b, multi, total } = PICK[kind];
  const list = SUBJECTS[kind];
  const p = await newPage(browser, view);
  await open(p, kind);
  await layout(p, `${vn} ${kind} empty`);

  const rows = await subjectRows(p);
  R.check(`${vn} ${kind}: one checkbox row per subject with questions (index.json)`, rows.length === list.length
    && list.every(t => rows.some(r => r.topic === t.topic)), `${rows.length} vs ${list.length}`);
  R.check(`${vn} ${kind}: nothing ticked at first`, rows.every(r => r.on === 'false'));
  R.check(`${vn} ${kind}: Start is disabled before a pick`, (await disabled(p, 'cx-start')) === true, String(await disabled(p, 'cx-start')));
  R.check(`${vn} ${kind}: the reason "Choose at least one subject" is shown`, (await pageText(p)).includes('Choose at least one subject'));
  R.check(`${vn} ${kind}: the count starts at ${DEFAULT_COUNT[kind]}`, (await countValue(p)) === DEFAULT_COUNT[kind], String(await countValue(p)));
  R.check(`${vn} ${kind}: the "prefer" switch only on MCQ`, (await has(p, 'cx-prefer')) === (kind === 'mcq'));
  if (kind === 'mcq') {
    R.check(`${vn} mcq: "prefer" is a switch, on by default`, (await attr(p, 'cx-prefer', 'role')) === 'switch'
      && (await checked(p, 'cx-prefer')) === 'true', String(await checked(p, 'cx-prefer')));
  }

  /* search */
  const needle = a.name.slice(0, Math.min(5, a.name.length)).toLowerCase();
  const want = list.filter(t => t.name.toLowerCase().includes(needle)).length;
  await p.type('[data-testid="cx-search"]', needle);
  await wait(400);
  const found = await subjectRows(p);
  R.check(`${vn} ${kind}: search "${needle}" keeps only matching subjects`, found.length >= 1 && found.length <= want && found.some(r => r.topic === a.topic),
    `${found.length} shown, ${want} names match`);
  await selectAllIn(p, '[data-testid="cx-search"]');
  await wait(400);
  R.check(`${vn} ${kind}: clearing the search brings every subject back`, (await subjectRows(p)).length === list.length);

  /* pick two */
  await clickId(p, `cx-subj-${a.topic}`);
  await clickId(p, `cx-subj-${b.topic}`);
  await wait(500);
  R.check(`${vn} ${kind}: ticked rows read aria-checked true`, (await checked(p, `cx-subj-${a.topic}`)) === 'true' && (await checked(p, `cx-subj-${b.topic}`)) === 'true');
  await startReady(p);
  const expectN = Math.min(DEFAULT_COUNT[kind], total);
  const sm = (await textOf(p, 'cx-summary')) || '';
  R.check(`${vn} ${kind}: the summary shows ${expectN} questions from 2 subjects`, sm.includes(`${expectN} question`) && sm.includes('2 subjects'), sm);
  R.check(`${vn} ${kind}: Start is enabled after a pick`, (await disabled(p, 'cx-start')) === false);
  R.check(`${vn} ${kind}: the picker shows "${total} questions available"`, (await pageText(p)).includes(`${total} question`), String(total));

  /* presets, stepper, cap */
  const fit = PRESETS[kind].filter(n => n <= total);
  const over = PRESETS[kind].filter(n => n > total);
  if (fit.length) {
    await clickId(p, `cx-preset-${fit[0]}`);
    await wait(250);
    R.check(`${vn} ${kind}: preset ${fit[0]} sets the count`, (await countValue(p)) === fit[0], String(await countValue(p)));
    R.check(`${vn} ${kind}: the summary follows the preset`, ((await textOf(p, 'cx-summary')) || '').includes(`${fit[0]} question`));
  }
  if (over.length) R.check(`${vn} ${kind}: preset ${over[0]} is above the ${total} available and disabled`, (await disabled(p, `cx-preset-${over[0]}`)) === true);
  const v0 = await countValue(p);
  await clickId(p, 'cx-plus');
  await wait(200);
  const v1 = await countValue(p);
  await clickId(p, 'cx-minus');
  await wait(200);
  const v2 = await countValue(p);
  R.check(`${vn} ${kind}: + adds one, - takes one`, v1 === Math.min(v0 + 1, total) && v2 === v1 - 1, `${v0} -> ${v1} -> ${v2}`);
  const cap = Math.min(total, MAX[kind]);
  await typeCount(p, total + 50);
  const capped = await countValue(p);
  R.check(`${vn} ${kind}: a typed count is capped at the ${cap} available`, capped === cap, String(capped));
  await clickId(p, 'cx-plus');
  await wait(200);
  R.check(`${vn} ${kind}: + stays at the cap`, (await countValue(p)) === cap, String(await countValue(p)));
  if (total < MAX[kind]) R.check(`${vn} ${kind}: the cap note "Only ${total} available"`, (await pageText(p)).includes(`Only ${total} available`));
  await typeCount(p, 0);
  R.check(`${vn} ${kind}: a count below 1 becomes 1`, (await countValue(p)) === 1, String(await countValue(p)));

  /* spread */
  R.check(`${vn} ${kind}: spread "By size" is on by default`, (await checked(p, 'cx-split-mixed')) === 'true');
  await clickId(p, 'cx-split-equal');
  await wait(200);
  R.check(`${vn} ${kind}: Equal switches the spread`, (await checked(p, 'cx-split-equal')) === 'true' && (await checked(p, 'cx-split-mixed')) === 'false');

  /* subtopics of a third subject: untick every subtopic -> the subject unticks */
  if (multi) {
    await clickId(p, `cx-subj-${multi.topic}`);
    await wait(250);
    await clickId(p, `cx-expand-${multi.topic}`);
    await p.waitForSelector(`[data-testid="cx-sub-${multi.topic}-0"]`, { visible: true, timeout: 8000 }).catch(() => {});
    let subs = await subRows(p, multi.topic);
    R.check(`${vn} ${kind}: the chevron shows ${multi.subs.length} subtopic checkboxes of ${multi.topic}`, subs.length === multi.subs.length
      && (await attr(p, `cx-expand-${multi.topic}`, 'aria-expanded')) !== 'false', `${subs.length} vs ${multi.subs.length}`);
    if (subs.length) {
      await clickId(p, subs[0].id);
      await wait(250);
      R.check(`${vn} ${kind}: one subtopic off -> the subject is "mixed"`, (await checked(p, `cx-subj-${multi.topic}`)) === 'mixed',
        String(await checked(p, `cx-subj-${multi.topic}`)));
      subs = await subRows(p, multi.topic);
      for (const s of subs.filter(s => s.on === 'true')) { await clickId(p, s.id); await wait(150); }
      await wait(250);
    }
    R.check(`${vn} ${kind}: every subtopic off -> the subject is unticked`, (await checked(p, `cx-subj-${multi.topic}`)) === 'false',
      String(await checked(p, `cx-subj-${multi.topic}`)));
  }

  /* the draft survives a reload */
  await wait(400);
  const draft = JSON.parse((await readKey(p, DRAFT[kind])) || 'null');
  const picked = ((draft && draft.picks) || []).map(x => x.topic).sort();
  R.check(`${vn} ${kind}: the draft is kept in ${DRAFT[kind]}`, picked.join() === [a.topic, b.topic].sort().join() && !!draft && draft.split === 'equal',
    short(JSON.stringify(draft), 160));
  await p.reload({ waitUntil: 'domcontentloaded' });
  await p.waitForSelector('[data-testid^="cx-subj-"]', { timeout: 20000 }).catch(() => {});
  await wait(500);
  R.check(`${vn} ${kind}: after a reload the picks and the spread are back`, (await checked(p, `cx-subj-${a.topic}`)) === 'true'
    && (await checked(p, `cx-subj-${b.topic}`)) === 'true' && (await checked(p, 'cx-split-equal')) === 'true');

  /* Select all / Clear */
  await clickId(p, 'cx-all');
  await wait(400);
  let all = await subjectRows(p);
  R.check(`${vn} ${kind}: Select all ticks every subject`, all.length === list.length && all.every(r => r.on === 'true'),
    all.filter(r => r.on !== 'true').map(r => r.topic).join());
  await startReady(p);
  const smAll = (await textOf(p, 'cx-summary')) || '';
  R.check(`${vn} ${kind}: the summary counts all ${list.length} subjects`, smAll.includes(`${list.length} subject`), smAll);
  await clickId(p, 'cx-clear');
  await wait(400);
  all = await subjectRows(p);
  R.check(`${vn} ${kind}: Clear unticks every subject and disables Start`, all.every(r => r.on === 'false') && (await disabled(p, 'cx-start')) === true);

  /* Start */
  await clickId(p, `cx-subj-${a.topic}`);
  await clickId(p, `cx-subj-${b.topic}`);
  const n = Math.min(kind === 'mcq' ? 10 : 3, total);
  await typeCount(p, n);
  await startReady(p);
  R.check(`${vn} ${kind}: the summary shows the chosen ${n}`, ((await textOf(p, 'cx-summary')) || '').includes(`${n} question`), String(await textOf(p, 'cx-summary')));
  await layout(p, `${vn} ${kind} picked`);
  if (vn === 'phone') {
    const sticky = await p.$eval('[data-testid="cx-start"]', e => { const s = e.closest('[data-testid="v4-sticky"]'); return s ? getComputedStyle(s).position : ''; })
      .catch(() => '');
    R.check(`phone ${kind}: Start sits in the sticky bar`, sticky === 'sticky', sticky);
  }
  if (vn === 'desktop') {
    const misses = await focusRing(p, 8);
    R.check(`desktop ${kind}: focus ring on every tabbed element`, !misses.length, misses.join(', '));
  }
  await clickId(p, 'cx-start');
  const target = kind === 'mcq' ? '/v4/exam' : '/v4/written/exam';
  const went = await waitPath(p, x => x === target, 20000);
  await wait(400);
  const run = JSON.parse((await readKey(p, kind === 'mcq' ? RUNNING_KEY : WRUNNING_KEY)) || 'null');
  const pool = new Set([...idsOf(kind, a.topic), ...idsOf(kind, b.topic)]);
  R.check(`${vn} ${kind}: Start opens ${target}`, went, pathOf(p));
  R.check(`${vn} ${kind}: the running exam has exactly ${n} different questions`, !!run && run.ids.length === n && new Set(run.ids).size === n,
    short(JSON.stringify(run && run.ids), 120));
  R.check(`${vn} ${kind}: every question comes from the picked subjects`, !!run && run.ids.every(id => pool.has(id)),
    short(JSON.stringify(run && run.ids.filter(id => !pool.has(id))), 120));
  R.check(`${vn} ${kind}: the exam id is ${kind === 'mcq' ? 'custom' : 'w-custom'} and the title starts "Custom exam"`,
    !!run && run.id === (kind === 'mcq' ? 'custom' : 'w-custom') && /^Custom exam/.test(run.title || ''), short(`${run && run.id} ${run && run.title}`, 100));
  if (kind === 'mcq') {
    await p.waitForSelector(`[data-testid="q${n - 1}-opt0"]`, { timeout: 15000 }).catch(() => {});
    R.check(`${vn} mcq: the exam page shows ${n} questions`, (await has(p, `q${n - 1}-opt0`)) && !(await has(p, `q${n}-opt0`)));
  }

  /* Cancel: a visible "Cancel" in the top bar (and "Cancel exam" in the desktop panel) asks first, then goes back to the form */
  const label = ((await textOf(p, 'cancel')) || '').trim();
  R.check(`${vn} ${kind}: the top bar's cancel button shows the word "Cancel"`, label === 'Cancel', label);
  R.check(`${vn} ${kind}: "Cancel exam" sits in the side panel only on desktop`, (await has(p, 'cancel-panel')) === (vn === 'desktop'));
  await clickId(p, vn === 'desktop' ? 'cancel-panel' : 'cancel');
  await p.waitForSelector('[data-testid="dlg"]', { timeout: 8000 }).catch(() => {});
  R.check(`${vn} ${kind}: cancel asks before leaving`, await has(p, 'dlg'));
  await clickId(p, 'dlg-ok');
  const back = await waitPath(p, x => x === `/v4/${PAGE[kind]}`, 15000);
  await wait(300);
  R.check(`${vn} ${kind}: cancel goes back to the Custom Exam form and drops the running exam`,
    back && !(await readKey(p, kind === 'mcq' ? RUNNING_KEY : WRUNNING_KEY)), pathOf(p));
  ok(`${vn} ${kind}: no errors, failed requests or native dialogs`, p);
  await p.close();
}

async function dark(browser, kind) {
  const { a, b } = PICK[kind];
  const p = await newPage(browser, { seed: ['dark'], ...PHONE });
  await open(p, kind);
  await clickId(p, `cx-subj-${a.topic}`);
  await clickId(p, `cx-subj-${b.topic}`);
  await wait(600);
  R.check(`dark ${kind}: dark theme, one H1, no sideways scroll`, (await isDarkUi(p)) && (await h1Count(p)) === 1 && (await noHScroll(p)));
  const bad = await contrast(p, ['[data-testid="cx-summary"]', '[data-testid^="cx-subj-"] [dir="auto"]']);
  R.check(`dark ${kind}: text contrast passes AA`, !bad.length, bad.slice(0, 4).join(' ; '));
  ok(`dark ${kind}: no errors`, p);
  await p.close();
}

const browser = await launch();
try {
  R.check('fixture: two MCQ and two written subjects with 3+ questions each', !!(PICK.mcq.b && PICK.written.b),
    `${PICK.mcq.a?.topic}+${PICK.mcq.b?.topic} / ${PICK.written.a?.topic}+${PICK.written.b?.topic}`);
  for (const [view, vn] of [[DESKTOP, 'desktop'], [PHONE, 'phone']]) {
    for (const kind of ['mcq', 'written']) {
      for (const t of [entry, form]) {
        try { await t(browser, kind, view, vn); } catch (e) { R.check(`${vn} ${kind} ${t.name}: ran to the end`, false, short((e && e.stack) || e, 400)); }
      }
    }
  }
  for (const kind of ['mcq', 'written']) {
    try { await dark(browser, kind); } catch (e) { R.check(`dark ${kind}: ran to the end`, false, short((e && e.stack) || e, 400)); }
  }
} finally {
  await shutdown(browser);
}
process.exit(R.done('v4-custom') ? 1 : 0);
