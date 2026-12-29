import { launch, newPage, noNativeDialogs, openNew, reporter, short, shutdown, wait } from './harness.mjs';
import {
  DESKTOP, PHONE, SITE_TITLE, contrast, count, dataJson, focusRing, h1Count, has, isDarkUi, issues, noHScroll, openV4, pathOf, tapTargets, textOf,
} from './v4-kit.mjs';

/* v4 Job Solutions (src/features/v4/jobs): the MCQ and written job lists (Newest / Oldest / Recently added kept in ?sort=,
   the text filter, whole-row links with counts and "Added" dates), the MCQ job page (practice, the count sheet, old
   names) and the written job page (reading mode with Memorized and its filter), each against its v3 twin and the built
   data, on a phone (390) and a desktop (1280), light and dark.
   Run: SITE_DIR=<build> PORT=8825 node tests/v4-jobs.mjs */

const R = reporter();
const JOBS = dataJson('jobs.json');
const ok = (name, page, extra = []) => R.check(name, !issues(page).length && !extra.length && noNativeDialogs(page), short([...issues(page), ...extra].join(' | '), 300));
const K = { mcq: 'MCQ', written: 'Written' };

const rows = async (p, sel) => {
  await p.waitForSelector(sel, { timeout: 20000 }).catch(() => {});
  await wait(300);
  return p.$$eval(sel, l => l.map(a => [a.getBoundingClientRect().top, a.innerText.split('\n')[0].trim()])
    .filter(([, t]) => t).sort((x, y) => x[0] - y[0]).map(([, t]) => t));
};
const v4Rows = p => rows(p, 'a[data-testid="job-row"]');
const v3Rows = p => rows(p, '[data-testid="job-row"] a[href]');
const examsOf = t => Number((String(t).match(/^(\d+) exams/) || [])[1]);
const same = (a, b, n = 12) => a.length > 0 && a.slice(0, n).join('\n') === b.slice(0, n).join('\n');
const checked = (p, id) => p.$eval(`[data-testid="${id}"]`, e => e.getAttribute('aria-checked')).catch(() => null);
const press = (p, id) => p.$eval(`[data-testid="${id}"]`, e => e.click());

async function v3Truth(browser, kind) {
  const p = await newPage(browser, { seed: ['snapshot'], ...DESKTOP });
  const out = {};
  for (const sort of ['date', 'old', 'added']) {
    await openNew(p, `v3/${kind}/jobs${sort === 'date' ? '' : '?sort=' + sort}`);
    out[sort] = await v3Rows(p);
  }
  const intro = await p.evaluate(() => (document.body.innerText.match(/(\d+) exams, /) || [])[1]);
  out.exams = Number(intro);
  await p.close();
  return out;
}

async function list(browser, kind, size, truth) {
  const tag = `${size === PHONE ? 'phone' : 'desktop'} ${kind}`;
  const p = await newPage(browser, { seed: ['snapshot'], ...size });
  await openV4(p, `${kind}/jobs`);
  const first = await v4Rows(p);
  R.check(`${tag} list: one H1 "${K[kind]} Job Solutions"`, (await h1Count(p)) === 1 && (await textOf(p, 'v4-h1')) === `${K[kind]} Job Solutions`, String(await textOf(p, 'v4-h1')));
  R.check(`${tag} list: document title`, (await p.title()) === `${K[kind]} Job Solutions · ${SITE_TITLE}`, await p.title());
  const n = examsOf(await textOf(p, 'jobs-intro'));
  const withKind = JOBS.filter(j => (kind === 'mcq' ? j.ids.length : (j.w || []).length)).length;
  R.check(`${tag} list: exam count matches v3 and the built jobs.json`, n === truth.exams && n > 0 && n <= withKind, `${n} v3 ${truth.exams} data ${withKind}`);
  R.check(`${tag} list: newest first, same order as v3`, same(first, truth.date), short(first.slice(0, 3).join(' | ')));
  const counts = await p.$$eval('[data-testid="job-count"]', l => l.map(e => e.innerText.trim()));
  const re = kind === 'mcq' ? /^[1-9]\d* MCQ$/ : /^[1-9]\d* written$/;
  R.check(`${tag} list: every row shows its ${kind} count`, counts.length > 0 && counts.every(c => re.test(c)), short(counts.slice(0, 4).join(',')));
  const firstJob = JOBS.find(j => j.name === first[0]);
  const want = firstJob ? (kind === 'mcq' ? firstJob.ids.length : firstJob.w.length) : -1;
  R.check(`${tag} list: the first row's count is at most its jobs.json count`, firstJob && Number.parseInt(counts[0], 10) <= want, `${counts[0]} / ${want}`);
  R.check(`${tag} list: Newest first is the checked sort`, (await checked(p, 'sort-date')) === 'true');
  R.check(`${tag} list: no sideways scroll`, await noHScroll(p));
  const small = await tapTargets(p);
  R.check(`${tag} list: tap targets are at least 44x44`, !small.length, small.join(', '));
  const rowH = await p.$eval('a[data-testid="job-row"]', e => e.getBoundingClientRect().height);
  R.check(`${tag} list: the whole row is the link (>= 56 px)`, rowH >= 56, String(rowH));

  await press(p, 'sort-old');
  await p.waitForFunction(() => location.search.includes('sort=old'), { timeout: 8000 }).catch(() => {});
  await wait(400);
  const old = await v4Rows(p);
  R.check(`${tag} list: Oldest first sets ?sort=old, same order as v3`, new URL(p.url()).searchParams.get('sort') === 'old' && same(old, truth.old), short(old.slice(0, 2).join(' | ')));
  await p.reload({ waitUntil: 'domcontentloaded' });
  await p.waitForSelector('[data-testid="v4-shell"]', { timeout: 20000 });
  const again = await v4Rows(p);
  R.check(`${tag} list: ?sort=old survives a reload`, (await checked(p, 'sort-old')) === 'true' && same(again, truth.old));

  await press(p, 'sort-added');
  await p.waitForFunction(() => location.search.includes('sort=added'), { timeout: 8000 }).catch(() => {});
  await wait(400);
  const added = await v4Rows(p);
  const newest = Math.max(...JOBS.filter(j => added.includes(j.name) || truth.added.includes(j.name)).map(j => j.added || 0));
  const top = JOBS.find(j => j.name === added[0]);
  R.check(`${tag} list: Recently added, same order as v3, the newest addition first`, same(added, truth.added) && !!top && (top.added || 0) === newest,
    short(added.slice(0, 3).join(' | ') + ' ## v3 ' + truth.added.slice(0, 3).join(' | '), 400));
  const dates = await p.$$eval('[data-testid="job-added"]', l => l.map(e => e.innerText.trim()));
  R.check(`${tag} list: rows show "Added dd.mm.yyyy"`, dates.length > 0 && dates.every(d => /^Added \d\d\.\d\d\.\d{4}$/.test(d)), short(dates.slice(0, 2).join(',')));
  await press(p, 'sort-date');
  await p.waitForFunction(() => !location.search.includes('sort='), { timeout: 8000 }).catch(() => {});
  await wait(300);
  R.check(`${tag} list: Newest first drops ?sort`, !new URL(p.url()).searchParams.get('sort') && !(await has(p, 'job-added')));

  const word = first[0].split(/\s+/).find(w => w.length > 3) || first[0].split(/\s+/)[0];
  await p.type('[data-testid="find"]', word);
  await wait(500);
  const hits = await v4Rows(p);
  R.check(`${tag} list: the filter keeps only matching exams`, hits.length > 0 && hits.every(h => h.toLowerCase().includes(word.toLowerCase())), word);
  if (await has(p, 'find-clear')) await press(p, 'find-clear');
  else await p.$eval('[data-testid="find"]', e => { e.value = ''; });
  await wait(300);
  await p.type('[data-testid="find"]', 'zzqqxx no such exam');
  await wait(400);
  R.check(`${tag} list: no match shows the empty state`, (await count(p, 'a[data-testid="job-row"]')) === 0 && await has(p, 'v4-empty'));
  await p.evaluate(() => document.activeElement && document.activeElement.blur());

  if (size === DESKTOP) {
    const misses = await focusRing(p, 10);
    R.check(`${tag} list: keyboard focus shows a ring`, !misses.length, misses.join(', '));
  }
  await openV4(p, `${kind}/jobs`);
  await v4Rows(p);
  await p.$eval('a[data-testid="job-row"]', a => a.click());
  await p.waitForFunction(k => decodeURIComponent(location.pathname).includes(`/v4/${k}/job/`), { timeout: 10000 }, kind).catch(() => {});
  R.check(`${tag} list: a row opens /v4/${kind}/job/<name>`, pathOf(p) === `/v4/${kind}/job/${first[0]}`, pathOf(p));
  ok(`${tag} list: no errors, failed requests or native dialogs`, p);
  await p.close();
}

async function v3JobIntro(browser, kind, name) {
  const p = await newPage(browser, { seed: ['snapshot'], ...DESKTOP });
  await openNew(p, `v3/${kind}/job/${encodeURIComponent(name)}`);
  await p.waitForSelector(kind === 'mcq' ? '[data-testid="q0"]' : '[data-testid="wr-q0"]', { timeout: 20000 }).catch(() => {});
  await wait(300);
  const n = await p.evaluate(() => Number((document.body.innerText.match(/(\d+) questions?/) || [])[1]));
  await p.close();
  return n;
}

async function mcqJob(browser, size) {
  const tag = `${size === PHONE ? 'phone' : 'desktop'} mcq job`;
  const job = JOBS.filter(j => j.ids.length > 20).sort((a, b) => b.ids.length - a.ids.length)[0];
  const want = await v3JobIntro(browser, 'mcq', job.name);
  const p = await newPage(browser, { seed: ['snapshot'], ...size });
  await openV4(p, `mcq/job/${encodeURIComponent(job.name)}`);
  await p.waitForSelector('[data-testid="q0"]', { timeout: 20000 }).catch(() => {});
  R.check(`${tag}: one H1, the exam name`, (await h1Count(p)) === 1 && (await textOf(p, 'v4-h1')) === job.name, String(await textOf(p, 'v4-h1')));
  const n = Number(((await textOf(p, 'job-intro')) || '').match(/^(\d+) question/)?.[1]);
  R.check(`${tag}: question count matches v3 and is at most the jobs.json count`, n === want && n > 0 && n <= job.ids.length, `${n} v3 ${want} data ${job.ids.length}`);
  R.check(`${tag}: 20 questions a page`, (await count(p, '[data-testid^="q"][data-testid$="-opt0"]')) === Math.min(20, n));
  R.check(`${tag}: no sideways scroll`, await noHScroll(p));
  const small = await tapTargets(p);
  R.check(`${tag}: tap targets are at least 44x44`, !small.length, small.join(', '));
  await press(p, 'q0-opt0');
  await wait(400);
  const states = await p.$$eval('[data-testid^="q0-opt"]', l => l.map(e => e.getAttribute('data-state')));
  R.check(`${tag}: picking an option shows the right answer at once`, states.includes('right'), states.join(','));
  const store = await p.evaluate(() => localStorage.getItem('livemcq-state-v1') || '');
  R.check(`${tag}: the practice answer is saved`, store.includes('practice'));
  if (n > 20) {
    await press(p, 'next');
    await wait(400);
    R.check(`${tag}: Next shows page 2`, ((await textOf(p, 'pageno')) || '').startsWith('Page 2 of'), String(await textOf(p, 'pageno')));
  }
  await press(p, 'asExam');
  await p.waitForSelector('[data-testid="v4-count"]', { visible: true, timeout: 8000 }).catch(() => {});
  R.check(`${tag}: "Take an exam with these" asks how many first`, await has(p, 'v4-count-ok'));
  if (size === DESKTOP) {
    await press(p, 'v4-count-ok');
    await p.waitForFunction(() => location.pathname.endsWith('/v4/exam'), { timeout: 10000 }).catch(() => {});
    const run = await p.evaluate(() => localStorage.getItem('livemcq-running'));
    R.check(`${tag}: Start opens /v4/exam with an exam of this job (no subtopic scope)`, pathOf(p) === '/v4/exam' && !!run && run.includes(JSON.stringify(job.name).slice(1, -1).slice(0, 20)),
      pathOf(p));
  } else {
    await press(p, 'v4-count-cancel');
    await wait(300);
  }
  ok(`${tag}: no errors, failed requests or native dialogs`, p);

  const aka = JOBS.find(j => j.aka && j.aka.length && j.ids.length);
  if (aka) {
    await openV4(p, `mcq/job/${encodeURIComponent(aka.aka[0])}`);
    await p.waitForSelector('[data-testid="q0"]', { timeout: 20000 }).catch(() => {});
    R.check(`${tag}: an old name opens the exam under its current name`, (await textOf(p, 'v4-h1')) === aka.name && await has(p, 'q0'), String(await textOf(p, 'v4-h1')));
  }
  const odd = JOBS.find(j => j.ids.length && /[/&]/.test(j.name));
  if (odd) {
    await openV4(p, `mcq/job/${odd.name.split('/').map(encodeURIComponent).join('/')}`);
    await p.waitForSelector('[data-testid="q0"]', { timeout: 20000 }).catch(() => {});
    R.check(`${tag}: a name with / or & opens`, (await textOf(p, 'v4-h1')) === odd.name && await has(p, 'q0'), String(await textOf(p, 'v4-h1')));
  }
  ok(`${tag}: old and odd names, no errors`, p);
  await p.close();
}

async function wJob(browser, size) {
  const tag = `${size === PHONE ? 'phone' : 'desktop'} written job`;
  const job = JOBS.filter(j => (j.w || []).length > 1).sort((a, b) => b.w.length - a.w.length)[0];
  const want = await v3JobIntro(browser, 'written', job.name);
  const p = await newPage(browser, { seed: ['snapshot'], ...size });
  await openV4(p, `written/job/${job.name.split('/').map(encodeURIComponent).join('/')}`);
  await p.waitForSelector('[data-testid="wr-q0"]', { timeout: 20000 }).catch(() => {});
  R.check(`${tag}: one H1, the exam name`, (await h1Count(p)) === 1 && (await textOf(p, 'v4-h1')) === job.name, String(await textOf(p, 'v4-h1')));
  const n = Number(((await textOf(p, 'job-intro')) || '').match(/^(\d+) question/)?.[1]);
  R.check(`${tag}: question count matches v3 and jobs.json`, n === want && n > 0 && n <= job.w.length, `${n} v3 ${want} data ${job.w.length}`);
  const memo0 = (await textOf(p, 'memo-count')) || '';
  const m = memo0.match(/^(\d+) \/ (\d+) memorized/);
  R.check(`${tag}: the memorized tally counts every question`, !!m && Number(m[2]) === n, memo0);
  R.check(`${tag}: questions carry their subject tag`, (await p.$eval('[data-testid="wr-q0"]', e => e.innerText).catch(() => '')).length > 0);
  R.check(`${tag}: no sideways scroll`, await noHScroll(p));
  const small = await tapTargets(p);
  R.check(`${tag}: tap targets are at least 44x44`, !small.length, small.join(', '));

  await press(p, 'wr-ans0-head');
  await p.waitForSelector('[data-testid="wr-model0"]', { timeout: 15000 }).catch(() => {});
  await p.waitForFunction(() => { const e = document.querySelector('[data-testid="wr-model0"]'); return e && !/Loading/.test(e.innerText) && e.innerText.trim().length > 5; }, { timeout: 15000 }).catch(() => {});
  R.check(`${tag}: Answer opens the model answer`, ((await textOf(p, 'wr-model0')) || '').trim().length > 5);

  const was = await checked(p, 'wr-memo0');
  await press(p, 'wr-memo0');
  await wait(400);
  const after = ((await textOf(p, 'memo-count')) || '').match(/^(\d+) \//);
  R.check(`${tag}: Memorized is a switch and the tally follows`, (await checked(p, 'wr-memo0')) !== was && !!after && Number(after[1]) === Number(m[1]) + (was === 'true' ? -1 : 1),
    `${was} -> ${await checked(p, 'wr-memo0')} ${await textOf(p, 'memo-count')}`);
  R.check(`${tag}: a memorized card gets the green edge`, await p.$eval('[data-testid="wr-q0"]', e => parseFloat(getComputedStyle(e).borderLeftWidth) >= 4));
  await press(p, 'memo-left');
  await wait(400);
  R.check(`${tag}: "Not memorized yet" hides memorized questions`, (await checked(p, 'memo-left')) === 'true'
    && (await p.$$eval('[data-testid^="wr-memo"][role="switch"]', l => l.every(e => e.getAttribute('aria-checked') !== 'true'))));
  const before = await count(p, '[data-testid^="wr-q"]');
  if (before) {
    await press(p, 'wr-memo0');
    await wait(400);
    R.check(`${tag}: marking under the filter keeps the page (no jump)`, (await count(p, '[data-testid^="wr-q"]')) === before);
    await press(p, 'wr-memo0');
    await wait(300);
  }
  await press(p, 'memo-all');
  await wait(300);
  await press(p, 'wr-memo0');
  await wait(300);
  if (size === DESKTOP) {
    const misses = await focusRing(p, 10);
    R.check(`${tag}: keyboard focus shows a ring`, !misses.length, misses.join(', '));
  }
  ok(`${tag}: no errors, failed requests or native dialogs`, p);
  await p.close();
}

async function dark(browser) {
  const p = await newPage(browser, { seed: ['snapshot', 'dark'], ...PHONE });
  for (const path of ['mcq/jobs?sort=added', 'written/jobs']) {
    await openV4(p, path);
    await v4Rows(p);
    R.check(`dark ${path}: the page is dark`, await isDarkUi(p));
    const bad = await contrast(p, ['[data-testid="job-count"]', '[data-testid="job-added"]', '[data-testid="jobs-intro"]', 'a[data-testid="job-row"] [dir="auto"]']);
    R.check(`dark ${path}: text passes AA`, !bad.length, bad.join(' ; '));
  }
  const job = JOBS.find(j => (j.w || []).length > 1);
  await openV4(p, `written/job/${job.name.split('/').map(encodeURIComponent).join('/')}`);
  await p.waitForSelector('[data-testid="wr-q0"]', { timeout: 20000 }).catch(() => {});
  const bad = await contrast(p, ['[data-testid="memo-count"]', '[data-testid="job-intro"]', '[data-testid="wr-q0"] [dir="auto"]']);
  R.check('dark written job: text passes AA', await isDarkUi(p) && !bad.length, bad.join(' ; '));
  ok('dark: no errors', p);
  await p.close();
}

const browser = await launch();
try {
  for (const kind of ['mcq', 'written']) {
    let truth = null;
    try { truth = await v3Truth(browser, kind); } catch (e) { R.check(`${kind}: v3 reference read`, false, short(e && e.stack || e, 300)); }
    if (truth) {
      for (const size of [PHONE, DESKTOP]) {
        try { await list(browser, kind, size, truth); } catch (e) { R.check(`${kind} list: ran to the end`, false, short(e && e.stack || e, 400)); }
      }
    }
  }
  for (const size of [PHONE, DESKTOP]) {
    for (const t of [mcqJob, wJob]) {
      try { await t(browser, size); } catch (e) { R.check(`${t.name}: ran to the end`, false, short(e && e.stack || e, 400)); }
    }
  }
  try { await dark(browser); } catch (e) { R.check('dark: ran to the end', false, short(e && e.stack || e, 400)); }
} finally {
  await shutdown(browser);
}
process.exit(R.done('v4-jobs') ? 1 : 0);
