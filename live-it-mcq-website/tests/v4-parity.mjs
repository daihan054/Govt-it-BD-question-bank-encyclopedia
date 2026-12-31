import { readFileSync } from 'node:fs';
import { LS_KEY, ROUTES, SNAPSHOT, clearIssues, flag, launch, newPage, option, reporter, settle, short, shutdown, wait } from './harness.mjs';
import { computeRating } from '../src/lib/rating.ts';
import { DESKTOP, PHONE, dataJson, h1Count, has, issues, openV4 } from './v4-kit.mjs';

/* v4 pages against the data and the seeded state. v3 is gone since the cut-over (every /v3/... and classic path redirects
   to its /v4 page, src/lib/uiMode.ts), so nothing here reads a v3 page any more: each row opens a v4 page and checks the
   key numbers it shows (counts, ticks, memorized tallies, job order, search counts, weak rows, results, course progress)
   against values worked out here, independently, from the built data (<SITE_DIR>/data/*.json: index, pool, ids, jobs,
   search, the topic files) and from the state the row seeds (src/state/fixtures/legacy-snapshot.json, tests/fixtures/
   running.json) or marks itself. The rules used to work them out (counts, coverage, ticks, weakness, stats) are the
   documented ones of src/lib and src/features/*; the subject names come from the NAMES table of src/lib/bn.ts.
   P0 opens every v4 page that a route of routes.json lands on and checks it renders.
   Rows keep the numbers of the plan's parity inventory (P0..P57; this suite has P0, P7, P9, P12 and P18..P53).
   Run: SITE_DIR=<build> PORT=8850 node tests/v4-parity.mjs [--row=P21,P27] [--phone] */

const R = reporter();
const ONLY = (option('row') || '').split(',').filter(Boolean);
const PHONE_RUN = flag('phone');
const VIEW = PHONE_RUN ? PHONE : DESKTOP;

const norm = s => String(s ?? '').replace(/[\u{1F300}-\u{1FAFF}\u2600-\u27BF]\uFE0F?/gu, '').replace(/\s+/g, ' ').trim();
const nums = s => (String(s ?? '').match(/-?\d+(?:\.\d+)?/g) || []).map(Number);
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const show = v => short(JSON.stringify(v), 260);
const eq = (name, got, want) => R.check(name, same(got, want), same(got, want) ? '' : `got ${show(got)} | want ${show(want)}`);
/* a virtualised list renders a window of rows: the rendered rows must be the first rows of the expected list */
const prefixEq = (name, got, want, min = 5) => {
  const n = got.length;
  return R.check(name, n >= Math.min(min, want.length) && n <= want.length && same(got, want.slice(0, n)),
    `got ${n} rows, want ${want.length}; got ${show(got.slice(0, 4))} | want ${show(want.slice(0, 4))}`);
};
/* question text as it reads on the page: markdown marks, code fences and images left out */
const plain = s => String(s ?? '').replace(/```[a-z]*\n?/gi, ' ').replace(/!\[[^\]]*\]\([^)]*\)/g, ' ').replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
  .replace(/<[^>]+>/g, ' ').replace(/[*_`#>$\\~|]/g, '').replace(/[\u{1F300}-\u{1FAFF}\u2600-\u27BF]\uFE0F?/gu, '').replace(/\s+/g, ' ').trim();
const holds = (text, md, n = 40) => plain(text).includes(plain(md).slice(0, n).trim());

/* --- reading the page --- */
/* a [data-testid^=prefix] selector matches a tile's parts too (-title, -note, -status, ...): keep the tiles */
const PART = /-(status|title|note|text|summary|head|body|dot|fill|bg|card)$/;
const texts = (page, sel) => page.$$eval(sel, (l, part) => l.filter(e => !part || !new RegExp(part).test(e.getAttribute('data-testid') || ''))
  .map(e => (e.innerText || '').replace(/\s+/g, ' ').trim()), sel.includes('^=') ? PART.source : '');
const tid = id => `[data-testid="${id}"]`;
const textsOf = (page, id) => texts(page, tid(id));
/* FlashList recycles its cells, so DOM order is not screen order after a filter: read the rows top to bottom */
const rowsOnScreen = (page, id) => page.$$eval(tid(id), l => l.map(e => [e.getBoundingClientRect().top, (e.innerText || '').replace(/\s+/g, ' ').trim()])
  .sort((a, b) => a[0] - b[0]).map(x => x[1]));
const firstText = async (page, id) => (await textsOf(page, id))[0] ?? null;
const bodyText = page => page.evaluate(() => (document.querySelector('.v4 main, [data-testid="v4-page"]') || document.body).innerText);
/* a row's text without its trailing % badge */
const noPct = s => norm(s).replace(/\s*\d+%$/, '');

/* a v4 StatusBadge's state from its aria-label: 'Done' -> done, 'N % done' -> 'N%', 'Not started' -> none */
const v4Label = l => (l === 'Done' ? 'done' : /^(\d+) % done$/.test(l || '') ? l.replace(/^(\d+) % done$/, '$1%') : 'none');
const v4Status = (page, sel) => page.$$eval(sel, (l, part) => l.filter(e => !new RegExp(part).test(e.getAttribute('data-testid') || '')).map(e => {
  const b = e.querySelector('[role="img"][aria-label]');
  return b ? b.getAttribute('aria-label') : null;
}), PART.source).then(l => l.map(v4Label));

/* the v4 page rendered its screen: the shell, no not-found, one H1 */
async function v4Ok(page, label) {
  const nf = await has(page, 'v4-notfound');
  const h1 = await h1Count(page);
  R.check(`${label}: the v4 page renders (shell, not the not-found screen, one H1)`, (await has(page, 'v4-shell')) && !nf && h1 === 1,
    `notfound ${nf}, h1 ${h1}`);
}

async function open4(page, path) {
  await openV4(page, path);
  await page.waitForSelector('[data-testid="v4-skeleton"]', { hidden: true, timeout: 15000 }).catch(() => {});
  await settle(page);
  await wait(400);
}
const crumbs = page => texts(page, '[data-testid="crumbs"] [data-testid="crumb"]');

async function setSettings(page, patch) {
  await page.evaluate((k, patch) => {
    const s = JSON.parse(localStorage.getItem(k) || '{}');
    s.settings = { ...(s.settings || {}), ...patch };
    localStorage.setItem(k, JSON.stringify(s));
  }, LS_KEY, patch);
}

/* ============ the expectations: built data + seeded state, nothing read from the app ============ */

const IDX = dataJson('index.json');
const POOL = dataJson('pool.json');
const IDS = dataJson('ids.json');
const JOBS = dataJson('jobs.json');
const SEARCH = dataJson('search.json');
const SNAP = JSON.parse(SNAPSHOT);
const RUNNING = JSON.parse(readFileSync(new URL('./fixtures/running.json', import.meta.url), 'utf8'));
const RUN_MCQ = JSON.parse(RUNNING.mcq);
const RUN_W = JSON.parse(RUNNING.written);
const ROUTE = name => ROUTES.find(r => r.name === name);

/* the subject names the app shows: the NAMES table of src/lib/bn.ts (a slug without a name shows as itself) */
const NAMES = (() => {
  const src = readFileSync(new URL('../src/lib/bn.ts', import.meta.url), 'utf8');
  const block = src.slice(src.indexOf('export const NAMES'), src.indexOf('};', src.indexOf('export const NAMES')));
  return Object.fromEntries([...block.matchAll(/(?:'([^']+)'|([a-z][\w-]*))\s*:\s*'([^']*)'/g)].map(m => [m[1] || m[2], m[3]]));
})();
const tn = t => NAMES[t] || t;
const GENERAL = ['gk', 'bangla', 'english', 'math'];
const itFirst = l => [...l.filter(r => !GENERAL.includes(r.key)), ...l.filter(r => GENERAL.includes(r.key))];
const qs = n => `${n} question${n === 1 ? '' : 's'}`;
const plural = (n, one, many = one + 's') => `${n} ${n === 1 ? one : many}`;
const pct = p => Math.max(0, Math.min(99, Math.round(p * 100)));
const status = (done, progress) => (done ? 'done' : progress != null ? `${pct(progress)}%` : 'none');
const ymdLocal = iso => { const d = new Date(iso); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };

const fileCache = new Map();
const mcqFile = t => { if (!fileCache.has('m' + t)) fileCache.set('m' + t, dataJson(`mcq/${t}.json`)); return fileCache.get('m' + t); };
const wFile = t => { if (!fileCache.has('w' + t)) fileCache.set('w' + t, dataJson(`written/${t}.json`)); return fileCache.get('w' + t); };
const MCQ_TOPIC = new Map(IDS.mcq.map(([id, t, s]) => [id, { topic: IDS.topics[t], source: s ? 'practice' : 'previous' }]));
const W_TOPIC = new Map(IDS.written.map(([id, t]) => [id, IDS.topics[t]]));
const mcqById = id => mcqFile(MCQ_TOPIC.get(id).topic).find(q => q.id === id);
const wById = id => wFile(W_TOPIC.get(id)).find(q => q.id === id);

/* question counts per source setting (index.json: each subtopic's [previous, practice] pair), most first, ties in bank order */
const VIS = src => (src === 'previous' ? [0] : src === 'practice' ? [1] : [0, 1]);
const tot = (pair, vis) => vis.reduce((a, k) => a + pair[k], 0);
const firstAt = (pair, vis) => Math.min(...vis.map(k => (pair[k] < 0 ? Infinity : pair[k])));
const ranked = rows => rows.filter(r => r.n > 0).sort((a, b) => b.n - a.n || a.at - b.at);
const mcqTopic = key => IDX.mcq.topics.find(t => t.topic === key);
const mcqSubjects = (src = 'both') => itFirst(ranked(IDX.mcq.topics.map(t => ({
  key: t.topic, n: t.subs.reduce((a, s) => a + tot(s.n, VIS(src)), 0), at: Math.min(...t.subs.map(s => firstAt(s.at, VIS(src)))),
}))));
const mcqSubs = (key, src = 'both') => ranked(mcqTopic(key).subs.map(s => ({ key: s.sub, n: tot(s.n, VIS(src)), at: firstAt(s.at, VIS(src)) })));
const examSubs = (key, src = 'both') => mcqTopic(key).subs.filter(s => tot(s.e, VIS(src)) > 0).map(s => s.sub);
const WSRC = new Map(IDX.written.topics.map(t => [t.topic, dataJson(`written/${t.topic}.json`)]));
const wCount = (topic, src) => (WSRC.get(topic) || []).filter(q => src === 'both' || (q.source === 'practice' ? 'practice' : 'previous') === src).length;
const wSubjects = (src = 'both') => itFirst(ranked(IDX.written.topics.map((t, at) => ({ key: t.topic, n: src === 'both' ? t.n : wCount(t.topic, src), at }))));

/* Subject Care coverage from the seeded exam results: a question is done when its latest exam answer was correct */
const SEP = '\u0000';
const POOL_KEYS = (src = 'both') => {
  const m = new Map();
  for (const [topic, subs] of Object.entries(POOL)) for (const [sub, pair] of Object.entries(subs)) {
    const ids = VIS(src).flatMap(k => pair[k]);
    if (ids.length) m.set(topic + SEP + sub, ids);
  }
  return m;
};
function seenOf(results) {
  const m = new Map();
  [...results].sort((a, b) => (a.submitted_at || '').localeCompare(b.submitted_at || '')).forEach(r => {
    if (!r.scope) return;
    if (!m.has(r.scope.topic)) m.set(r.scope.topic, new Map());
    (r.answers || []).forEach(a => { if (a.chosen !== null && a.chosen !== undefined) m.get(r.scope.topic).set(a.id, a.status === 'correct'); });
  });
  return m;
}
function careModel(results = SNAP.results, src = 'both') {
  const pool = POOL_KEYS(src);
  const seen = seenOf(results);
  const examined = new Set(results.filter(r => r.scope).flatMap(r => [r.scope.topic + SEP + r.scope.sub, r.scope.topic]));
  const cover = (topic, sub) => {
    const got = seen.get(topic) || new Map();
    const all = sub ? pool.get(topic + SEP + sub) || [] : [...pool].filter(([k]) => k.startsWith(topic + SEP)).flatMap(([, v]) => v);
    const left = all.filter(id => got.get(id) !== true);
    const wrong = left.filter(id => got.has(id)).length;
    return { total: all.length, done: all.length - left.length, left, wrong, untouched: left.length - wrong };
  };
  /* features/v3/mcq/readTicks.ts startedShare: once started (a right or wrong answer, or an exam on the scope) and while not
     done, the share answered correctly, at least 1% after a right answer and 0% with only wrong ones */
  const startedShare = (t, started) => (!t.total || t.done >= t.total || !(started || t.done > 0) ? null
    : t.done ? Math.max(0.01, t.done / t.total) : 0);
  const progress = (topic, sub) => {
    const c = cover(topic, sub);
    if (!c.total || !c.left.length) return null;
    return startedShare(c, c.done > 0 || c.wrong > 0 || examined.has(sub ? topic + SEP + sub : topic));
  };
  const subTick = (topic, sub) => { const c = cover(topic, sub); return c.total > 0 && !c.left.length; };
  const topicDone = key => { const s = examSubs(key, src); return s.length > 0 && s.every(x => subTick(key, x)); };
  const section = () => {
    const work = IDX.mcq.topics.filter(t => examSubs(t.topic, src).length > 0).map(t => t.topic);
    const flags = work.map(topicDone);
    const done = flags.length > 0 && flags.every(Boolean);
    const sum = work.map(k => cover(k, '')).reduce((a, c) => ({ done: a.done + c.done, total: a.total + c.total }), { done: 0, total: 0 });
    const started = work.some(k => progress(k, '') !== null);
    return { done, progress: done ? null : startedShare(sum, started), complete: flags.filter(Boolean).length, subjects: work.length };
  };
  return { cover, progress, subTick, topicDone, section };
}
const CARE = careModel();
const coverNote = c => (c.done && c.left.length ? ` · ${c.done}/${c.total} correct in exams` : '');
const leftNote = c => `Last exams: ${[c.untouched ? `${c.untouched} not answered yet` : '', c.wrong ? `${c.wrong} wrong` : ''].filter(Boolean).join(', ')}. Take an exam on these to earn the green ✓`;
const leftButton = c => `Retake the ${c.wrong + c.untouched} ${c.wrong && c.untouched ? 'wrong & unanswered' : c.wrong ? 'wrong' : 'unanswered'}`;

/* the written grades: latest grade per question; a subject's tally per done set; the tick rules of src/lib/wcover.ts */
const W_PROG = (() => {
  const m = new Map();
  [...SNAP.written].sort((a, b) => (a.at < b.at ? -1 : 1)).forEach(g => m.set(g.id, g));
  return m;
})();
const tallyBy = (pairs, done) => {
  const m = new Map();
  for (const [id, g] of pairs) { const t = m.get(g) || { done: 0, total: 0 }; t.total++; if (done.has(id)) t.done++; m.set(g, t); }
  return m;
};
/* wcover.ts share: a scope with something done never reads 0% (at least 1%) */
const wShare = (done, total) => (done > 0 ? Math.max(0.01, Math.min(done, total) / total) : 0);
const tickOf = (t, touched = t.done > 0) => {
  const done = t.total > 0 && t.done >= t.total;
  return { done, progress: !done && t.total > 0 && touched ? wShare(t.done, t.total) : null };
};
const rollUp = (kids, touched) => {
  const work = [...kids].filter(t => t.total > 0);
  const sum = work.reduce((a, t) => ({ done: a.done + Math.min(t.done, t.total), total: a.total + t.total }), { done: 0, total: 0 });
  const done = work.length > 0 && work.every(t => t.done >= t.total);
  return { done, progress: done ? null : tickOf(sum, touched ?? sum.done > 0).progress, complete: work.filter(t => t.done >= t.total).length, of: work.length };
};
const W_OK = new Set([...W_PROG].filter(([, g]) => g.grade === 'ok').map(([id]) => id));
const W_OK_BY = tallyBy(W_TOPIC, W_OK);
const W_GRADED_BY = tallyBy(W_TOPIC, new Set(W_PROG.keys()));
const W_CARE_TREE = rollUp(W_OK_BY.values(), [...W_GRADED_BY.values()].some(t => t.done > 0));
const wReadTree = memo => rollUp(tallyBy(W_TOPIC, memo).values());
/* a written subject's subtopics, biggest first (ties in file order), with their coverage from the grades */
function wSubCovers(topic, prog = W_PROG) {
  const list = wFile(topic).filter(q => q.topic === topic);
  const n = new Map();
  list.forEach(q => n.set(q.sub, (n.get(q.sub) || 0) + 1));
  return [...n].sort((a, b) => b[1] - a[1]).map(([sub]) => {
    const qs2 = list.filter(q => q.sub === sub);
    const unread = qs2.filter(q => !prog.has(q.id)).length;
    const done = qs2.filter(q => prog.get(q.id)?.grade === 'ok').length;
    const left = qs2.length - done;
    return { sub, total: qs2.length, done, unread, left, list: qs2 };
  });
}
const wSubTick = c => status(c.total > 0 && !c.left, c.total && c.left && c.unread < c.total ? wShare(c.done, c.total) : null);
const wSubName = sub => (sub === null ? 'All questions' : sub || 'Others');

/* per-question history of the seeded exams and practice (src/lib/history.ts progress) */
const HIST = (() => {
  const ev = [];
  SNAP.results.forEach(r => r.answers.forEach(a => ev.push({ id: a.id, status: a.status, at: r.submitted_at })));
  (SNAP.practice || []).forEach(p => ev.push(p));
  ev.sort((a, b) => (a.at < b.at ? -1 : 1));
  const m = new Map();
  for (const e of ev) { const h = m.get(e.id) || { seen: 0, wrong: 0 }; h.seen++; if (e.status !== 'correct') h.wrong++; m.set(e.id, h); }
  return m;
})();

/* the Weakness Analyzer rule (src/lib/weakness.ts): answered questions of Subject Care exams grouped by subtopic */
function weakRows(attempts) {
  const groups = new Map();
  [...attempts].sort((a, b) => (a.at < b.at ? -1 : a.at > b.at ? 1 : 0)).forEach(a => {
    const k = a.topic + SEP + a.sub;
    let g = groups.get(k);
    if (!g) groups.set(k, (g = { topic: a.topic, sub: a.sub, answered: 0, wrong: 0, last: new Map(), bad: new Set() }));
    g.answered++; g.wrong += a.wrong; g.last.set(a.id, a.wrong); if (a.wrong > 0) g.bad.add(a.id);
  });
  const rows = [], few = [];
  for (const g of groups.values()) {
    if (g.wrong <= 0) continue;
    const ids = [...g.last];
    const row = { ...g, pct: Math.round((100 * g.wrong) / g.answered), score: (g.wrong + 1) / (g.answered + 3),
      still: ids.filter(([, w]) => w > 0).length, fixed: ids.filter(([id, w]) => w === 0 && g.bad.has(id)).length };
    (g.answered < 5 ? few : rows).push(row);
  }
  const by = (a, b) => b.score - a.score || b.still - a.still || a.sub.localeCompare(b.sub) || a.topic.localeCompare(b.topic);
  return [...rows.sort(by), ...few.sort(by)];
}
const POOL_SUB = new Map(Object.entries(POOL).flatMap(([topic, subs]) => Object.entries(subs).flatMap(([sub, pair]) => pair.flat().map(id => [id, { topic, sub }]))));
const MCQ_ATTEMPTS = SNAP.results.flatMap(r => (r.scope ? r.answers : []).filter(a => a.status === 'correct' || a.status === 'wrong').map(a => {
  const at = POOL_SUB.get(a.id) || (r.scope.sub ? r.scope : null);
  return at ? { id: a.id, topic: at.topic, sub: at.sub, wrong: a.status === 'wrong' ? 1 : 0, at: r.submitted_at } : null;
}).filter(Boolean));
const W_ATTEMPTS = SNAP.written.filter(g => g.exam && g.exam.startsWith('ws:'));

/* the course table (src/features/course/lessons.ts LESSONS): classes with a video, in order, and their sections */
const LESSONS = [...readFileSync(new URL('../src/features/course/lessons.ts', import.meta.url), 'utf8')
  .matchAll(/\{\s*v:\s*(\d+),\s*video:\s*"[^"]*",\s*it:\s*"([^"]*)"/g)].map(m => ({ v: Number(m[1]), it: m[2] }));

/* MCQ text as the page shows it: the question and its options with letters */
const LETTERS = ['A', 'B', 'C', 'D', 'E'];
async function questionsOf(page) {
  return page.$$eval('[data-testid^="q"]', l => l.filter(e => /^q\d+$/.test(e.getAttribute('data-testid'))).map(e => {
    const id = e.getAttribute('data-testid');
    const opts = [...e.querySelectorAll(`[data-testid^="${id}-opt"]`)].filter(o => /-opt\d+$/.test(o.getAttribute('data-testid')))
      .map(o => o.innerText.replace(/✓\s*Correct/g, '').replace(/Your answer/g, '').replace(/\s+/g, ' ').trim());
    return { head: (e.innerText || '').replace(/\s+/g, ' ').trim(), opts };
  }));
}
/* each shown card is the expected question: its text and its options in order (letter + text) */
function sameQuestions(name, got, want) {
  const bad = [];
  if (got.length !== want.length) bad.push(`count ${got.length} want ${want.length}`);
  want.forEach((q, i) => {
    const g = got[i];
    if (!g) return;
    if (!holds(g.head, q.q)) bad.push(`q${i} text`);
    const opts = q.options || [];
    if (g.opts.length !== opts.length || !opts.every((o, k) => g.opts[k].startsWith(LETTERS[k]) && holds(g.opts[k].slice(1), o, 30))) bad.push(`q${i} options`);
  });
  return R.check(name, !bad.length, bad.slice(0, 5).join(', ') + (got[0] ? ` | first ${short(got[0].head, 100)}` : ''));
}

/* --- the rows --- */
const ROWS = [];
const row = (id, title, fn) => ROWS.push({ id, title, fn });

/* P0: every page a route of routes.json lands on (final, or the path itself for the v4 routes) is a v4 page that
   renders, opened once each, with the route's seed and course state */
row('P0', 'every route lands on a rendering v4 page', async (page, ctx) => {
  const seen = new Set();
  for (const r of ROUTES) {
    if (r.direct === false) continue;
    const dest = (r.final !== undefined ? r.final : r.path).replace(/^\/+/, '');
    if (dest !== 'v4' && !dest.startsWith('v4/')) {
      R.check(`P0: /${r.path} lands on a v4 page`, false, `final ${dest}`);
      continue;
    }
    if (seen.has(dest)) continue;
    seen.add(dest);
    const p2 = await ctx.fresh(r.seed, r.course);
    await open4(p2, dest);
    const nf = await has(p2, 'v4-notfound');
    const h1 = await h1Count(p2);
    R.check(`P0: /${dest} renders`, (await has(p2, 'v4-shell')) && !nf && h1 === 1, `notfound ${nf}, h1 ${h1}`);
    await p2.close();
  }
  R.check('P0: routes.json gives v4 pages to open', seen.size >= 30, String(seen.size));
});

/* P12: the breadcrumbs, from the fixed section words and the names in the data */
row('P12', 'breadcrumbs: steps and labels', async page => {
  const hnDoc = id => IDX.handnotes.flatMap(g => g.docs).find(d => d.id === id).title;
  const sg = IDX.suggestions.find(s => s.id === ROUTE('sg').path.split('/')[1]).title;
  const vv = IDX.viva.items.find(s => s.id === ROUTE('vv').path.split('/')[1]).title;
  const cases = [
    ['v4/mcq/care/c-programming/Pointers%20%26%20Memory%20Allocation', ['Home', 'MCQ Subject Care', tn('c-programming'), 'Pointers & Memory Allocation']],
    ['v4/mcq/read/ms-office/MS%20PowerPoint', ['Home', 'MCQ Reading mode', tn('ms-office'), 'MS PowerPoint']],
    ['v4/mcq/jobs', ['Home', 'MCQ', 'MCQ Job Solutions']],
    ['v4/written/care/database/NoSQL%2C%20NewSQL%20%26%20Modern%20Databases', ['Home', 'Written Subject Care', tn('database'), 'NoSQL, NewSQL & Modern Databases']],
    ['v4/written/read/database', ['Home', 'Written Reading mode', tn('database')]],
    ['v4/weak/written', ['Home', 'Written', 'Written Weakness Analyzer']],
    ['v4/results', ['Home', 'Exam History']],
    [ROUTE('result').final, ['Home', 'Exam History', 'Result']],
    [ROUTE('wresult').final, ['Home', 'Exam History', 'Result']],
    ['v4/search', ['Home', 'Search']],
    ['v4/handnotes', ['Home', 'Hand Notes']],
    [ROUTE('hn-petrobangla').final, ['Home', 'Hand Notes', hnDoc(ROUTE('hn-petrobangla').path.split('/').pop())]],
    [ROUTE('sg').final, ['Home', 'Suggestions', sg]],
    [ROUTE('vv').final, ['Home', 'Viva experience', vv]],
    ['v4/library', ['Home', 'Study material']],
  ];
  for (const [p, want] of cases) {
    await open4(page, p);
    eq(`P12: crumbs of /${p}`, await crumbs(page), want);
  }
});

/* P18: the seeded running exams (tests/fixtures/running.json) show on Home with Resume; without them no card */
row('P18', 'home: running exam cards', async (page, ctx) => {
  const p = await ctx.fresh(['snapshot', 'running', 'wrunning']);
  await open4(p, 'v4');
  await v4Ok(p, 'P18 home');
  eq('P18: running MCQ / written exam cards (both seeded)', [await has(p, 'v4-home-running'), await has(p, 'v4-home-wrunning')], [true, true]);
  eq('P18: the cards name the seeded exams', [await has(p, 'v4-home-running') && norm(await firstText(p, 'v4-home-running')).includes(RUN_MCQ.title),
    await has(p, 'v4-home-wrunning') && norm(await firstText(p, 'v4-home-wrunning')).includes(RUN_W.title)], [true, true]);
  const res = await p.$eval(tid('v4-home-running-resume'), e => e.getAttribute('href') || '').catch(() => '');
  R.check('P18: Resume opens /v4/exam', /\/v4\/exam$/.test(decodeURIComponent(res)), res);
  await p.close();
  await open4(page, 'v4');
  eq('P18: no running exam seeded, no card', [await has(page, 'v4-home-running'), await has(page, 'v4-home-wrunning')], [false, false]);
});

row('P19', 'home: tiles, counts and section ticks', async page => {
  await open4(page, 'v4');
  await v4Ok(page, 'P19 home');
  const hn = IDX.handnotes.reduce((n, g) => n + g.docs.length, 0);
  const sets = IDX.handnotes.filter(g => g.docs.length).length;
  const want = {
    history: [SNAP.results.length + SNAP.writtenResults.length], hn: sets > 1 ? [hn, sets] : [hn],
    sg: [IDX.suggestions.length], vv: [IDX.viva.items.length],
  };
  const got = {
    history: nums(await firstText(page, 'v4-home-history')), hn: nums(await firstText(page, 'v4-home-hn')),
    sg: nums(await firstText(page, 'v4-home-sg')), vv: nums(await firstText(page, 'v4-home-vv')),
  };
  eq('P19: home counts (exam history, hand notes and sets, suggestions, viva)', got, want);
  const ticks = [];
  for (const k of ['mcq-care', 'mcq-read', 'w-care', 'w-read']) ticks.push((await v4Status(page, tid(`v4-home-${k}`)))[0]);
  const c = CARE.section();
  eq('P19: home section ticks (MCQ / written Subject Care and Reading mode)', ticks,
    [status(c.done, c.progress), 'none', status(W_CARE_TREE.done, W_CARE_TREE.progress), 'none']);
  for (const k of ['mcq-jobs', 'mcq-weak', 'w-jobs', 'w-weak', 'search']) R.check(`P19: home has the ${k} tile`, await has(page, `v4-home-${k}`));
});

row('P20', 'MCQ and written hubs', async page => {
  await open4(page, 'v4/mcq');
  await v4Ok(page, 'P20 MCQ hub');
  const a = [];
  for (const k of ['care', 'read', 'jobs', 'weak']) a.push(await has(page, `hub-${k}`));
  eq('P20: MCQ hub sections (care, read, jobs, weak)', a, [true, true, true, true]);
  const c = CARE.section();
  eq('P20: MCQ hub section ticks', [...await v4Status(page, tid('hub-care')), ...await v4Status(page, tid('hub-read'))], [status(c.done, c.progress), 'none']);
  await open4(page, 'v4/written');
  await v4Ok(page, 'P20 written hub');
  const ids = ['v3w-care-tile', 'v3w-read-tile', 'v3w-jobs-tile', 'v3w-weak-tile'];
  const titles = await Promise.all(ids.map(i => firstText(page, i).then(norm)));
  R.check('P20: written hub tiles (Subject Care, Reading mode, Job Solutions, Weakness Analyzer)',
    ['Subject Care', 'Reading mode', 'Job Solutions', 'Weakness Analyzer'].every((t, i) => titles[i].startsWith(t)), show(titles));
  eq('P20: written hub section ticks', [...await v4Status(page, tid('v3w-care-tile')), ...await v4Status(page, tid('v3w-read-tile'))],
    [status(W_CARE_TREE.done, W_CARE_TREE.progress), 'none']);
});

row('P21', 'MCQ Subject Care subjects: names, counts, ticks, progress', async page => {
  await open4(page, 'v4/mcq/care');
  await v4Ok(page, 'P21');
  const list = mcqSubjects();
  eq('P21: subject tiles (names and question counts, in order)', (await textsOf(page, 'subject-tile')).map(noPct), list.map(t => `${tn(t.key)} ${qs(t.n)}`));
  eq('P21: subject ticks', await v4Status(page, tid('subject-tile')), list.map(t => status(CARE.topicDone(t.key), CARE.progress(t.key, ''))));
  const s = CARE.section();
  eq('P21: "X / Y subjects complete"', nums(await firstText(page, 'care-progress')).slice(0, 2), [s.complete, s.subjects]);
});

row('P7', 'MCQ question source changes MCQ counts only (the written source set on its own)', async (page, ctx) => {
  const p = await ctx.fresh(['snapshot']);
  const both = mcqSubjects('both').map(t => `${tn(t.key)} ${qs(t.n)}`);
  const db = IDX.written.topics.find(t => t.topic === 'database');
  const dbWant = `${tn('database')} ${qs(db.n)}${W_OK_BY.get('database')?.done ? ` · got ${W_OK_BY.get('database').done} right` : ''}`;
  await open4(p, 'v4/mcq/care');
  for (const src of ['previous', 'practice']) {
    await setSettings(p, { questionSource: src, wQuestionSource: 'both' });
    const want = mcqSubjects(src).map(t => `${tn(t.key)} ${qs(t.n)}`);
    R.check(`P7: the MCQ source "${src}" changes the MCQ counts (data)`, !same(want, both), show(want.slice(0, 3)));
    await open4(p, 'v4/mcq/care');
    eq(`P7: MCQ subject counts with the MCQ source "${src}"`, (await textsOf(p, 'subject-tile')).map(noPct), want);
    R.check(`P7: the MCQ source chip shows "${src}"`, new RegExp(src, 'i').test(await firstText(p, 'v4-src-mcq') || ''), await firstText(p, 'v4-src-mcq'));
    await open4(p, 'v4/written/care');
    eq(`P7: written counts ignore the MCQ source "${src}"`, (await textsOf(p, 'v3w-topic-database')).map(noPct), [dbWant]);
  }
  await p.close();
});

/* the written source setting filters written questions site-wide (ARCHITECTURE.md, Written Reading mode; useWSubjectRows):
   it shows on the chip, Reading mode lists only that source's subjects and counts, and MCQ counts do not move */
row('P9', 'written question source: shown on the chip, written reading follows it, MCQ counts unchanged', async (page, ctx) => {
  const p = await ctx.fresh(['snapshot']);
  const mWant = mcqSubjects('both').map(t => `${tn(t.key)} ${qs(t.n)}`);
  await open4(p, 'v4/written/read');
  for (const src of ['previous', 'practice']) {
    await setSettings(p, { wQuestionSource: src });
    await open4(p, 'v4/written/read');
    eq(`P9: written reading subjects with the written source "${src}": only that source's subjects and counts`,
      (await texts(p, '[data-testid^="wr-topic-"]')).map(noPct), wSubjects(src).map(t => `${tn(t.key)} ${qs(t.n)}`));
    R.check(`P9: the written source chip shows "${src}"`, new RegExp(src, 'i').test(await firstText(p, 'v4-src-written') || ''), await firstText(p, 'v4-src-written'));
    await open4(p, 'v4/mcq/care');
    eq(`P9: MCQ counts ignore the written source "${src}"`, (await textsOf(p, 'subject-tile')).map(noPct), mWant);
  }
  await p.close();
});

row('P22', 'MCQ subject page: subtopics, counts, ticks, coverage', async page => {
  for (const topic of ['c-programming', 'cloud-computing']) {
    await open4(page, `v4/mcq/care/${topic}`);
    await v4Ok(page, `P22 ${topic}`);
    const subs = mcqSubs(topic);
    eq(`P22: ${topic} subtopic tiles (names, counts with "x/y correct in exams", order)`, (await textsOf(page, 'sub-tile')).map(noPct),
      subs.map(s => `${s.key} ${qs(s.n)}${coverNote(CARE.cover(topic, s.key))}`));
    const n = mcqTopic(topic).subs.reduce((a, s) => a + tot(s.n, VIS('both')), 0);
    eq(`P22: ${topic} "All questions" tile`, noPct(await firstText(page, 'tile-all')), `All questions ${qs(n)}${coverNote(CARE.cover(topic, ''))}`);
    eq(`P22: ${topic} "All questions" tick`, (await v4Status(page, tid('tile-all')))[0], status(CARE.topicDone(topic), CARE.progress(topic, '')));
    eq(`P22: ${topic} subtopic ticks`, await v4Status(page, tid('sub-tile')), subs.map(s => status(CARE.subTick(topic, s.key), CARE.progress(topic, s.key))));
    const need = examSubs(topic);
    eq(`P22: ${topic} "x/y subtopics fully covered"`, nums(await firstText(page, 'topic-progress')).slice(0, 2), [need.filter(s => CARE.subTick(topic, s)).length, need.length]);
  }
});

row('P24', 'practice page: questions, options, pager, coverage and history', async page => {
  for (const [topic, sub] of [['ms-office', 'MS PowerPoint'], ['cloud-computing', 'Cloud Service Models'], ['c-programming', 'Pointers & Memory Allocation']]) {
    const p = `v4/mcq/care/${topic}/${encodeURIComponent(sub)}`;
    const list = mcqFile(topic).filter(q => q.sub === sub);
    const scoped = SNAP.results.filter(r => r.scope && r.scope.topic === topic && r.scope.sub === sub);
    const c = CARE.cover(topic, sub);
    await open4(page, p);
    await v4Ok(page, `P24 ${sub}`);
    sameQuestions(`P24: ${sub} questions and options, page 1`, await questionsOf(page), list.slice(0, 20));
    eq(`P24: ${sub} question count line`, nums(await firstText(page, 'practice-count')).slice(0, 1), [list.length]);
    const pages = Math.ceil(list.length / 20);
    eq(`P24: ${sub} pager "page / pages" (hidden for one page)`, nums(await firstText(page, 'pageno')).slice(-2), pages > 1 ? [1, pages] : []);
    const shown = scoped.length > 0 || c.done > 0 || c.wrong > 0;
    eq(`P26: ${sub} coverage numbers (shown once examined)`, nums(await firstText(page, 'cover-meter')),
      shown ? (c.left.length ? [c.done, c.total, Math.round((100 * c.done) / c.total)] : [c.total]) : []);
    eq(`P26: ${sub} left note`, norm(await firstText(page, 'leftNote')), shown && c.left.length ? norm(leftNote(c)) : '');
    eq(`P26: ${sub} retake button`, norm(await firstText(page, 'leftExam')), shown && c.left.length ? leftButton(c) : '');
    eq(`P26: ${sub} exams taken here`, nums(await firstText(page, 'taken')), scoped.length ? [scoped.length] : []);
    eq(`P25/P26: ${sub} "Take an exam" present, the exam-history menu only with exams here`,
      [await has(page, 'asExam'), await has(page, 'care-more')], [list.some(q => q.answer !== null && q.answer !== undefined && (q.options || []).length > 1), scoped.length > 0]);
  }
});

row('P27', 'MCQ reading mode: subjects, subject, subtopic, memorized tallies', async page => {
  await open4(page, 'v4/mcq/read');
  await v4Ok(page, 'P27 read subjects');
  const list = mcqSubjects();
  eq('P27: reading subject rows (names, counts, order)', (await textsOf(page, 'subject-row')).map(noPct), list.map(t => `${tn(t.key)} ${qs(t.n)}`));
  eq('P27: reading subject ticks (nothing memorized in the seed)', await v4Status(page, tid('subject-row')), list.map(() => 'none'));
  await open4(page, 'v4/mcq/read/ms-office');
  await v4Ok(page, 'P27 read subject');
  const subs = mcqSubs('ms-office');
  const n = subs.reduce((a, s) => a + s.n, 0);
  eq('P27: reading subtopic rows', (await textsOf(page, 'sub-row')).map(noPct), subs.map(s => `${s.key} ${qs(s.n)}`));
  eq('P27: reading "All questions" row', norm(await firstText(page, 'row-all')), `All questions ${qs(n)}`);
  eq('P27: reading subtopic ticks', await v4Status(page, tid('sub-row')), subs.map(() => 'none'));
  eq('P27: "x/y subtopics memorized · a/b questions"', nums(await firstText(page, 'topic-progress')), [0, subs.length, 0, n]);
  const qlist = mcqFile('ms-office').filter(q => q.sub === 'MS PowerPoint');
  await open4(page, 'v4/mcq/read/ms-office/MS%20PowerPoint');
  await v4Ok(page, 'P27 read subtopic');
  sameQuestions('P27: reading questions and options', await questionsOf(page), qlist.slice(0, 20));
  eq('P27: read-count line', nums(await firstText(page, 'read-count')).slice(0, 1), [qlist.length]);
  eq('P27: exam tags', (await textsOf(page, 'exam-tag')).map(norm), qlist.slice(0, 20).flatMap(q => q.exams || []));
  eq('P27: explanation folds', (await textsOf(page, 'expl-details')).length, qlist.slice(0, 20).filter(q => q.hasExpl).length);
  eq('P28: "x / y memorized"', nums(await firstText(page, 'memo-count')).slice(0, 2), [0, qlist.length]);
});

/* the memorized mark is one store: marked on the subtopic page, it rolls up to the subject, the subject list and Home */
row('P28', 'memorized (MCQ): marks roll up the tree', async (page, ctx) => {
  const p = await ctx.fresh(['snapshot']);
  const sub = 'MS PowerPoint';
  const qlist = mcqFile('ms-office').filter(q => q.sub === sub);
  await open4(p, `v4/mcq/read/ms-office/${encodeURIComponent(sub)}`);
  await p.$eval(tid('memo-0'), e => e.click());
  await wait(400);
  eq('P28: one marked, "x / y memorized"', nums(await firstText(p, 'memo-count')).slice(0, 2), [1, qlist.length]);
  R.check('P28: the toggle is on for that question', (await p.$eval(tid('memo-0'), e => e.getAttribute('aria-checked')).catch(() => null)) === 'true');
  await open4(p, `v4/mcq/read/ms-office/${encodeURIComponent(sub)}`);
  eq('P28: the mark is kept after a reload', nums(await firstText(p, 'memo-count')).slice(0, 2), [1, qlist.length]);
  for (let i = 1; await has(p, `memo-${i}`); i++) {
    await p.$eval(tid(`memo-${i}`), e => e.click());
    await wait(250);
  }
  eq('P28: every question marked', nums(await firstText(p, 'memo-count')).slice(0, 2), [qlist.length, qlist.length]);
  const subs = mcqSubs('ms-office');
  const n = subs.reduce((a, s) => a + s.n, 0);
  await open4(p, 'v4/mcq/read/ms-office');
  eq('P28: subject roll-up after marking a whole subtopic', nums(await firstText(p, 'topic-progress')), [1, subs.length, qlist.length, n]);
  eq('P28: subtopic ticks after marking (the marked one ✓)', await v4Status(p, tid('sub-row')), subs.map(s => (s.key === sub ? 'done' : 'none')));
  eq('P28: "All questions" tick after marking', (await v4Status(p, tid('row-all')))[0], status(false, Math.max(0.01, qlist.length / n)));
  await open4(p, 'v4/mcq/read');
  const list = mcqSubjects();
  eq('P28: subject list ticks after marking', await v4Status(p, tid('subject-row')),
    list.map(t => (t.key === 'ms-office' ? status(false, Math.max(0.01, qlist.length / t.n)) : 'none')));
  await open4(p, 'v4');
  const all = IDS.mcq.length;
  eq('P28: Home MCQ Reading mode tick after marking', (await v4Status(p, tid('v4-home-mcq-read')))[0], status(false, Math.max(0.01, qlist.length / all)));
  await p.close();
});

/* job lists in the order of jobs.json as useJobList / useJobsView put it: exam date (examDate in src/lib/dates.ts) newest
   first then name; Oldest is the oldest date first, undated exams still last; Recently added by "added", newest first,
   ties in date order */
const MON = '(jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|june?|july?|aug(?:ust)?|sep(?:t(?:ember)?)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)\\.?';
const mon = m => String(['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'].indexOf(m.slice(0, 3).toLowerCase()) + 1).padStart(2, '0');
const dateKey = name => {
  const x = name.match(/(\d{1,2})[.\-/](\d{1,2})[.\-/](\d{4}|\d{2})\b/);
  if (x) return `${x[3].length === 2 ? '20' + x[3] : x[3]}-${x[2].padStart(2, '0')}-${x[1].padStart(2, '0')}`;
  let m = name.match(new RegExp(`\\b(\\d{1,2})(?:st|nd|rd|th)?[\\s-]+${MON},?[\\s-]+(20\\d\\d)\\b`, 'i'));
  if (m) return `${m[3]}-${mon(m[2])}-${m[1].padStart(2, '0')}`;
  m = name.match(new RegExp(`\\b${MON}[\\s-]+(\\d{1,2})(?:st|nd|rd|th)?,?[\\s-]+(20\\d\\d)\\b`, 'i'));
  if (m) return `${m[3]}-${mon(m[1])}-${m[2].padStart(2, '0')}`;
  m = name.match(new RegExp(`\\b${MON},?[\\s-]+(20\\d\\d)\\b`, 'i'));
  if (m) return `${m[2]}-${mon(m[1])}-00`;
  const y = name.replace(/\([^()]*\)/g, ' ').match(/\b20\d\d\b/g) || name.match(/\b20\d\d\b/g);
  return y ? y[y.length - 1] + '-00-00' : '';
};
const byDate = newest => (a, b) => {
  const x = dateKey(a.name), y = dateKey(b.name);
  if (x !== y) return !x ? 1 : !y ? -1 : newest ? y.localeCompare(x) : x.localeCompare(y);
  return a.name.localeCompare(b.name);
};
const addedOn = t => { const d = new Date(t * 1000); return `${String(d.getDate()).padStart(2, '0')}.${String(d.getMonth() + 1).padStart(2, '0')}.${d.getFullYear()}`; };
function jobTruth(kind, sort, find = '') {
  const cnt = j => (kind === 'mcq' ? j.ids.filter(id => MCQ_TOPIC.has(id)).length : (j.w || []).filter(id => W_TOPIC.has(id)).length);
  const all = JOBS.map(j => ({ ...j, n: cnt(j) })).filter(j => j.n > 0)
    .sort(byDate(true))
    .filter(j => find.toLowerCase().split(/\s+/).every(w => j.name.toLowerCase().includes(w)));
  const list = sort === 'old' ? [...all].sort(byDate(false)) : sort === 'added' ? all.map((j, i) => [j, i]).sort((a, b) => (b[0].added || 0) - (a[0].added || 0) || a[1] - b[1]).map(([j]) => j) : all;
  return list.map(j => `${j.name}${sort === 'added' && j.added ? ` Added ${addedOn(j.added)}` : ''} ${j.n} ${kind === 'mcq' ? 'MCQ' : 'written'}`);
}

/* the rows without their category name, which must be one of the filter's names (which exam goes where: jobGroups.test.ts) */
const CATS = 'Bank & Finance|BPSC & Ministry|Power|Gas & Oil|Telecom & ICT|NTRCA|Others';
const CAT_AT = new RegExp(` (?:${CATS})(?: Exam by (?:the employer|[A-Z][\\w-]*))?(?= (?:Added \\d\\d\\.\\d\\d\\.\\d{4} )?\\d+ (?:MCQ|written)$)`);
async function jobRows(page, name) {
  const got = await rowsOnScreen(page, 'job-row');
  const bad = got.filter(t => !CAT_AT.test(t));
  R.check(`${name}: every row names its category`, got.length > 0 && !bad.length, short(bad.slice(0, 2).join(' | ')));
  return got.map(t => t.replace(CAT_AT, ''));
}

row('P29', 'job solutions: order per sort, search filter', async page => {
  for (const kind of ['mcq', 'written']) {
    for (const sort of ['', 'old', 'added']) {
      const p = `v4/${kind}/jobs${sort ? '?sort=' + sort : ''}`;
      await open4(page, p);
      await v4Ok(page, `P29 ${p}`);
      prefixEq(`P29: /${p} rows (names, added dates and counts) in the expected order`, await jobRows(page, `P29: /${p}`), jobTruth(kind, sort));
    }
    const q = 'BPSC';
    await open4(page, `v4/${kind}/jobs`);
    await page.type(tid('find'), q);
    await wait(600);
    prefixEq(`P29: ${kind} jobs filtered by "${q}"`, await jobRows(page, `P29: ${kind} "${q}"`), jobTruth(kind, '', q), 1);
  }
});

row('P30', 'job pages (MCQ and written)', async page => {
  const mcq = ROUTE('job').final;
  const name = decodeURIComponent(mcq.split('/').pop());
  const job = JOBS.find(j => j.name === name);
  const ids = job.ids.filter(id => MCQ_TOPIC.has(id));
  await open4(page, mcq);
  await v4Ok(page, 'P30 MCQ job');
  eq('P30: MCQ job question count', nums(await firstText(page, 'job-intro')).slice(0, 1), [ids.length]);
  sameQuestions('P30: MCQ job page questions, page 1 (jobs.json order)', await questionsOf(page), ids.slice(0, 20).map(mcqById));
  eq('P30: MCQ job pager', nums(await firstText(page, 'pageno')).slice(-2), Math.ceil(ids.length / 20) > 1 ? [1, Math.ceil(ids.length / 20)] : []);
  const wJob = JOBS.find(j => (j.w || []).length);
  if (!wJob) return R.warn('P41: no written job in jobs.json');
  const wIds = wJob.w.filter(id => W_TOPIC.has(id));
  await open4(page, `v4/written/job/${encodeURIComponent(wJob.name)}`);
  await v4Ok(page, 'P41 written job');
  eq(`P41: written job "${wJob.name}" question count`, nums(await firstText(page, 'job-intro')).slice(0, 1), [wIds.length]);
  const got = await texts(page, '[data-testid^="wr-q"]').then(l => l.filter(Boolean));
  const want = wIds.slice(0, 20).map(wById);
  const bad = want.map((q, i) => (got[i] && holds(got[i], q.q) ? null : i)).filter(i => i !== null);
  R.check(`P41: written job "${wJob.name}" page 1 questions in jobs.json order`, got.length === want.length && !bad.length, `got ${got.length}, want ${want.length}, wrong at ${bad.slice(0, 5)}`);
  eq('P41: written job pager', nums(await firstText(page, 'pageno')).slice(-2), Math.ceil(wIds.length / 20) > 1 ? [1, Math.ceil(wIds.length / 20)] : []);
});

row('P31', 'MCQ exam: title, count, navigator, timer', async (page, ctx) => {
  const p = await ctx.fresh(['snapshot', 'running']);
  await open4(p, 'v4/exam');
  await v4Ok(p, 'P31');
  eq('P31: exam title', norm(await firstText(p, 'v4-h1')), RUN_MCQ.title);
  eq('P31: "answered / total"', nums(await firstText(p, 'count')), [0, RUN_MCQ.ids.length]);
  /* a phone keeps the navigator in a sheet behind the "Questions x/y" button */
  if (!(await has(p, 'qnav')) && PHONE_RUN) {
    await p.$eval(tid('count'), e => e.click());
    await p.waitForSelector(tid('qnav'), { timeout: 5000 }).catch(() => {});
  }
  eq('P31: question navigator', norm((await textsOf(p, 'qnav'))[0]), RUN_MCQ.ids.map((_, i) => i + 1).join(' '));
  if (PHONE_RUN) {
    await p.keyboard.press('Escape');
    await wait(300);
  }
  sameQuestions('P31: questions and options', await questionsOf(p), RUN_MCQ.ids.map(mcqById));
  R.check('P31: timer, submit and cancel present', await has(p, 'timer') && await has(p, 'submit') && await has(p, 'cancel'));
  await p.close();
});

row('P33', 'MCQ result: score, stats, target, retry, topics, review', async page => {
  const file = ROUTE('result').final.split('/').pop();
  const r = SNAP.results.find(x => x.file === file);
  const cut = SNAP.settings.cut ?? 60;
  const p100 = Math.round((r.score / r.max_score) * 100);
  const mmss = s => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  await open4(page, ROUTE('result').final);
  await v4Ok(page, 'P33');
  const stats = [await firstText(page, 'res-score'), ...await Promise.all(['correct', 'wrong', 'skipped', 'time'].map(k => firstText(page, `stat-${k}`)))]
    .map(s => norm(s).replace(/\s*(Correct|Wrong|Skipped|Time)$/, ''));
  eq('P33: score, correct, wrong, skipped, time', stats, [`${r.score}/${r.max_score}`, String(r.correct), String(r.wrong), String(r.skipped), mmss(r.time_used_sec)]);
  eq('P33: target line', norm(await firstText(page, 'target')), norm(`${p100 >= cut ? '✅ Target reached' : '❌ Below target'} · You ${p100}%, target ${cut}%`));
  const c = CARE.cover(r.scope.topic, r.scope.sub);
  eq('P33: retry button', norm(await firstText(page, 'retry')), c.left.length ? leftButton(c) : '');
  eq('P33: left note', norm(await firstText(page, 'leftNote')), c.left.length ? norm(leftNote(c)) : '');
  const topics = {};
  r.answers.forEach(a => { const t = topics[a.topic] || (topics[a.topic] = { n: 0, ok: 0 }); t.n++; if (a.status === 'correct') t.ok++; });
  eq('P33: topic table', (await textsOf(page, 'res-topic')).map(norm),
    Object.entries(topics).sort((a, b) => a[1].ok / a[1].n - b[1].ok / b[1].n).map(([t, v]) => `${tn(t)} ${v.ok}/${v.n}`));
  const cards = async () => (await questionsOf(page)).length;
  eq('P33: review cards, default filter (wrong)', await cards(), r.answers.filter(a => a.status === 'wrong').length);
  await page.$eval(tid('rf-all'), e => e.click()).catch(() => {});
  await wait(400);
  eq('P33: review cards, all filter', await cards(), r.answers.length);
});

row('P34', 'exam history: rows, weakest topics', async page => {
  await open4(page, 'v4/results');
  await v4Ok(page, 'P34');
  const byNew = l => [...l].sort((a, b) => (a.submitted_at < b.submitted_at ? 1 : -1));
  const paid = computeRating(SNAP.results, SNAP.writtenResults, SNAP.settings?.cut ?? 50, new Date(), SNAP.memo).byFile;
  const pts = r => {
    const e = paid.get(r.file), d = e.delta;
    const s = !e.rated ? '' : d > 0 ? `+${d}` : d < 0 ? `−${-d}` : '±0';
    return PHONE_RUN ? (s ? `${s} points` : 'Not rated') : s || '–';
  };
  const want = [...byNew(SNAP.results), ...byNew(SNAP.writtenResults)].map(r => `${norm(r.exam_title)} ${ymdLocal(r.submitted_at)} ${r.score}/${r.max_score} ${pts(r)}`);
  eq('P34: history rows (title, date, score, points; MCQ then written, newest first)', (await textsOf(page, 'hist-row')).map(s => norm(s.replace(/\s*Delete$/, ''))), want);
  const by = new Map();
  for (const [id, v] of HIST) {
    const q = MCQ_TOPIC.get(id);
    if (!q) continue;
    const t = by.get(q.topic) || { seen: 0, wrong: 0 };
    t.seen += v.seen; t.wrong += v.wrong; by.set(q.topic, t);
  }
  const weak = [...by].map(([t, v]) => [t, Math.round((1 - v.wrong / v.seen) * 100), v.seen]).sort((a, b) => a[1] - b[1]);
  eq('P34: weakest topics (name, times seen, accuracy; weakest first)', (await textsOf(page, 'weak-row')).map(norm), weak.map(([t, p, n]) => `${tn(t)} ${n} times ${p}%`));
  if (!PHONE_RUN) eq('P34: a Delete per row', (await textsOf(page, 'del')).length, want.length);
  else {
    /* a phone gives each row a ⋯ menu that holds Delete */
    eq('P34: a ⋯ menu per row', (await textsOf(page, 'hist-more')).length, want.length);
    await page.$eval(tid('hist-more'), e => e.click());
    await page.waitForSelector(tid('del'), { timeout: 5000 }).catch(() => {});
    R.check('P34: the row menu holds Delete', await has(page, 'del'));
  }
});

row('P35', 'written Subject Care: subjects, subject, subtopic', async page => {
  await open4(page, 'v4/written/care');
  await v4Ok(page, 'P35 subjects');
  const list = wSubjects();
  const sel = '[data-testid^="v3w-topic-"]';
  eq('P35: written subject tiles (names, counts, "got N right", in order)', (await texts(page, sel)).map(noPct),
    list.map(t => `${tn(t.key)} ${qs(t.n)}${W_OK_BY.get(t.key)?.done ? ` · got ${W_OK_BY.get(t.key).done} right` : ''}`));
  eq('P38: written subject ticks', await v4Status(page, sel), list.map(t => {
    const k = tickOf(W_OK_BY.get(t.key) || { done: 0, total: t.n }, !!W_GRADED_BY.get(t.key)?.done);
    return status(k.done, k.progress);
  }));
  eq('P35: "X / Y subjects complete"', nums(await firstText(page, 'care-progress')).slice(0, 2), [W_CARE_TREE.complete, W_CARE_TREE.of]);
  const covers = wSubCovers('database');
  await open4(page, 'v4/written/care/database');
  await v4Ok(page, 'P35 subject');
  eq('P35: written subtopic tiles', (await texts(page, '[data-testid^="v3w-sub-"]')).map(noPct),
    covers.map(c => `${wSubName(c.sub)} ${qs(c.total)}${c.done ? ` · got ${c.done} right` : ''}`));
  eq('P38: written subtopic ticks', await v4Status(page, '[data-testid^="v3w-sub-"]'), covers.map(wSubTick));
  eq('P38: "x / y subtopics complete"', nums(await firstText(page, 'wc-subs-progress')).slice(0, 2), [covers.filter(c => c.total && !c.left).length, covers.length]);
  const sub = ROUTE('v3-w-care-sub').final;
  const c = covers.find(x => x.sub === decodeURIComponent(sub.split('/').pop()));
  await open4(page, sub);
  await v4Ok(page, 'P36 subtopic');
  eq('P36: "got x/y right"', nums(await firstText(page, 'v3w-meter')).slice(-2), [c.done, c.total]);
  eq('P36: exam tags', (await textsOf(page, 'wexams')).map(norm), c.list.map(q => norm((q.exams || []).join(' '))));
  eq('P36: take-exam and reading links', [await has(page, 'v3w-exam'), await has(page, 'v3w-read')], [true, true]);
  const got = (await texts(page, '[data-testid^="wq"]')).filter((s, i, l) => s && /^Question \d+/.test(s));
  R.check('P36: the subtopic questions in file order', got.length === c.list.length && c.list.every((q, i) => holds(got[i], q.q)), `got ${got.length}, want ${c.list.length}`);
  eq('P37: one "Write and check" per question', (await texts(page, '[data-testid^="wans"]')).filter(s => /Write and check/.test(s)).length, c.list.length);
});

row('P39', 'written reading mode: subjects, subject, subtopic, memorized', async page => {
  await open4(page, 'v4/written/read');
  await v4Ok(page, 'P39 subjects');
  const list = wSubjects();
  const sel4 = '[data-testid^="wr-topic-"]';
  eq('P39: written reading subject rows', (await texts(page, sel4)).map(noPct), list.map(t => `${tn(t.key)} ${qs(t.n)}`));
  eq('P40: written reading subject ticks (nothing memorized in the seed)', await v4Status(page, sel4), list.map(() => 'none'));
  const tree = wReadTree(new Set());
  eq('P39: "x / y subjects memorized"', nums(await firstText(page, 'read-progress')), [tree.complete, tree.of]);
  const covers = wSubCovers('database', new Map());
  await open4(page, 'v4/written/read/database');
  await v4Ok(page, 'P39 subject');
  eq('P39: written reading subtopic rows', (await texts(page, '[data-testid^="wr-sub-"]')).map(noPct), covers.map(c => `${wSubName(c.sub)} ${qs(c.total)}`));
  eq('P39: subject "x / y memorized"', nums(await firstText(page, 'topic-progress')), [0, covers.reduce((a, c) => a + c.total, 0)]);
  const sub = ROUTE('v3-w-read-sub').final;
  const c = covers.find(x => x.sub === decodeURIComponent(sub.split('/').pop()));
  await open4(page, sub);
  await v4Ok(page, 'P39 subtopic');
  eq('P40: "x / y memorized"', nums(await firstText(page, 'memo-count')).slice(0, 2), [0, c.total]);
  eq('P39: exam tags', (await textsOf(page, 'wr-exam')).map(norm), c.list.map(q => norm((q.exams || []).join(' '))));
  const got = await texts(page, '[data-testid^="wr-q"]').then(l => l.filter(Boolean));
  R.check('P39: questions in file order', got.length === c.list.length && c.list.every((q, i) => holds(got[i], q.q)), `got ${got.length}, want ${c.list.length}`);
});

row('P40', 'memorized (written): marks roll up', async (page, ctx) => {
  const p = await ctx.fresh(['snapshot']);
  const sub = ROUTE('v3-w-read-sub').final;
  const topic = 'database';
  const c = wSubCovers(topic, new Map()).find(x => x.sub === decodeURIComponent(sub.split('/').pop()));
  const n = IDX.written.topics.find(t => t.topic === topic).n;
  await open4(p, sub);
  await p.$eval(tid('wr-memo0'), e => e.click());
  await wait(400);
  eq('P40: one marked, "x / y memorized"', nums(await firstText(p, 'memo-count')).slice(0, 2), [1, c.total]);
  await open4(p, sub);
  eq('P40: the mark is kept after a reload', nums(await firstText(p, 'memo-count')).slice(0, 2), [1, c.total]);
  await open4(p, `v4/written/read/${topic}`);
  eq('P40: subject "x / y memorized" after marking', nums(await firstText(p, 'topic-progress')), [1, n]);
  await open4(p, 'v4/written/read');
  eq('P40: the subject row counts the mark', noPct(await firstText(p, `wr-topic-${topic}`)), `${tn(topic)} ${qs(n)} · 1 memorized`);
  const k = tickOf({ done: 1, total: n });
  eq('P40: the subject row tick', (await v4Status(p, tid(`wr-topic-${topic}`)))[0], status(k.done, k.progress));
  await p.close();
});

row('P42', 'written exam paper: title, questions, marks, timer', async (page, ctx) => {
  const p = await ctx.fresh(['snapshot', 'wrunning']);
  await open4(p, 'v4/written/exam');
  await v4Ok(p, 'P42');
  eq('P42: exam title', norm(await firstText(p, 'v4-h1')), RUN_W.title);
  eq('P42: number of questions', nums(await firstText(p, 'count')).slice(-1)[0], RUN_W.ids.length);
  const marks = `Full marks ${RUN_W.marks * RUN_W.ids.length} · Time ${RUN_W.minutes} min · ${RUN_W.marks} marks each`;
  R.check('P42: full marks, time and marks per question shown', norm(await bodyText(p)).includes(marks), marks);
  const got = await texts(p, '[data-testid^="v3x-q-"]');
  R.check('P42: the paper lists the seeded questions in order', got.length === RUN_W.ids.length && RUN_W.ids.every((id, i) => holds(got[i], wById(id).q)), `got ${got.length}`);
  R.check('P42: privacy note, timer, submit, cancel', await has(p, 'v3x-privacy') && await has(p, 'timer') && await has(p, 'submit') && await has(p, 'cancel'));
  await p.close();
});

row('P45', 'written result: marks, analysis, topics, questions', async page => {
  const file = ROUTE('wresult').final.split('/').pop();
  const r = SNAP.writtenResults.find(x => x.file === file);
  const total = r.answers.reduce((a, x) => a + (x.got || 0), 0);
  const max = r.answers.reduce((a, x) => a + (x.marks || 0), 0);
  const p100 = Math.round((total / max) * 100);
  const answered = r.answers.filter(a => a.ai || (a.got || 0) > 0).length;
  await open4(page, ROUTE('wresult').final);
  await v4Ok(page, 'P45');
  eq('P45: total marks', nums(await firstText(page, 'wtot')), [total, max]);
  eq('P45: paper analysis stats (marks, score, answered, not answered, flagged)', (await textsOf(page, 'stat-value')).map(norm),
    [`${total}/${max}`, `${p100}%`, String(answered), String(r.answers.length - answered), '0']);
  const topics = new Map();
  r.answers.forEach(a => { const t = topics.get(a.topic) || { got: 0, max: 0 }; t.got += a.got || 0; t.max += a.marks || 0; topics.set(a.topic, t); });
  const rows = [...topics].map(([t, v]) => ({ t, ...v, pct: Math.round((v.got / v.max) * 100) }));
  const weakest = rows.filter(x => x.got < x.max).sort((a, b) => a.pct - b.pct || b.max - a.max || a.t.localeCompare(b.t)).slice(0, 3);
  eq('P45: weakest topics in the analysis', norm(await firstText(page, 'table')), weakest.map(x => `${tn(x.t)} ${x.got}/${x.max}`).join(' '));
  const top4 = (await textsOf(page, 'v4-row')).map(noPct);
  R.check('P45: by-topic marks (every topic, got/max)', top4.length === rows.length && rows.every(x => top4.includes(`${tn(x.t)} ${x.got}/${x.max}`)), show(top4));
  const G = { ok: 'Got it', part: 'Partly', no: "Didn't know" };
  const qs4 = await Promise.all(r.answers.map(a => firstText(page, `v4x-q-${a.n}`).then(norm)));
  R.check('P45: by-question marks and grades', r.answers.every((a, i) => qs4[i].startsWith(`${a.n}. `) && qs4[i].endsWith(`${a.got}/${a.marks} ${G[a.grade]}`)), show(qs4));
  const count = g => r.answers.filter(a => a.grade === g).length;
  eq('P45: score / good / partial / missed / time tiles', nums(await firstText(page, 'v4x-tiles')),
    [p100, count('ok'), count('part'), count('no'), Math.floor(r.time_used_sec / 60), r.time_used_sec % 60]);
});

row('P46', 'search: scope line and hit counts', async page => {
  await open4(page, 'v4/search');
  await v4Ok(page, 'P46');
  eq('P46: "Searches N MCQ and M written questions"', nums(await firstText(page, 'search-scope')), [IDX.mcq.count, IDX.written.count]);
  for (const q of ['TCP', 'normalization']) {
    const w = q.toLowerCase();
    const want = [SEARCH.mcq.filter(r => r[3].toLowerCase().includes(w)).length, SEARCH.written.filter(r => r[2].toLowerCase().includes(w)).length];
    await open4(page, 'v4/search');
    await page.type(tid('find'), q);
    await page.$eval(tid('go'), e => e.click());
    await page.waitForSelector(tid('search-sum'), { timeout: 10000 }).catch(() => {});
    await wait(600);
    eq(`P46: hit counts for "${q}" (MCQ, written), from search.json`, nums(await firstText(page, 'search-sum')), want);
  }
});

row('P47', 'profile: stats', async page => {
  await open4(page, 'v4/profile');
  await v4Ok(page, 'P47');
  let seen = 0, wrong = 0;
  const att = new Map();
  for (const [id, v] of HIST) {
    const q = MCQ_TOPIC.get(id);
    if (!q) continue;
    seen += v.seen; wrong += v.wrong;
    const a = att.get(q.topic) || { attempted: 0, seen: 0, correct: 0 };
    a.attempted++; a.seen += v.seen; a.correct += Math.max(0, v.seen - v.wrong); att.set(q.topic, a);
  }
  const gradable = IDX.mcq.topics.map(t => [t.topic, t.subs.reduce((a, s) => a + s.g[0] + s.g[1], 0)]).filter(([, n]) => n > 0);
  const totalQ = gradable.reduce((a, [, n]) => a + n, 0);
  const attempted = gradable.reduce((a, [t]) => a + (att.get(t)?.attempted || 0), 0);
  const mastered = gradable.filter(([t]) => { const a = att.get(t); return a && a.seen >= 20 && a.correct / a.seen >= 0.8; }).length;
  const days = new Set([...SNAP.results.map(r => r.submitted_at), ...(SNAP.practice || []).map(x => x.at), ...(SNAP.written || []).map(x => x.at),
    ...(SNAP.writtenResults || []).map(r => r.submitted_at)].map(ymdLocal));
  const prev = d => { const x = new Date(d + 'T12:00:00'); x.setDate(x.getDate() - 1); return ymdLocal(x.toISOString()); };
  let day = ymdLocal(new Date().toISOString()), streak = 0;
  if (!days.has(day)) day = prev(day);
  while (days.has(day)) { streak++; day = prev(day); }
  const best = SNAP.results.reduce((a, r) => Math.max(a, r.max_score ? r.score / r.max_score : 0), 0);
  const want = [SNAP.results.length + SNAP.writtenResults.length, SNAP.results.length, SNAP.writtenResults.length,
    SNAP.results.reduce((a, r) => a + r.answers.length, 0) + (SNAP.practice || []).length, seen ? Math.round(((seen - wrong) / seen) * 100) : 0,
    totalQ ? Math.round((attempted / totalQ) * 100) : 0, streak, days.size, SNAP.bookmarks.length, mastered, Math.round(best * 100), (SNAP.written || []).length];
  eq('P47: profile stats (12 tiles)', (await textsOf(page, 'stat-value')).map(s => nums(s)[0]), want);
  R.check('P47: name field and sign-in', await has(page, 'pname') && (await has(page, 'ptoggle') || await has(page, 'login')));
});

row('P48', 'weakness analyzer: rows, numbers, order, retake', async page => {
  for (const kind of ['mcq', 'written']) {
    const rows = weakRows(kind === 'mcq' ? MCQ_ATTEMPTS : W_ATTEMPTS.map(g => {
      const at = { topic: W_TOPIC.get(g.id), sub: wById(g.id).sub };
      return { id: g.id, ...at, wrong: { ok: 0, part: 0.5, no: 1 }[g.grade], at: g.at };
    }));
    await open4(page, `v4/weak/${kind}`);
    await v4Ok(page, `P48 ${kind}`);
    const got = {
      titles: (await textsOf(page, 'weak-title')).map(norm), nums: (await textsOf(page, 'weak-nums')).map(norm),
      pct: await textsOf(page, 'weak-pct'), retake: await textsOf(page, 'weak-retake'), empty: await has(page, 'weak-empty'),
    };
    const want = {
      titles: rows.map(r => `${r.sub} (${tn(r.topic)})`),
      nums: rows.map(r => `${r.wrong} wrong of ${r.answered} answered (${r.pct}%) · still wrong ${r.still} · fixed ${r.fixed}`),
      pct: rows.map(r => `${r.pct}%`), retake: rows.map(r => `Retake still-wrong (${r.still})`), empty: rows.length === 0,
    };
    eq(`P48: ${kind} weak list (titles, numbers, %, retake, empty state)`, got, want);
  }
});

row('P49', 'course: lock states and lessons', async (page, ctx) => {
  for (const [fake, ids] of [['none', ['course-request', 'course-lock-none']], ['requested', ['course-lock-requested', 'course-cancel']], ['granted', ['cside', 'cprog']]]) {
    const p = await ctx.fresh(['snapshot'], fake);
    await open4(p, 'v4/course/3');
    await v4Ok(p, `P49 ${fake}`);
    eq(`P49: course ${fake}: ${ids.join(', ')}`, await Promise.all(ids.map(i => has(p, i))), ids.map(() => true));
    if (fake === 'granted') {
      const done = LESSONS.filter(l => SNAP.course[l.v]?.done).length;
      eq('P50: course progress numbers (done / classes · %)', nums(await firstText(p, 'cprog')), [done, LESSONS.length, Math.round((done / LESSONS.length) * 100)]);
      const sections = LESSONS.reduce((a, l, i) => a + (i && LESSONS[i - 1].it === l.it ? 0 : 1), 0);
      /* a phone folds the class list into a "Classes" disclosure */
      if (PHONE_RUN && !(await has(p, 'csection'))) {
        await p.$eval(tid('cclasses-head'), e => e.click()).catch(() => {});
        await wait(400);
      }
      eq('P50: course sections', (await textsOf(p, 'csection')).length, sections);
    }
    await p.close();
  }
});

row('P51', 'admin', async (page, ctx) => {
  const p = await ctx.fresh(['snapshot'], 'admin');
  await open4(p, 'v4/admin');
  await v4Ok(p, 'P51');
  R.check('P51: the admin gets the request list', await has(p, 'admin-requests'));
  await p.close();
  const q = await ctx.fresh(['snapshot']);
  await open4(q, 'v4/admin');
  R.check('P51: a non-admin does not get the admin list', !(await has(q, 'admin-requests')));
  await q.close();
});

row('P52', 'library: study hub, hand notes, suggestions, viva, documents', async page => {
  const hn = IDX.handnotes.reduce((n, g) => n + g.docs.length, 0);
  const sets = IDX.handnotes.filter(g => g.docs.length).length;
  await open4(page, 'v4/library');
  await v4Ok(page, 'P52 library');
  eq('P52: study hub tiles and counts', (await texts(page, '[data-testid^="study-"]')).map(norm), [
    `Hand Notes ${plural(hn, 'note')}${sets > 1 ? ` in ${sets} sets` : ''}`, `Suggestions ${plural(IDX.suggestions.length, 'exam pack')}`,
    `Viva experience ${plural(IDX.viva.items.length, 'viva write-up')}`]);
  await open4(page, 'v4/handnotes');
  await v4Ok(page, 'P52 handnotes');
  eq('P52: /handnotes documents (titles and subjects, in order)', (await textsOf(page, 'hn-doc')).map(norm),
    IDX.handnotes.flatMap(g => g.docs.map(d => `${d.title}${NAMES[d.topic] ? ' ' + NAMES[d.topic] : ''}`)));
  eq('P52: hand-note groups', (await texts(page, '[data-testid^="hn-group-"]')).length, sets);
  await open4(page, 'v4/suggestions');
  await v4Ok(page, 'P52 suggestions');
  eq('P52: /suggestions documents (titles and counts, in order)', (await textsOf(page, 'sg-doc')).map(norm),
    IDX.suggestions.map(s => `${s.title} ${plural(s.docCount, 'document')}${s.imageCount ? ` · ${plural(s.imageCount, 'image')}` : ''}`));
  await open4(page, 'v4/viva');
  await v4Ok(page, 'P52 viva');
  eq('P52: /viva documents (titles, in order)', (await textsOf(page, 'vv-doc')).map(norm), IDX.viva.items.map(v => norm(v.title)));
  /* a hand note is a chapter page: one row per "## " part of its text (a table of contents part left out) */
  for (const name of ['hn-petrobangla', 'hn-focus']) {
    const p = ROUTE(name).final;
    const doc = dataJson(`handnotes/${p.split('/').pop()}.json`);
    let fence = false;
    const parts = doc.body.split('\n').filter(l => { if (/^\s*(```|~~~)/.test(l)) fence = !fence; return !fence && /^##[ \t]+/.test(l); })
      .map(l => l.replace(/^##[ \t]+/, '').replace(/[ \t#]*$/, '').trim()).filter(h => !/^(table of contents|contents|toc)$/i.test(h.replace(/[*_`]/g, '').trim()))
      .map(h => h.replace(/\s*\(\d+,\s*\d+\)\s*$/, ''));
    await open4(page, p);
    await v4Ok(page, `P52 ${name}`);
    eq(`P52: /${p} title`, norm(await firstText(page, 'v4-h1')), norm(doc.title));
    eq(`P52: /${p} parts (one per "## " heading)`, (await textsOf(page, 'hn-part')).map(norm), parts.map(h => norm(plain(h))));
    eq(`P53: /${p} gallery images`, await page.$$eval('[data-testid="gallery"] img', l => l.length), (doc.images || []).length);
  }
  for (const [name, kind] of [['sg', 'suggestions'], ['vv', 'viva']]) {
    const p = ROUTE(name).final;
    const doc = dataJson(`${kind}/${p.split('/').pop()}.json`);
    const docs = doc.docs || [doc];
    await open4(page, p);
    await v4Ok(page, `P52 ${name}`);
    eq(`P52: /${p} title`, norm(await firstText(page, 'v4-h1')), norm(doc.title));
    const bodies = await textsOf(page, 'doc-body');
    eq(`P52: /${p} one document body per document`, bodies.length, docs.length);
    const line = docs[0].body.split('\n').filter(l => !/^\s*(#|\||<!--|-{3,})/.test(l)).map(plain).find(l => l.length > 20) || '';
    R.check(`P52: /${p} document text`, !!line && plain(bodies[0]).includes(line.slice(0, 30)), short(line, 80));
    eq(`P53: /${p} gallery images`, await page.$$eval('[data-testid="gallery"] img', l => l.length), (doc.images || []).length);
  }
});

/* --- run --- */
const browser = await launch();
const opened = [];
const ctx = {
  async fresh(seed = ['snapshot'], course) {
    const p = await newPage(browser, { seed, course, ...VIEW });
    opened.push(p);
    return p;
  },
};
try {
  for (const r of ROWS) {
    if (ONLY.length && !ONLY.includes(r.id)) continue;
    console.log(`\n== ${r.id}: ${r.title}`);
    const page = await ctx.fresh(['snapshot']);
    try {
      await r.fn(page, ctx);
    } catch (e) {
      R.check(`${r.id}: ran without a test error`, false, short(e && e.stack || e, 400));
    }
    const bad = issues(page);
    R.check(`${r.id}: no page errors or failed requests`, !bad.length, short(bad.join(' | '), 300));
    clearIssues(page);
    await page.close();
  }
} finally {
  for (const p of opened) await p.close().catch(() => {});
  await shutdown(browser);
}
process.exitCode = R.done('v4 parity') ? 1 : 0;
