import { APP_URL, LS_KEY, launch, newPage, noNativeDialogs, readState, reporter, short, shutdown, wait } from './harness.mjs';
import { DESKTOP, PHONE, dataJson, has, issues, openV4, textOf } from './v4-kit.mjs';

/* v4 account area fixes: Smart Search matches Bengali however it was typed (NFC), a data file that cannot load gives an
   error with a retry (Search, Profile stats, Weakness Analyzer) instead of a dead button or an endless skeleton, Skip on
   the last written hit finishes the list, the Settings form reads Bengali digits and keeps marks and target sane, and
   saving the profile name unchanged keeps no name (so the Google name shows after a later sign-in).
   Run: SITE_DIR=<build> PORT=8907 node tests/v4-account.mjs */

const R = reporter();
const SEARCH = dataJson('search.json');
const POOL = dataJson('pool.json');
const fold = s => s.normalize('NFC').replace(/[\u200c\u200d]/g, '').toLowerCase();
const hitsOf = word => {
  const w = fold(word);
  return { mcq: SEARCH.mcq.filter(r => fold(r[3]).includes(w)).length, written: SEARCH.written.filter(r => fold(r[2]).includes(w)).length };
};

const EMPTY = { results: [], practice: [], written: [], writtenResults: [], drafts: {}, bookmarks: [], settings: {}, course: {} };
const C = 'c-programming', OPS = 'Operators & Expressions';
const OPS_IDS = [...POOL[C][OPS][0], ...POOL[C][OPS][1]].slice(0, 6);
const WEAK = {
  ...EMPTY,
  results: [{
    exam_id: 'custom', exam_title: 'x', submitted_at: new Date(Date.UTC(2026, 11, 1, 10)).toISOString(), time_used_sec: 60, time_limit_sec: 600,
    auto_submitted: false, marks: { correct: 1, wrong: -0.25 }, score: 0, max_score: 6, correct: 0, wrong: 6, skipped: 0, file: 'acct_1.json',
    answers: OPS_IDS.map((id, i) => ({ id, n: i + 1, topic: C, chosen: 1, correct_idx: 0, status: 'wrong' })), scope: { topic: C, sub: OPS },
  }],
  written: [{ id: SEARCH.written[0][0], grade: 'no', at: new Date(Date.UTC(2026, 11, 2, 10)).toISOString(), exam: `ws:${encodeURIComponent(SEARCH.written[0][1])}:*` }],
};

/* a page with this progress; requests for block.files fail while block.on is true, and wait in block.held while block.hold is */
async function page(browser, vp, st = EMPTY, block = null) {
  const p = await newPage(browser, vp);
  await p.evaluateOnNewDocument((k, v) => {
    try {
      if (!sessionStorage.getItem('__acct')) {
        sessionStorage.setItem('__acct', '1');
        localStorage.setItem(k, v);
      }
    } catch { /* storage blocked */ }
  }, LS_KEY, JSON.stringify(st));
  if (block) {
    await p.setRequestInterception(true);
    p.on('request', r => {
      const path = new URL(r.url()).pathname;
      if (block.on && block.files.some(f => path.endsWith('/data/' + f))) r.abort();
      else if (block.hold && block.files.some(f => path.endsWith('/data/' + f))) block.held.push(r);
      else r.continue();
    });
  }
  return p;
}

const click = (p, sel) => p.$eval(sel, e => { e.scrollIntoView({ block: 'center' }); e.click(); }).catch(() => {});
async function typeInto(p, id, text) {
  await p.$eval(`[data-testid="${id}"]`, e => { e.scrollIntoView({ block: 'center' }); e.focus(); e.select(); });
  await p.keyboard.press('Backspace');
  await p.keyboard.type(text);
}
const searchFor = async (p, text, kind = 'mcq') => {
  await p.$eval('input', e => { e.focus(); e.select(); });
  await p.keyboard.press('Backspace');
  await p.keyboard.type(text);
  await click(p, `[data-testid="kind-${kind}"]`);
  await click(p, '[data-testid="go"]');
};
const sumIs = (p, want) => p.waitForFunction(w => (document.querySelector('[data-testid="search-sum"]') || {}).innerText === w, { timeout: 15000 }, want)
  .then(() => true, () => false);

async function searchBengali(browser, vp, tag) {
  const p = await page(browser, vp);
  await openV4(p, 'search');
  /* সময় with য় as one code point (U+09DF) and as য + nukta (U+09AF U+09BC): the same word, the same hits */
  const one = '\u09b8\u09ae\u09df', two = '\u09b8\u09ae\u09af\u09bc';
  const want = hitsOf(two);
  const raw = SEARCH.mcq.filter(r => r[3].toLowerCase().includes(one)).length;
  R.check(`${tag} search: the data spells the word both ways (the test means something)`, raw > 0 && raw < want.mcq, `${raw} of ${want.mcq}`);
  const line = `${want.mcq} MCQ · ${want.written} written`;
  await searchFor(p, one);
  R.check(`${tag} search: য় typed as one code point finds every spelling`, await sumIs(p, line), `${await textOf(p, 'search-sum')} want ${line}`);
  await searchFor(p, two);
  R.check(`${tag} search: য় typed as য + nukta finds the same`, await sumIs(p, line), `${await textOf(p, 'search-sum')} want ${line}`);
  R.check(`${tag} search: no errors`, !issues(p).length && noNativeDialogs(p), short(issues(p).join(' | '), 300));
  await p.close();
}

async function searchSkipLast(browser, vp, tag) {
  /* a word with exactly one written hit: Skip on it finishes the list */
  const words = new Map();
  SEARCH.written.forEach(r => new Set(fold(r[2]).split(/[^a-z]+/).filter(w => w.length > 6)).forEach(w => words.set(w, (words.get(w) || 0) + 1)));
  const word = [...words].find(([w, n]) => n === 1 && hitsOf(w).written === 1)?.[0];
  const p = await page(browser, vp);
  await openV4(p, 'search');
  await searchFor(p, word, 'written');
  await p.waitForSelector('[data-testid="skip"]', { timeout: 15000 }).catch(() => {});
  R.check(`${tag} search: one written hit for "${word}"`, ((await textOf(p, 'search-wprog')) || '').includes('1 / 1'), await textOf(p, 'search-wprog'));
  await click(p, '[data-testid="skip"]');
  await p.waitForSelector('[data-testid="search-finished"]', { timeout: 5000 }).catch(() => {});
  R.check(`${tag} search: Skip on the last written hit finishes the list`, await has(p, 'search-finished'));
  await p.close();
}

async function searchFails(browser, vp, tag) {
  const block = { on: true, files: ['search.json'] };
  const p = await page(browser, vp, EMPTY, block);
  await openV4(p, 'search');
  await searchFor(p, 'subnet');
  await p.waitForSelector('[data-testid="search-error"]', { timeout: 15000 }).catch(() => {});
  R.check(`${tag} search: search.json fails -> an error with a retry, not a dead Search button`, await has(p, 'search-error-retry'));
  block.on = false;
  await click(p, '[data-testid="search-error-retry"]');
  const want = hitsOf('subnet');
  R.check(`${tag} search: Try again loads it and shows the hits`, await sumIs(p, `${want.mcq} MCQ · ${want.written} written`), await textOf(p, 'search-sum'));
  R.check(`${tag} search: the error is gone`, !(await has(p, 'search-error')));
  await p.close();

  const held = { on: false, hold: true, held: [], files: ['search.json'] };
  const slow = await page(browser, vp, EMPTY, held);
  await slow.goto(APP_URL + '/v4/search', { waitUntil: 'domcontentloaded' });
  await slow.waitForSelector('[data-testid="search-scope"]', { timeout: 20000 });
  await wait(500);
  await searchFor(slow, 'subnet');
  await wait(300);
  R.check(`${tag} search: while search.json is still loading, Search shows a loading card`, await has(slow, 'search-pending'));
  held.hold = false;
  held.held.forEach(r => r.continue().catch(() => {}));
  R.check(`${tag} search: then the hits`, await sumIs(slow, `${want.mcq} MCQ · ${want.written} written`), await textOf(slow, 'search-sum'));
  R.check(`${tag} search: the loading card goes`, !(await has(slow, 'search-pending')));
  await slow.close();
}

async function profileFails(browser, vp, tag) {
  const block = { on: true, files: ['ids.json'] };
  const p = await page(browser, vp, EMPTY, block);
  await openV4(p, 'profile');
  await p.waitForSelector('[data-testid="profile-stats-error"]', { timeout: 15000 }).catch(() => {});
  R.check(`${tag} profile: ids.json fails -> the stats show an error with a retry, not an endless skeleton`, await has(p, 'profile-stats-error-retry'));
  block.on = false;
  await click(p, '[data-testid="profile-stats-error-retry"]');
  await p.waitForSelector('[data-testid="stat-value"]', { timeout: 15000 }).catch(() => {});
  R.check(`${tag} profile: Try again shows the 12 stats`, (await p.$$('[data-testid="stat-value"]')).length === 12);
  await p.close();
}

async function weakFails(browser, vp, tag) {
  for (const [kind, file] of [['mcq', 'pool.json'], ['written', 'ids.json']]) {
    const block = { on: true, files: [file] };
    const p = await page(browser, vp, WEAK, block);
    await openV4(p, `weak/${kind}`);
    await p.waitForSelector('[data-testid="weak-error"]', { timeout: 15000 }).catch(() => {});
    R.check(`${tag} weak ${kind}: ${file} fails -> an error with a retry, not an endless loading card`, await has(p, 'weak-error-retry'));
    block.on = false;
    await click(p, '[data-testid="weak-error-retry"]');
    await p.waitForSelector('[data-testid="weak-row"], [data-testid="weak-few"], [data-testid="weak-none"]', { timeout: 15000 }).catch(() => {});
    R.check(`${tag} weak ${kind}: Try again shows the report`, !(await has(p, 'weak-error')) && !(await has(p, 'weak-loading'))
      && ((await has(p, 'weak-row')) || (await has(p, 'weak-few')) || (await has(p, 'weak-none'))));
    await p.close();
  }
}

async function settings(browser, vp, tag) {
  const p = await page(browser, vp);
  await openV4(p, 'profile');
  await p.evaluate(() => { window.__noReload = 1; });
  await click(p, '[data-testid="me-settings"]');
  await p.waitForSelector('[data-testid="set-save"]', { timeout: 15000 });
  await wait(400);
  R.check(`${tag} settings: the note does not promise a page reload`, !(await p.$eval('[data-testid="set-mcq"]', e => e.innerText)).includes('reload'));
  await typeInto(p, 'set-correct', '-2');
  await typeInto(p, 'set-wrong', '\u09e6.\u09eb');
  await typeInto(p, 'set-cut', '150');
  await typeInto(p, 'set-pqs', '\u09ec\u09e6');
  await typeInto(p, 'set-wmin', '\u09e7\u09eb');
  await click(p, '[data-testid="set-save"]');
  await wait(800);
  const s = JSON.parse(await readState(p)).settings;
  R.check(`${tag} settings: Bengali digits are read (0.5 cut, 60 s, 15 min)`, s.wrong === 0.5 && s.perQSec === 60 && s.wMinPerQ === 15, JSON.stringify(s));
  R.check(`${tag} settings: marks per correct answer stay positive, target at most 100 %`, s.correct === 2 && s.cut === 100, JSON.stringify(s));
  R.check(`${tag} settings: saved without a reload`, await p.evaluate(() => window.__noReload === 1));
  R.check(`${tag} settings: no errors`, !issues(p).length && noNativeDialogs(p), short(issues(p).join(' | '), 300));
  await p.close();
}

async function profileName(browser, vp, tag) {
  const p = await page(browser, vp);
  await openV4(p, 'profile');
  const shown = await p.$eval('[data-testid="pname"]', e => e.value);
  await click(p, '[data-testid="psave"]');
  await wait(500);
  const s1 = JSON.parse(await readState(p)).settings;
  R.check(`${tag} profile: saving the shown "${shown}" unchanged keeps no name`, !s1.profileName, JSON.stringify(s1));
  await typeInto(p, 'pname', 'Rahim');
  await click(p, '[data-testid="psave"]');
  await wait(500);
  R.check(`${tag} profile: a typed name is saved`, JSON.parse(await readState(p)).settings.profileName === 'Rahim');
  await p.close();
}

const browser = await launch();
try {
  for (const [vp, tag] of [[PHONE, 'phone'], [DESKTOP, 'desktop']]) {
    await searchBengali(browser, vp, tag);
    await settings(browser, vp, tag);
  }
  await searchSkipLast(browser, DESKTOP, 'desktop');
  await searchFails(browser, PHONE, 'phone');
  await profileFails(browser, DESKTOP, 'desktop');
  await weakFails(browser, PHONE, 'phone');
  await profileName(browser, DESKTOP, 'desktop');
} finally {
  await shutdown(browser);
}
process.exit(R.done('v4-account') ? 1 : 0);
