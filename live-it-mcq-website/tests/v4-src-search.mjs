import { LS_KEY, RUNNING_KEY, launch, newPage, noNativeDialogs, readKey, reporter, short, shutdown, wait } from './harness.mjs';
import { DESKTOP, PHONE, dataJson, has, issues, openV4, pathOf, textOf } from './v4-kit.mjs';

/* v4 Search (/v4/search) follows the question-source settings: MCQ hits, counts, the scope line and the exam from the
   hits follow questionSource; written hits, counts and the scope line follow the written source (wQuestionSource,
   falling back to questionSource). Expected numbers: search.json with the MCQ source from ids.json and the written
   source from written/<topic>.json.
   Run: SITE_DIR=<build> PORT=8875 node tests/v4-src-search.mjs */

const R = reporter();
const SEARCH = dataJson('search.json');
const IDS = dataJson('ids.json');
const INDEX = dataJson('index.json');
const SRC = ['previous', 'practice'];
const MCQ_SRC = new Map(IDS.mcq.map(([id, , s]) => [id, SRC[s]]));
const W = new Map(INDEX.written.topics.flatMap(t => dataJson(`written/${t.topic}.json`)).map(q => [q.id, q]));
const W_SRC = id => (W.get(id)?.source === 'practice' ? 'practice' : 'previous');
const MCQ = new Map();
const mcqQ = id => {
  const topic = IDS.topics[IDS.mcq.find(r => r[0] === id)[1]];
  if (!MCQ.has(topic)) for (const q of dataJson(`mcq/${topic}.json`)) MCQ.set(q.id, q);
  return MCQ.get(id);
};
const gradable = q => q.answer !== null && q.options.length > 1;

const shown = (s, src) => src === 'both' || s === src;
const words = s => s.toLowerCase().split(/\s+/).filter(Boolean);
const mcqHits = (q, src) => SEARCH.mcq.filter(([id, , , t]) => shown(MCQ_SRC.get(id), src) && words(q).every(w => t.toLowerCase().includes(w))).map(r => r[0]);
const wHits = (q, src) => SEARCH.written.filter(([id, , t]) => shown(W_SRC(id), src) && words(q).every(w => t.toLowerCase().includes(w))).map(r => r[0]);
const mcqTotal = src => SEARCH.mcq.filter(([id]) => shown(MCQ_SRC.get(id), src)).length;
const wTotal = src => SEARCH.written.filter(([id]) => shown(W_SRC(id), src)).length;

const click = (p, sel) => p.$eval(sel, e => { e.scrollIntoView({ block: 'center' }); e.click(); });
const waitPath = (p, end) => p.waitForFunction(x => decodeURIComponent(location.pathname).endsWith(x), { timeout: 15000 }, end).catch(() => {});
const tokens = s => (s.toLowerCase().match(/[\p{L}\p{N}]+/gu) || []).slice(0, 6);
const mentions = (text, q) => tokens(q).every(t => (text || '').toLowerCase().includes(t));

async function page(browser, vp, settings) {
  const p = await newPage(browser, vp);
  const st = JSON.stringify({ results: [], practice: [], written: [], writtenResults: [], drafts: {}, bookmarks: [], settings, course: {} });
  await p.evaluateOnNewDocument((k, v) => {
    try {
      if (!sessionStorage.getItem('__srcs')) { sessionStorage.setItem('__srcs', '1'); localStorage.setItem(k, v); }
    } catch { /* storage blocked */ }
  }, LS_KEY, st);
  return p;
}

async function run(p, q, kind) {
  await openV4(p, 'search');
  await p.waitForFunction(() => /Searches \d+ MCQ/.test((document.querySelector('[data-testid="search-scope"]') || {}).innerText || ''), { timeout: 20000 }).catch(() => {});
  await p.type('[data-testid="find"]', q);
  await click(p, `[data-testid="kind-${kind}"]`);
  await click(p, '[data-testid="go"]');
  await p.waitForSelector(kind === 'mcq' ? '[data-testid="search-mcq"], [data-testid="search-none"]' : '[data-testid="wq"], [data-testid="search-none"]', { timeout: 15000 }).catch(() => {});
  await wait(300);
}

async function check(browser, vp, tag, settings) {
  const ms = settings.questionSource || 'both';
  const ws = settings.wQuestionSource || ms;
  const t = `${tag} [mcq ${ms}, written ${ws}]`;
  const p = await page(browser, vp, settings);
  await openV4(p, 'search');
  await p.waitForFunction(() => /Searches \d+ MCQ and \d+ written/.test((document.querySelector('[data-testid="search-scope"]') || {}).innerText || ''), { timeout: 20000 }).catch(() => {});
  const scope = (await textOf(p, 'search-scope')) || '';
  R.check(`${t}: scope line counts only the shown sources`, scope.includes(`Searches ${mcqTotal(ms)} MCQ and ${wTotal(ws)} written questions.`),
    `${scope} | want ${mcqTotal(ms)} / ${wTotal(ws)}`);
  R.check(`${t}: both source chips in the header`, (await has(p, 'v4-src-mcq')) && (await has(p, 'v4-src-written')));

  for (const q of ['TCP', 'NPSB']) {
    const m = mcqHits(q, ms), w = wHits(q, ws);
    await run(p, q, 'mcq');
    R.check(`${t} "${q}": summary = ${m.length} MCQ · ${w.length} written`, (await textOf(p, 'search-sum')) === `${m.length} MCQ · ${w.length} written`, await textOf(p, 'search-sum'));
    if (m.length) {
      const cards = await p.$$eval('[data-testid]', l => l.filter(e => /^q\d+$/.test(e.getAttribute('data-testid'))).length);
      R.check(`${t} "${q}": MCQ hit cards (20 a page)`, cards === Math.min(20, m.length), `${cards} | want ${Math.min(20, m.length)}`);
      const first = await textOf(p, 'q0');
      R.check(`${t} "${q}": the first MCQ hit is the first shown-source hit`, mentions(first, mcqQ(m[0]).q), short(first || '', 120));
      const g = m.filter(id => gradable(mcqQ(id)));
      if (g.length && await has(p, 'asExam')) {
        await click(p, '[data-testid="asExam"]');
        await waitPath(p, '/v4/exam');
        const ex = JSON.parse((await readKey(p, RUNNING_KEY)) || 'null');
        const ids = ex?.ids || [];
        R.check(`${t} "${q}": "Take an exam with these" draws only the gradable hits of the shown source`,
          ids.length === g.length && ids.every(id => g.includes(id) && shown(MCQ_SRC.get(id), ms)), `${ids.length} | want ${g.length}`);
        await p.evaluate(k => localStorage.removeItem(k), RUNNING_KEY);
      } else R.check(`${t} "${q}": no exam button without gradable hits`, !g.length && !(await has(p, 'asExam')));
    } else {
      R.check(`${t} "${q}": no MCQ hits shows the empty state`, (await has(p, 'search-none')) && (ms === 'both' || /questions are searched/.test((await textOf(p, 'search-none')) || '')), await textOf(p, 'search-none'));
    }

    await run(p, q, 'written');
    R.check(`${t} "${q}" written: summary = ${m.length} MCQ · ${w.length} written`, (await textOf(p, 'search-sum')) === `${m.length} MCQ · ${w.length} written`, await textOf(p, 'search-sum'));
    if (w.length) {
      R.check(`${t} "${q}" written: 1 / ${w.length}`, ((await textOf(p, 'search-wprog')) || '').includes(`1 / ${w.length}`), await textOf(p, 'search-wprog'));
      const walk = w.slice(0, 4);
      for (let k = 0; k < walk.length; k++) {
        const txt = await textOf(p, 'wq');
        R.check(`${t} "${q}" written: hit ${k + 1} is ${walk[k]} (${W_SRC(walk[k])})`, mentions(txt, W.get(walk[k]).q) && shown(W_SRC(walk[k]), ws), short(txt || '', 120));
        if (k + 1 < walk.length) { await click(p, '[data-testid="next"]'); await wait(300); }
      }
    } else {
      R.check(`${t} "${q}" written: no hits shows the empty state`, (await has(p, 'search-none')) && (ws === 'both' || /questions are searched/.test((await textOf(p, 'search-none')) || '')), await textOf(p, 'search-none'));
    }
  }
  R.check(`${t}: the hits stay on /v4/search`, pathOf(p) === '/v4/search', pathOf(p));
  R.check(`${t}: no errors or native dialogs`, !issues(p).length && noNativeDialogs(p), short(issues(p).join(' | '), 300));
  await p.close();
}

R.check('data: TCP has MCQ hits of both sources', SRC.every(s => mcqHits('TCP', s).length > 0));
R.check('data: NPSB has written hits of both sources', SRC.every(s => wHits('NPSB', s).length > 0));

const browser = await launch();
try {
  await check(browser, DESKTOP, 'desktop', {});
  await check(browser, DESKTOP, 'desktop', { questionSource: 'previous' });
  await check(browser, PHONE, 'phone', { questionSource: 'practice' });
  await check(browser, DESKTOP, 'desktop', { questionSource: 'previous', wQuestionSource: 'practice' });
  await check(browser, PHONE, 'phone', { questionSource: 'practice', wQuestionSource: 'both' });
} finally {
  await shutdown(browser);
}
process.exit(R.done('v4-src-search') ? 1 : 0);
