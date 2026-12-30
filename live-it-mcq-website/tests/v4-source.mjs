import {
  LS_KEY, RUNNING_KEY, WRUNNING_KEY, clickId, launch, newPage, noNativeDialogs, readKey, reporter, short, shutdown, wait,
} from './harness.mjs';
import { DESKTOP, dataJson, has, issues, openV4, pathOf, textOf } from './v4-kit.mjs';

/* The question-source setting applies to the whole site. For 'previous', 'practice' and 'both' (MCQ and Written set
   through Profile > Settings), every area lists, counts and draws only questions of that source: MCQ and Written
   Subject Care and Reading mode (subject list with counts, one subject's subtopics, one subtopic's question ids on every
   page), an exam started from a subtopic, Custom Exam (subjects, counts, Start), Job Solutions, Search "TCP", the
   Weakness Analyzer over a seeded history, and the Home section ticks. Every expectation is worked out here from the built
   data (index.json, ids.json, mcq/*.json, written/*.json, pool.json, jobs.json, search.json); where the app defines an
   order (MCQ ranking: most questions first, ties in bank order) it is reproduced. Question ids on a page are read from the
   React key of each card (the question id).
   Run: SITE_DIR=<build> PORT=8880 node tests/v4-source.mjs */

const R = reporter();
const SOURCES = ['previous', 'practice', 'both'];
const index = dataJson('index.json');
const ids = dataJson('ids.json');
const pool = dataJson('pool.json');
const jobs = dataJson('jobs.json');
const search = dataJson('search.json');
const MCQ = Object.fromEntries(index.mcq.topics.map(t => [t.topic, dataJson(`mcq/${encodeURIComponent(t.topic)}.json`)]));
const W = Object.fromEntries(index.written.topics.map(t => [t.topic, dataJson(`written/${encodeURIComponent(t.topic)}.json`)]));
const GENERAL = new Set(index.mcq.topics.filter(t => t.general).map(t => t.topic));

const SRC_NAMES = ['previous', 'practice'];
const VIS = { previous: [0], practice: [1], both: [0, 1] };
const shown = (source, src) => src === 'both' || source === src;
const wSourceOf = q => (q.source === 'practice' ? 'practice' : 'previous');
const mcqSrc = new Map(ids.mcq.map(([id, , s]) => [id, SRC_NAMES[s]]));
const wSrc = new Map(Object.values(W).flat().map(q => [q.id, wSourceOf(q)]));
const gradable = q => q.answer !== null && q.answer !== undefined && q.options.length > 1;
const sorted = a => [...a].sort();
const sameSet = (a, b) => a.length === b.length && sorted(a).join() === sorted(b).join();
const sameList = (a, b) => a.length === b.length && a.every((x, i) => x === b[i]);
const plural = n => `${n} question${n === 1 ? '' : 's'}`;
const diff = (got, want) => {
  const g = new Set(got), w = new Set(want);
  const extra = got.filter(x => !w.has(x)), miss = want.filter(x => !g.has(x));
  return `got ${got.length}, want ${want.length}` + (extra.length ? `; extra ${extra.slice(0, 4).join(',')}` : '') + (miss.length ? `; missing ${miss.slice(0, 4).join(',')}` : '');
};

/* ---------- expectations from the data ---------- */

const tot = (pair, src) => VIS[src].reduce((a, k) => a + pair[k], 0);
const firstAt = (pair, src) => Math.min(...VIS[src].map(k => (pair[k] < 0 ? Infinity : pair[k])));
/* select.ts ranked(): most first, ties by the first visible question in bank order */
const ranked = rows => rows.filter(r => r.n > 0).sort((a, b) => b.n - a.n || a.at - b.at).map(({ key, n }) => ({ key, n }));
/* mcqTopicCounts, shown IT subjects first, then General */
const mcqSubjects = src => {
  const r = ranked(index.mcq.topics.map(t => ({
    key: t.topic, n: t.subs.reduce((a, s) => a + tot(s.n, src), 0), at: Math.min(...t.subs.map(s => firstAt(s.at, src))),
  })));
  return [...r.filter(x => !GENERAL.has(x.key)), ...r.filter(x => GENERAL.has(x.key))];
};
const mcqSubs = (topic, src) => ranked(index.mcq.topics.find(t => t.topic === topic).subs.map(s => ({ key: s.sub, n: tot(s.n, src), at: firstAt(s.at, src) })));
const mcqSubIds = (topic, sub, src) => MCQ[topic].filter(q => shown(q.source, src) && (!sub || q.sub === sub)).map(q => q.id);
const wList = (topic, src) => W[topic].filter(q => shown(wSourceOf(q), src));
const wSubjects = src => new Map(index.written.topics.map(t => [t.topic, wList(t.topic, src).length]).filter(([, n]) => n > 0));
const wSubs = (topic, src) => {
  const m = new Map();
  wList(topic, src).forEach(q => m.set(q.sub, (m.get(q.sub) || 0) + 1));
  return m;
};
const wSubIds = (topic, sub, src) => wList(topic, src).filter(q => q.sub === sub).map(q => q.id);

/* the samples: a subject with several subtopics and a subtopic holding both sources over more than one page */
const [M_TOPIC, M_SUB] = (() => {
  for (const t of index.mcq.topics) {
    if (t.subs.filter(s => s.n[0] + s.n[1] > 0).length < 2) continue;
    const s = t.subs.find(s => s.g[0] >= 1 && s.g[1] >= 1 && s.n[0] + s.n[1] > 20 && s.n[0] + s.n[1] <= 80 && !/[/%#?]/.test(s.sub));
    if (s) return [t.topic, s.sub];
  }
  throw new Error('no MCQ subject with a mixed-source subtopic');
})();
/* written: the subject with practice questions, its practice subtopic and its biggest previous-year-only subtopic */
const W_TOPIC = index.written.topics.map(t => t.topic).find(t => W[t].some(q => wSourceOf(q) === 'practice'));
if (!W_TOPIC) throw new Error('no written subject with practice questions');
const W_PSUB = W[W_TOPIC].find(q => wSourceOf(q) === 'practice').sub;
const W_VSUB = (() => {
  const m = new Map();
  W[W_TOPIC].forEach(q => m.set(q.sub, [...(m.get(q.sub) || []), q]));
  return [...m].filter(([s, l]) => s !== W_PSUB && l.every(q => wSourceOf(q) === 'previous') && !/[/%#?]/.test(s)).sort((a, b) => b[1].length - a[1].length)[0][0];
})();

const mcqExamPool = src => new Set(Object.values(MCQ).flat().filter(q => gradable(q) && !q.conflict && shown(q.source, src)).map(q => q.id));
const mcqCustomSubjects = src => {
  const out = [];
  for (const { key } of mcqSubjects(src)) {
    const t = index.mcq.topics.find(x => x.topic === key);
    const n = t.subs.reduce((a, s) => a + tot(s.e, src), 0);
    if (n > 0) out.push({ key, n });
  }
  return out;
};

const jobMcq = (j, src) => j.ids.filter(id => mcqSrc.has(id) && shown(mcqSrc.get(id), src));
const jobW = (j, src) => (j.w || []).filter(id => wSrc.has(id) && shown(wSrc.get(id), src));
const BIG_MCQ_JOB = [...jobs].sort((a, b) => jobMcq(b, 'both').length - jobMcq(a, 'both').length)[0];
const BIG_W_JOB = [...jobs].sort((a, b) => jobW(b, 'both').length - jobW(a, 'both').length)[0];

const WORD = 'tcp';
const searchMcq = src => search.mcq.filter(([, , s, t]) => shown(s, src) && t.toLowerCase().includes(WORD)).map(r => r[0]);
const searchW = src => search.written.filter(([id, , q]) => shown(wSrc.get(id), src) && q.toLowerCase().includes(WORD)).map(r => r[0]);

/* lib/weakness.ts, reproduced: rows ranked by (wrong + 1) / (answered + 3), fewer than 5 answered go to "few" */
const subKey = (t, s) => t + '\u0000' + s;
function weakness(attempts) {
  const groups = new Map();
  [...attempts].sort((a, b) => (a.at < b.at ? -1 : a.at > b.at ? 1 : 0)).forEach(a => {
    const k = subKey(a.topic, a.sub);
    let g = groups.get(k);
    if (!g) groups.set(k, (g = { topic: a.topic, sub: a.sub, answered: 0, wrong: 0, last: new Map(), bad: new Set() }));
    g.answered++;
    g.wrong += a.wrong;
    g.last.set(a.id, a.wrong);
    if (a.wrong > 0) g.bad.add(a.id);
  });
  const rows = [], few = [];
  for (const g of groups.values()) {
    if (g.wrong <= 0) continue;
    const l = [...g.last];
    const row = {
      topic: g.topic, sub: g.sub, answered: g.answered, wrong: g.wrong, pct: Math.round((100 * g.wrong) / g.answered),
      score: (g.wrong + 1) / (g.answered + 3), stillWrong: l.filter(([, w]) => w > 0).map(([id]) => id),
      fixed: l.filter(([id, w]) => w === 0 && g.bad.has(id)).map(([id]) => id),
    };
    (g.answered < 5 ? few : rows).push(row);
  }
  const by = (a, b) => b.score - a.score || b.stillWrong.length - a.stillWrong.length || a.sub.localeCompare(b.sub) || a.topic.localeCompare(b.topic);
  return { rows: rows.sort(by), few: few.sort(by) };
}
const fmtWrong = n => (Number.isInteger(n) ? String(n) : n.toFixed(1));
const weakLine = r => `${fmtWrong(r.wrong)} wrong of ${r.answered} answered (${r.pct}%) · still wrong ${r.stillWrong.length} · fixed ${r.fixed.length}`;

/* ---------- the seeded history for the Weakness Analyzer and the Home ticks ---------- */

const poolEntries = Object.entries(pool).flatMap(([t, subs]) => Object.entries(subs).map(([s, pair]) => ({ t, s, pair })));
const mixedPool = pool[M_TOPIC][M_SUB];
const prevOnly = poolEntries.find(e => e.t !== M_TOPIC && e.pair[1].length === 0 && e.pair[0].length >= 5);
const pracOnly = poolEntries.find(e => e.t !== M_TOPIC && e.pair[0].length === 0 && e.pair[1].length >= 3);
const WEAK_MCQ = [
  { topic: M_TOPIC, sub: M_SUB, at: '2026-12-20T10:00:00.000Z', marks: [...mixedPool[0].slice(0, 6).map((id, i) => [id, i < 3]), ...mixedPool[1].slice(0, 6).map((id, i) => [id, i < 4])] },
  ...(prevOnly ? [{ topic: prevOnly.t, sub: prevOnly.s, at: '2026-12-21T10:00:00.000Z', marks: prevOnly.pair[0].slice(0, 5).map((id, i) => [id, i < 2]) }] : []),
  ...(pracOnly ? [{ topic: pracOnly.t, sub: pracOnly.s, at: '2026-12-22T10:00:00.000Z', marks: pracOnly.pair[1].slice(0, 3).map((id, i) => [id, i < 1]) }] : []),
];
const result = (r, i) => ({
  exam_id: 'custom', exam_title: `Source test ${i}`, submitted_at: r.at, time_used_sec: 60, time_limit_sec: 600, auto_submitted: false,
  marks: { correct: 1, wrong: -0.25 }, score: 0, max_score: r.marks.length, correct: r.marks.filter(m => !m[1]).length,
  wrong: r.marks.filter(m => m[1]).length, skipped: 0, scope: { topic: r.topic, sub: r.sub }, file: `source-test-${i}.json`,
  answers: r.marks.map(([id, bad], n) => ({ id, n: n + 1, topic: r.topic, chosen: 0, correct_idx: bad ? 1 : 0, status: bad ? 'wrong' : 'correct' })),
});
const wScopeId = (t, s) => `ws:${encodeURIComponent(t)}:${s ? encodeURIComponent(s) : ''}`;
const WGRADES = [
  ...wSubIds(W_TOPIC, W_PSUB, 'both').slice(0, 5).map((id, i) => ({ id, grade: i < 3 ? 'no' : 'ok', sub: W_PSUB, at: `2026-12-23T10:00:0${i}.000Z` })),
  ...wSubIds(W_TOPIC, W_VSUB, 'both').slice(0, 6).map((id, i) => ({ id, grade: ['no', 'no', 'part', 'ok', 'ok', 'ok'][i], sub: W_VSUB, at: `2026-12-24T10:00:0${i}.000Z` })),
].map(g => ({ id: g.id, grade: g.grade, at: g.at, exam: wScopeId(W_TOPIC, g.sub) }));

const mcqAttempts = src => WEAK_MCQ.flatMap(r => r.marks.filter(([id]) => shown(mcqSrc.get(id), src))
  .map(([id, bad]) => {
    const at = poolEntries.find(e => e.pair[0].includes(id) || e.pair[1].includes(id));
    return { id, topic: at.t, sub: at.s, wrong: bad ? 1 : 0, at: r.at };
  }));
const W_WEIGHT = { ok: 0, part: 0.5, no: 1 };
const wById = new Map(Object.values(W).flat().map(q => [q.id, q]));
const wAttempts = src => WGRADES.filter(g => shown(wSrc.get(g.id), src))
  .map(g => ({ id: g.id, topic: wById.get(g.id).topic, sub: wById.get(g.id).sub, wrong: W_WEIGHT[g.grade], at: g.at }));

const practiceMcq = ids.mcq.filter(([, , s]) => s === 1).map(([id]) => id);
const practiceW = [...wSrc].filter(([, s]) => s === 'practice').map(([id]) => id);
const memoOf = list => Object.fromEntries(list.map((id, i) => [id, 1_800_000_000 + i]));
const state = extra => JSON.stringify({
  results: [], practice: [], written: [], writtenResults: [], drafts: {}, bookmarks: [], settings: {}, course: {}, ...extra,
});

/* ---------- page helpers ---------- */

async function seeded(browser, value) {
  const p = await newPage(browser, DESKTOP);
  await p.evaluateOnNewDocument((k, v) => {
    try {
      if (sessionStorage.getItem('__src_seeded')) return;
      sessionStorage.setItem('__src_seeded', '1');
      localStorage.setItem(k, v);
    } catch { /* storage blocked */ }
  }, LS_KEY, value);
  return p;
}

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
/* the value once it has stayed the same for `stable` ms (and passes test) */
const settled = async (fn, test = v => v !== undefined && v !== null, { timeout = 20000, stable = 700 } = {}) => {
  const end = Date.now() + timeout;
  let last, key, since = Date.now();
  while (Date.now() < end) {
    const v = await fn().catch(() => undefined);
    const k = JSON.stringify(v);
    if (k !== key) { key = k; last = v; since = Date.now(); }
    else if (test(v) && Date.now() - since >= stable) return v;
    await wait(200);
  }
  return last;
};
const ok = (name, p) => R.check(name, !issues(p).length && noNativeDialogs(p), short([...issues(p), ...p.nativeDialogs].join(' | '), 300));
const reEsc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/* rows of a list page: links whose href matches re (group 1 = the subject key) and whose text has a count. title is the
   row's first line: a subtopic is read by its title, as a link whose name holds "(...)" gets a wrong href from the router
   (clicking it still works) */
const linkRows = (p, re) => p.evaluate(src => {
  const rx = new RegExp(src);
  const seen = new Set(), out = [];
  for (const a of document.querySelectorAll('a[href]')) {
    const h = a.getAttribute('href');
    const m = h.match(rx);
    const lines = a.innerText.split('\n').map(x => x.trim()).filter(Boolean);
    const line = lines.slice(1).find(x => /^\d+ questions?\b/.test(x));
    if (!m || !line || seen.has(a)) continue;
    seen.add(a);
    let key = m[1];
    try { key = key === undefined ? undefined : decodeURIComponent(key); } catch { /* keep it */ }
    out.push({ key, title: lines[0], n: Number(line.match(/^(\d+)/)[1]) });
  }
  return out;
}, re.source);

/* the question id of every card whose test id matches re (the React key of the card's question) */
const cardIds = (p, re) => p.evaluate(src => {
  const rx = new RegExp(src), out = [];
  for (const el of document.querySelectorAll('[data-testid]')) {
    if (!rx.test(el.getAttribute('data-testid'))) continue;
    const k = Object.keys(el).find(x => x.startsWith('__reactFiber$'));
    let f = k ? el[k] : null, id = null;
    while (f) {
      if (typeof f.key === 'string' && /^[0-9a-f]{12}$/.test(f.key)) { id = f.key; break; }
      f = f.return;
    }
    out.push(id);
  }
  return out;
}, re.source);

const pageNo = async p => {
  const t = await textOf(p, 'pageno');
  const m = t && t.match(/Page (\d+) of (\d+)/);
  return m ? [Number(m[1]), Number(m[2])] : null;
};
const EMPTY_IDS = ['none', 'memo-none', 'wr-empty', 'wc-empty', 'job-empty', 'search-none', 'read-empty'];
const loaded = async p => (await cardIds(p, /^(q\d+|wq\d+|wr-q\d+|wq)$/)).length > 0
  || (await p.evaluate(l => l.some(id => document.querySelector(`[data-testid="${id}"]`)), EMPTY_IDS));
/* every page of a card list: the ids in order */
async function pagedIds(p, re) {
  await waitFor(() => loaded(p), Boolean, 20000);
  await settled(() => cardIds(p, re));
  const out = [];
  for (let guard = 0; guard < 80; guard++) {
    const now = await cardIds(p, re);
    out.push(...now);
    const pg = await pageNo(p);
    if (!pg || pg[0] >= pg[1]) break;
    await clickId(p, 'next');
    await waitFor(() => pageNo(p), x => !!x && x[0] === pg[0] + 1);
    await settled(() => cardIds(p, re), l => !!l && l.length > 0 && l[0] !== now[0]);
  }
  return out;
}

async function clearRunning(p) {
  await p.evaluate((a, b) => { localStorage.removeItem(a); localStorage.removeItem(b); }, RUNNING_KEY, WRUNNING_KEY);
}
async function waitPath(p, test, timeout = 20000) {
  const end = Date.now() + timeout;
  while (Date.now() < end) { if (test(pathOf(p))) return true; await wait(150); }
  return false;
}
const running = async (p, key) => JSON.parse(await waitFor(() => readKey(p, key), Boolean, 15000) || 'null');

/* ---------- the areas ---------- */

/* Profile > Settings: the MCQ and the Written source */
async function setSource(p, src) {
  await openV4(p, 'profile');
  await clickId(p, 'me-settings');
  await p.waitForSelector('[data-testid="drawer"]', { visible: true, timeout: 10000 }).catch(() => {});
  await clickId(p, `set-src-${src}`);
  await clickId(p, `set-wsrc-${src}`);
  await clickId(p, 'set-save');
  const s = await waitFor(async () => (JSON.parse((await readKey(p, LS_KEY)) || '{}').settings || {}),
    x => x && x.questionSource === src && x.wQuestionSource === src, 8000);
  R.check(`${src} settings: Profile > Settings saves MCQ and Written source "${src}"`, !!s && s.questionSource === src && s.wQuestionSource === src,
    JSON.stringify(s));
}

async function mcqLists(p, src, mode) {
  const tag = `${src} mcq ${mode}`;
  await openV4(p, `mcq/${mode}`);
  const rows = await settled(() => linkRows(p, new RegExp(`/v4/mcq/${mode}/([^/?#]+)$`)), l => !!l && l.length > 0);
  const want = mcqSubjects(src);
  R.check(`${tag}: subject list in order with counts (${want.length} subjects)`, JSON.stringify((rows || []).map(({ key, n }) => ({ key, n }))) === JSON.stringify(want),
    short(`${JSON.stringify((rows || []).slice(0, 4))} vs ${JSON.stringify(want.slice(0, 4))} (${(rows || []).length}/${want.length})`, 300));

  await openV4(p, `mcq/${mode}/${encodeURIComponent(M_TOPIC)}`);
  const subs = await settled(() => linkRows(p, new RegExp(`/v4/mcq/${mode}/${reEsc(encodeURIComponent(M_TOPIC))}(/|$)`)), l => !!l && l.length > 0);
  const wantSubs = mcqSubs(M_TOPIC, src);
  const allRow = (subs || []).find(r => r.title === 'All questions');
  const subRows = (subs || []).filter(r => r !== allRow).map(r => ({ key: r.title, n: r.n }));
  R.check(`${tag} ${M_TOPIC}: subtopics in order with counts (${wantSubs.length})`, JSON.stringify(subRows) === JSON.stringify(wantSubs),
    short(`${JSON.stringify(subRows.slice(0, 4))} vs ${JSON.stringify(wantSubs.slice(0, 4))}`, 300));
  const allN = mcqSubIds(M_TOPIC, '', src).length;
  R.check(`${tag} ${M_TOPIC}: All questions counts ${allN}`, !!allRow && allRow.n === allN, JSON.stringify(allRow));

  await openV4(p, `mcq/${mode}/${encodeURIComponent(M_TOPIC)}/${encodeURIComponent(M_SUB)}`);
  const got = await pagedIds(p, /^q\d+$/);
  const want2 = mcqSubIds(M_TOPIC, M_SUB, src);
  R.check(`${tag} ${M_TOPIC} / ${M_SUB}: the question ids of every page, in bank order (${want2.length})`, sameList(got, want2), diff(got, want2));
  R.check(`${tag} ${M_TOPIC} / ${M_SUB}: every question is of the source`, got.every(id => shown(mcqSrc.get(id), src)));
}

async function wLists(p, src, mode) {
  const tag = `${src} written ${mode}`;
  const want = wSubjects(src);
  await openV4(p, `written/${mode}`);
  const rows = await settled(() => linkRows(p, new RegExp(`/v4/written/${mode}/([^/?#]+)$`)), l => !!l && (l.length > 0 || want.size === 0));
  const got = new Map((rows || []).map(r => [r.key, r.n]));
  const bad = [...new Set([...got.keys(), ...want.keys()])].filter(k => got.get(k) !== want.get(k));
  R.check(`${tag}: subject list with counts of the source (${want.size} subjects)`, (rows || []).length === want.size && !bad.length,
    short(`${(rows || []).length} rows; wrong: ${bad.slice(0, 5).map(k => `${k} ${got.get(k)} vs ${want.get(k)}`).join(', ')}`, 300));

  await openV4(p, `written/${mode}/${encodeURIComponent(W_TOPIC)}`);
  const wantSubs = wSubs(W_TOPIC, src);
  const subs = await settled(() => linkRows(p, new RegExp(`/v4/written/${mode}/${reEsc(encodeURIComponent(W_TOPIC))}(/|$)`)),
    l => !!l && (l.length > 0 || wantSubs.size === 0));
  const gs = new Map((subs || []).map(r => [r.title === 'Others' ? '' : r.title, r.n]));
  const badS = [...new Set([...gs.keys(), ...wantSubs.keys()])].filter(k => gs.get(k) !== wantSubs.get(k));
  R.check(`${tag} ${W_TOPIC}: subtopics with counts of the source (${wantSubs.size})`, (subs || []).length === wantSubs.size && !badS.length,
    short(`${(subs || []).length} rows; wrong: ${badS.slice(0, 5).map(k => `${k} ${gs.get(k)} vs ${wantSubs.get(k)}`).join(', ')}`, 300));
  const order = (subs || []).map(r => r.n);
  R.check(`${tag} ${W_TOPIC}: subtopics biggest first`, order.every((n, i) => !i || order[i - 1] >= n), order.join(','));
  const total = wList(W_TOPIC, src).length;
  const intro = await p.evaluate(() => document.body.innerText);
  R.check(`${tag} ${W_TOPIC}: the subject says ${plural(total)}`, new RegExp(`(^|\\n)${total} questions?\\.`).test(intro), short((intro.match(/\n\d+ questions?\.[^\n]*/) || [''])[0], 80));

  for (const sub of [W_PSUB, W_VSUB]) {
    await openV4(p, `written/${mode}/${encodeURIComponent(W_TOPIC)}/${sub ? encodeURIComponent(sub) : '-'}`);
    const ids2 = await pagedIds(p, mode === 'care' ? /^wq\d+$/ : /^wr-q\d+$/);
    const want2 = wSubIds(W_TOPIC, sub, src);
    R.check(`${tag} ${W_TOPIC} / ${sub}: the question ids of every page (${want2.length})`, sameList(ids2, want2), diff(ids2, want2));
  }
}

/* "Take an exam with these" on a subtopic, All: the running exam holds exactly the subtopic's gradable questions of the source */
async function mcqSubExam(p, src) {
  await clearRunning(p);
  await openV4(p, `mcq/care/${encodeURIComponent(M_TOPIC)}/${encodeURIComponent(M_SUB)}`);
  await p.waitForSelector('[data-testid="asExam"]', { visible: true, timeout: 15000 }).catch(() => {});
  await settled(() => cardIds(p, /^q\d+$/), l => !!l && l.length > 0);
  await clickId(p, 'asExam');
  await p.waitForSelector('[data-testid="v4-count-ok"]', { visible: true, timeout: 10000 }).catch(() => {});
  await clickId(p, 'v4-count-ok');
  await waitPath(p, x => x === '/v4/exam');
  const run = await running(p, RUNNING_KEY);
  const want = MCQ[M_TOPIC].filter(q => q.sub === M_SUB && gradable(q) && shown(q.source, src)).map(q => q.id);
  const got = run ? run.ids : [];
  R.check(`${src} subtopic exam (${M_TOPIC} / ${M_SUB}): the running exam holds the subtopic's gradable questions of the source`, sameSet(got, want), diff(got, want));
  await clearRunning(p);
}

async function wSubExam(p, src) {
  const sub = src === 'previous' ? W_VSUB : W_PSUB;
  await clearRunning(p);
  await openV4(p, `written/care/${encodeURIComponent(W_TOPIC)}/${sub ? encodeURIComponent(sub) : '-'}`);
  await p.waitForSelector('[data-testid="v3w-exam"]', { visible: true, timeout: 15000 }).catch(() => {});
  await settled(() => cardIds(p, /^wq\d+$/), l => !!l && l.length > 0);
  await clickId(p, 'v3w-exam');
  await p.waitForSelector('[data-testid="v4-count-ok"]', { visible: true, timeout: 10000 }).catch(() => {});
  await clickId(p, 'v4-count-ok');
  await waitPath(p, x => x === '/v4/written/exam');
  const run = await running(p, WRUNNING_KEY);
  const want = wSubIds(W_TOPIC, sub, src);
  const got = run ? run.ids : [];
  R.check(`${src} written subtopic exam (${W_TOPIC} / ${sub}): the running exam holds the subtopic's questions of the source`, want.length > 0 && sameSet(got, want), diff(got, want));
  await clearRunning(p);
}

async function typeCount(p, n) {
  await p.focus('[data-testid="cx-count"]');
  const len = await p.$eval('[data-testid="cx-count"]', e => (e.value || '').length).catch(() => 0);
  await p.keyboard.press('End');
  for (let i = 0; i < len + 3; i++) await p.keyboard.press('Backspace');
  await p.keyboard.type(String(n));
  await p.keyboard.press('Tab');
  await wait(300);
}

async function custom(p, src, kind) {
  const tag = `${src} custom ${kind}`;
  await clearRunning(p);
  await openV4(p, `${kind}/custom`);
  await p.waitForSelector('[data-testid^="cx-subj-"]', { timeout: 20000 }).catch(() => {});
  const rows = await settled(() => p.$$eval('[data-testid^="cx-subj-"][role="checkbox"]', l => l.map(e => {
    const lines = e.innerText.split('\n').map(x => x.trim()).filter(Boolean);
    const line = [...lines].reverse().find(x => /^\d+ questions?$/.test(x));
    return { key: e.getAttribute('data-testid').slice(8), n: line ? Number(line.match(/^\d+/)[0]) : null };
  })), l => !!l && l.length > 0);
  let want, available, pool2;
  if (kind === 'mcq') {
    want = mcqCustomSubjects(src);
    available = want.reduce((a, s) => a + s.n, 0);
    pool2 = mcqExamPool(src);
    R.check(`${tag}: subjects in Subject Care order with their exam-pool counts (${want.length})`, JSON.stringify(rows) === JSON.stringify(want),
      short(`${JSON.stringify((rows || []).slice(0, 3))} vs ${JSON.stringify(want.slice(0, 3))} (${(rows || []).length}/${want.length})`, 300));
  } else {
    const m = wSubjects(src);
    want = [...m].map(([key, n]) => ({ key, n }));
    available = want.reduce((a, s) => a + s.n, 0);
    pool2 = new Set([...wSrc].filter(([, s]) => shown(s, src)).map(([id]) => id));
    const got = new Map((rows || []).map(r => [r.key, r.n]));
    const bad = [...new Set([...got.keys(), ...m.keys()])].filter(k => got.get(k) !== m.get(k));
    R.check(`${tag}: subjects with counts of the source (${m.size})`, (rows || []).length === m.size && !bad.length,
      short(`${(rows || []).length} rows; wrong: ${bad.slice(0, 5).map(k => `${k} ${got.get(k)} vs ${m.get(k)}`).join(', ')}`, 300));
  }
  await clickId(p, 'cx-all');
  await wait(300);
  const max = kind === 'mcq' ? 200 : 20;
  await typeCount(p, max);
  await p.waitForFunction(() => {
    const e = document.querySelector('[data-testid="cx-start"]');
    return e && !e.hasAttribute('disabled') && e.getAttribute('aria-disabled') !== 'true';
  }, { timeout: 30000 }).catch(() => {});
  await clickId(p, 'cx-start');
  await waitPath(p, x => x === (kind === 'mcq' ? '/v4/exam' : '/v4/written/exam'), 30000);
  const run = await running(p, kind === 'mcq' ? RUNNING_KEY : WRUNNING_KEY);
  const got = run ? run.ids : [];
  const n = Math.min(max, available);
  const foreign = got.filter(id => !pool2.has(id));
  R.check(`${tag}: Start with every subject and ${max} gives ${n} questions, all of the source`, got.length === n && !foreign.length && new Set(got).size === got.length,
    `${got.length} ids, ${foreign.length} not of the source: ${foreign.slice(0, 3).join(',')}`);
  await clearRunning(p);
}

async function jobsArea(p, src) {
  for (const kind of ['mcq', 'written']) {
    const tag = `${src} jobs ${kind}`;
    const want = jobs.filter(j => (kind === 'mcq' ? jobMcq(j, src) : jobW(j, src)).length > 0).length;
    await openV4(p, `${kind}/jobs`);
    const intro = await settled(() => textOf(p, 'jobs-intro'), t => !!t && /^\d+ exams/.test(t));
    const n = intro && intro.match(/^(\d+) exams/);
    R.check(`${tag}: the list holds ${want} exams`, !!n && Number(n[1]) === want, short(intro));
    if (!want) R.check(`${tag}: an empty state, no rows`, ((await has(p, 'jobs-src-empty')) || (await p.evaluate(() => document.body.innerText.includes('No exams match.')))) && !(await has(p, 'job-row')));
    else {
      const names = await p.$$eval('[data-testid="job-row"]', l => l.map(e => e.innerText.split('\n').map(x => x.trim()).filter(Boolean)[0]));
      const shownRows = names.map(nm => jobs.find(j => j.name === nm || (j.aka || []).includes(nm)));
      R.check(`${tag}: every row on screen has questions of the source`, shownRows.length > 0 && shownRows.every(j => j && (kind === 'mcq' ? jobMcq(j, src) : jobW(j, src)).length > 0),
        String(shownRows.length));
    }
  }
  const mj = BIG_MCQ_JOB;
  await openV4(p, `mcq/job/${encodeURIComponent(mj.name)}`);
  const got = await pagedIds(p, /^q\d+$/);
  const want = jobMcq(mj, src);
  R.check(`${src} job ${short(mj.name, 40)}: MCQ ids of every page, in order (${want.length})`, sameList(got, want), diff(got, want));
  const wj = BIG_W_JOB;
  await openV4(p, `written/job/${encodeURIComponent(wj.name)}`);
  const gotW = await pagedIds(p, /^wr-q\d+$/);
  const wantW = jobW(wj, src);
  R.check(`${src} job ${short(wj.name, 40)}: written ids of every page, in order (${wantW.length})`, sameList(gotW, wantW), diff(gotW, wantW));
}

async function searchArea(p, src) {
  const wantM = searchMcq(src), wantW = searchW(src);
  await openV4(p, 'search');
  await p.waitForSelector('[data-testid="find"]', { timeout: 15000 }).catch(() => {});
  const vm = index.mcq.topics.reduce((a, t) => a + t.subs.reduce((b, s) => b + tot(s.n, src), 0), 0);
  const vw = [...wSrc.values()].filter(s => shown(s, src)).length;
  const scope = await settled(() => textOf(p, 'search-scope'), t => !!t && /\d/.test(t));
  R.check(`${src} search: "Searches ${vm} MCQ and ${vw} written questions."`, scope === `Searches ${vm} MCQ and ${vw} written questions.`, short(scope));
  await p.type('[data-testid="find"]', 'TCP');
  await clickId(p, 'go');
  const sum = await settled(() => textOf(p, 'search-sum'), Boolean);
  R.check(`${src} search TCP: "${wantM.length} MCQ · ${wantW.length} written"`, sum === `${wantM.length} MCQ · ${wantW.length} written`, short(sum));
  const got = await pagedIds(p, /^q\d+$/);
  R.check(`${src} search TCP: MCQ hit ids of every page, all of the source, in bank order (${wantM.length})`, sameList(got, wantM), diff(got, wantM));
  await clickId(p, 'kind-written');
  await clickId(p, 'go');
  await waitFor(() => loaded(p), Boolean, 15000);
  const gotW = [];
  for (let i = 0; i < wantW.length + 2; i++) {
    const [id] = await settled(() => cardIds(p, /^wq$/), l => !!l);
    if (!id || gotW.includes(id)) break;
    gotW.push(id);
    const last = await p.$eval('[data-testid="next"]', e => e.hasAttribute('disabled') || e.getAttribute('aria-disabled') === 'true').catch(() => true);
    if (last) break;
    await clickId(p, 'next');
    await waitFor(() => cardIds(p, /^wq$/), l => !!l && l[0] !== id);
  }
  R.check(`${src} search TCP: written hit ids, all of the source, in written order (${wantW.length})`, sameList(gotW, wantW), diff(gotW, wantW));
}

async function weakArea(p, src) {
  for (const kind of ['mcq', 'written']) {
    const rep = weakness(kind === 'mcq' ? mcqAttempts(src) : wAttempts(src));
    await openV4(p, `weak/${kind}`);
    await waitFor(() => p.evaluate(() => !!document.querySelector('[data-testid="weak-row"], [data-testid="weak-few"], [data-testid="weak-none"], [data-testid="weak-empty"]')), Boolean, 20000);
    const read = id => p.$$eval(`[data-testid="${id}"]`, l => l.map(e => ({
      title: (e.querySelector('[data-testid="weak-title"]') || {}).innerText || '', nums: (e.querySelector('[data-testid="weak-nums"]') || {}).innerText || '',
    })));
    const rows = await settled(() => read('weak-row'), Boolean);
    const few = await read('weak-few');
    const match = (got, want) => got.length === want.length && want.every((r, i) => got[i].nums === weakLine(r) && got[i].title.startsWith((r.sub || 'All questions') + ' ('));
    R.check(`${src} weakness ${kind}: the weak subtopics from the source only, in rank order (${rep.rows.map(r => r.sub).join(' | ') || 'none'})`, match(rows, rep.rows),
      short(JSON.stringify(rows.map(r => [r.title, r.nums])), 300));
    R.check(`${src} weakness ${kind}: the few-answers subtopics from the source only (${rep.few.map(r => r.sub).join(' | ') || 'none'})`, match(few, rep.few),
      short(JSON.stringify(few.map(r => [r.title, r.nums])), 300));
  }
}

/* the Home section ticks with every practice question memorized: Reading mode is ✓ under practice, % under both, not started under previous */
async function homeTicks(p, src) {
  const want = { previous: 'none', practice: 'done', both: 'partial' }[src];
  await openV4(p, '');
  const st = id => p.$eval(`[data-testid="${id}"]`, e => e.getAttribute('data-state')).catch(() => null);
  await waitFor(() => st('v4-home-mcq-read-status'), Boolean, 15000);
  const m = await settled(() => st('v4-home-mcq-read-status'), Boolean, { stable: 1200 });
  const w = await settled(() => st('v4-home-w-read-status'), Boolean, { stable: 1200 });
  R.check(`${src} home: MCQ Reading mode tick is "${want}" with every practice MCQ memorized`, m === want, String(m));
  R.check(`${src} home: Written Reading mode tick is "${want}" with every practice written question memorized`, w === want, String(w));
  R.check(`${src} home: the Subject Care ticks stay not started`, (await st('v4-home-mcq-care-status')) === 'none' && (await st('v4-home-w-care-status')) === 'none',
    `${await st('v4-home-mcq-care-status')} ${await st('v4-home-w-care-status')}`);
}

async function uiRun(browser, src) {
  const p = await seeded(browser, state({}));
  await setSource(p, src);
  await mcqLists(p, src, 'care');
  await mcqLists(p, src, 'read');
  await wLists(p, src, 'care');
  await wLists(p, src, 'read');
  await mcqSubExam(p, src);
  await wSubExam(p, src);
  await custom(p, src, 'mcq');
  await custom(p, src, 'written');
  await jobsArea(p, src);
  await searchArea(p, src);
  ok(`${src}: no page errors, failed requests or native dialogs`, p);
  await p.close();
}

async function seededRun(browser, src) {
  const settings = { questionSource: src, wQuestionSource: src };
  const p = await seeded(browser, state({ settings, results: WEAK_MCQ.map(result), written: WGRADES }));
  await weakArea(p, src);
  ok(`${src} weakness: no page errors, failed requests or native dialogs`, p);
  await p.close();
  const h = await seeded(browser, state({ settings, memo: memoOf([...practiceMcq, ...practiceW]) }));
  await homeTicks(h, src);
  ok(`${src} home: no page errors, failed requests or native dialogs`, h);
  await h.close();
}

const only = (process.argv.find(a => a.startsWith('--src=')) || '').slice(6);
const browser = await launch();
let failed = 0;
try {
  R.info(`MCQ sample ${M_TOPIC} / ${M_SUB}; written sample ${W_TOPIC}: practice "${W_PSUB}", previous "${W_VSUB}"`);
  R.info(`jobs: MCQ "${BIG_MCQ_JOB.name}", written "${BIG_W_JOB.name}"; weakness subs: ${WEAK_MCQ.map(r => r.sub).join(' | ')}`);
  for (const src of SOURCES.filter(s => !only || only.split(',').includes(s))) {
    try { await uiRun(browser, src); } catch (e) { R.check(`${src}: the settings-driven run finished`, false, short(String(e && e.stack || e), 300)); }
    try { await seededRun(browser, src); } catch (e) { R.check(`${src}: the seeded run finished`, false, short(String(e && e.stack || e), 300)); }
  }
  failed = R.done('v4 source');
} catch (e) {
  console.error('V4 SOURCE CRASHED', e);
  failed = 1;
} finally {
  await shutdown(browser);
}
process.exit(failed ? 1 : 0);
