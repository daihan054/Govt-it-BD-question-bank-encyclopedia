import { LS_KEY, launch, newPage, noNativeDialogs, reporter, short, shutdown, wait } from './harness.mjs';
import {
  DESKTOP, PHONE, SITE_TITLE, contrast, count, dataJson, focusRing, h1Count, has, isDarkUi, issues, noHScroll, openV4, pathOf, tapTargets, textOf,
} from './v4-kit.mjs';

/* v4 Job Solutions (src/features/v4/jobs): the MCQ and written job lists (Newest / Oldest / Recently added kept in ?sort=,
   the text filter, the category and year filters (and exam taker) kept in ?cat=, ?year= and ?by=, whole-row links with counts and "Added" dates), the MCQ job page (practice, the count sheet, old
   names) and the written job page (reading mode with Memorized and its filter), each against the built
   data (the v3 twins now redirect to v4), on a phone (390) and a desktop (1280), light and dark; and the question-source
   settings: lists, counts, job pages and the exam pool hold only questions of the chosen source, or a clear empty state.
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
const examsOf = t => Number((String(t).match(/^(\d+) exams/) || [])[1]);
const same = (a, b, n = 12) => a.length > 0 && a.slice(0, n).join('\n') === b.slice(0, n).join('\n');
const checked = (p, id) => p.$eval(`[data-testid="${id}"]`, e => e.getAttribute('aria-checked')).catch(() => null);
const press = (p, id) => p.$eval(`[data-testid="${id}"]`, e => e.click());

/* the cut-over sends /v3/... to its /v4 twin, so the reference orders come straight from the built jobs.json, ordered
   as useJobList / useJobsView do: exam date (examDate in src/lib/dates.ts: dd.mm.yyyy, dd-mm-yy, "31 Jul 2026",
   "July 2026" or the last bare year outside brackets) newest first then name; Oldest first is the oldest date first,
   undated exams still last; Recently added is by "added" (newest first), ties kept in date order */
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
function dataTruth(kind) {
  const all = JOBS.filter(j => (kind === 'mcq' ? j.ids.length : (j.w || []).length)).sort(byDate(true));
  const date = all.map(j => j.name);
  const added = all.map((j, i) => [j, i]).sort((a, b) => (b[0].added || 0) - (a[0].added || 0) || a[1] - b[1]).map(([j]) => j.name);
  return { date, old: [...all].sort(byDate(false)).map(j => j.name), added, exams: all.length, undated: all.filter(j => !dateKey(j.name)).length };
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
  R.check(`${tag} list: exam count matches the built jobs.json`, n === truth.exams && n > 0 && n <= withKind, `${n} data ${truth.exams}`);
  R.check(`${tag} list: newest first, in exam-date order`, same(first, truth.date), short(first.slice(0, 3).join(' | ')));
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
  R.check(`${tag} list: Oldest first sets ?sort=old, oldest exam date first`, new URL(p.url()).searchParams.get('sort') === 'old' && same(old, truth.old), short(old.slice(0, 2).join(' | ')));
  if (truth.undated) R.check(`${tag} list: Oldest first does not open with an undated exam`, !!old[0] && !!dateKey(old[0]), old[0]);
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
  R.check(`${tag} list: Recently added, in jobs.json added order, the newest addition first`, same(added, truth.added) && !!top && (top.added || 0) === newest,
    short(added.slice(0, 3).join(' | ') + ' ## want ' + truth.added.slice(0, 3).join(' | '), 400));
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
  R.check(`${tag} list: the filter is kept in ?find=`, new URL(p.url()).searchParams.get('find') === word, p.url());
  await p.$eval('a[data-testid="job-row"]', a => a.click());
  await p.waitForFunction(k => decodeURIComponent(location.pathname).includes(`/v4/${k}/job/`), { timeout: 10000 }, kind).catch(() => {});
  await p.goBack();
  await p.waitForSelector('[data-testid="find"]', { timeout: 15000 }).catch(() => {});
  await wait(500);
  const kept = await p.$eval('[data-testid="find"]', e => e.value).catch(() => null);
  const back = await v4Rows(p);
  R.check(`${tag} list: Back from an exam page keeps the filter and its rows`, kept === word && same(back, hits), `${kept} ${back.length}/${hits.length}`);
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

/* the category, year and exam-taker filters: dropdowns; every choice's count is what choosing it gives, both together, the year headings, ?cat= and
   ?year= through a reload, Back and Clear filters, the empty state and an unknown value */
async function filters(browser, kind, size, truth) {
  const tag = `${size === PHONE ? 'phone' : 'desktop'} ${kind} filters`;
  const p = await newPage(browser, { seed: ['snapshot'], ...size });
  await openV4(p, `${kind}/jobs`);
  await v4Rows(p);
  const choices = async g => p.$$eval(`select[data-testid="${g}"] option`, (l, g) => l.map(e => ({ id: `${g}-${e.value || 'all'}`, on: e.selected, n: Number((e.textContent.match(/\((\d+)\)\s*$/) || [])[1]) })), g);
  const found = async () => Number(((await textOf(p, 'jobs-found')) || '').match(/^(\d+) of /)?.[1] ?? NaN);
  const q = k => new URL(p.url()).searchParams.get(k);
  /* id: <filter>-<choice>, as choices() names them */
  const go = async (id, k, v) => { const [, g, o] = id.match(/^(job-(?:cat|year|by))-(.+)$/); await p.select(`select[data-testid="${g}"]`, o === 'all' ? '' : o); await p.waitForFunction((a, b) => new URL(location.href).searchParams.get(a) === b, { timeout: 8000 }, k, v).catch(() => {}); await wait(300); };
  const sum = l => l.slice(1).reduce((a, x) => a + x.n, 0);
  R.check(`${tag}: the three filters are dropdowns with a name`, await p.$$eval('#v4-main select', l => l.map(e => e.getAttribute('aria-label')).join()) === 'Category,Year,Exam taker');
  const cats = await choices('job-cat'), years = await choices('job-year');
  R.check(`${tag}: "All" is on, its count and the sum of the others are every exam`, cats[0]?.on && years[0]?.on
    && [cats[0].n, years[0].n, sum(cats), sum(years)].every(n => n === truth.exams), [cats[0]?.n, sum(cats), years[0]?.n, sum(years), truth.exams].join(' / '));
  const wantYears = {};
  for (const n of truth.date) { const y = dateKey(n).slice(0, 4) || 'none'; wantYears[y] = (wantYears[y] || 0) + 1; }
  R.check(`${tag}: a choice per exam year with its count from jobs.json, newest first`, years.slice(1).map(y => `${y.id.replace('job-year-', '')}:${y.n}`).join()
    === Object.keys(wantYears).sort((a, b) => (a === 'none' ? 1 : b === 'none' ? -1 : b.localeCompare(a))).map(y => `${y}:${wantYears[y]}`).join(), short(years.map(y => y.n).join()));
  const top = dateKey(truth.date[0]).slice(0, 4);
  const head = await textOf(p, 'job-year-head');
  R.check(`${tag}: the list opens under its newest year's heading`, !!head && head.includes(top) && head.includes(`${wantYears[top]} exam`), String(head));
  R.check(`${tag}: rows name their category`, await has(p, 'job-cat-name'));

  const takers = await choices('job-by');
  const wantBy = {};
  for (const j of JOBS.filter(j => truth.date.includes(j.name))) wantBy[j.et || 'none'] = (wantBy[j.et || 'none'] || 0) + 1;
  R.check(`${tag}: a choice per exam taker with its count from jobs.json, "Not known" last`, takers[0].n === truth.exams && takers.at(-1).id === 'job-by-none'
    && takers.slice(1).every(t => wantBy[t.id.replace('job-by-', '')] === t.n) && takers.length - 1 === Object.keys(wantBy).length, short(takers.map(t => `${t.id}:${t.n}`).join()));
  await go('job-by-BUET', 'by', 'BUET');
  const byBuet = await v4Rows(p);
  R.check(`${tag}: an exam taker shows its exams`, await found() === wantBy.BUET && byBuet.length > 0 && byBuet.every(n => JOBS.find(j => j.name === n)?.et === 'BUET'), `${await found()} / ${wantBy.BUET}`);
  R.check(`${tag}: the other counts follow the exam taker`, (await choices('job-cat'))[0].n === wantBy.BUET && sum(await choices('job-year')) === wantBy.BUET);
  await go('job-by-all', 'by', null);
  const headTop = () => p.$eval('[data-testid="job-cat"]', e => Math.round(e.getBoundingClientRect().top)).catch(() => null);
  const seen = await headTop();
  R.check(`${tag}: clearing a filter does not scroll the page away from the filters`, seen !== null && seen >= 0 && seen < size.height, String(seen));
  R.check(`${tag}: "All exam takers" shows every exam again`, !q('by') && same(await v4Rows(p), truth.date));

  await go('job-cat-bank', 'cat', 'bank');
  const bank = cats.find(c => c.id === 'job-cat-bank');
  R.check(`${tag}: a category shows as many exams as its choice said`, await found() === bank.n && q('cat') === 'bank', `${await found()} / ${bank.n}`);
  const bankYears = await choices('job-year');
  R.check(`${tag}: the year counts follow the category`, bankYears[0].n === bank.n && sum(bankYears) === bank.n, `${bankYears[0].n} ${sum(bankYears)}`);
  const y = bankYears[1], yv = y.id.replace('job-year-', '');
  await go(y.id, 'year', yv);
  const both = await v4Rows(p);
  R.check(`${tag}: category and year together`, await found() === y.n && both.length > 0 && both.every(n => dateKey(n).startsWith(yv)), `${await found()} / ${y.n}`);
  R.check(`${tag}: one chosen year has no heading, one category no name on the rows`, !(await has(p, 'job-year-head')) && !(await has(p, 'job-cat-name')));
  R.check(`${tag}: no sideways scroll`, await noHScroll(p));
  const small = await tapTargets(p);
  R.check(`${tag}: tap targets are at least 44x44`, !small.length, small.join(', '));
  await p.reload({ waitUntil: 'domcontentloaded' });
  await p.waitForSelector('[data-testid="jobs-found"]', { timeout: 20000 }).catch(() => {});
  R.check(`${tag}: a reload keeps both filters`, await found() === y.n && (await choices('job-cat')).find(c => c.id === 'job-cat-bank')?.on === true);
  await v4Rows(p);
  await p.$eval('a[data-testid="job-row"]', a => a.click());
  await p.waitForFunction(k => decodeURIComponent(location.pathname).includes(`/v4/${k}/job/`), { timeout: 10000 }, kind).catch(() => {});
  await p.goBack();
  await p.waitForSelector('[data-testid="jobs-found"]', { timeout: 15000 }).catch(() => {});
  R.check(`${tag}: Back from an exam keeps both filters`, await found() === y.n && q('cat') === 'bank' && q('year') === yv, p.url());
  await press(p, 'jobs-clear');
  await p.waitForFunction(() => !location.search.includes('cat='), { timeout: 8000 }).catch(() => {});
  await wait(300);
  R.check(`${tag}: Clear filters shows every exam again`, !q('cat') && !q('year') && !(await has(p, 'jobs-found')) && same(await v4Rows(p), truth.date));

  await openV4(p, `${kind}/jobs?cat=ntrca&year=2007`);
  await p.waitForSelector('[data-testid="v4-empty"]', { timeout: 15000 }).catch(() => {});
  R.check(`${tag}: nothing in both filters shows the empty state, with both still on`, await has(p, 'v4-empty') && await found() === 0
    && (await choices('job-cat')).find(c => c.id === 'job-cat-ntrca')?.on === true && (await choices('job-year')).find(c => c.id === 'job-year-2007')?.on === true);
  await openV4(p, `${kind}/jobs?cat=nope&year=20x6&by=nobody`);
  R.check(`${tag}: an unknown filter value shows every exam`, same(await v4Rows(p), truth.date) && !(await has(p, 'jobs-found')));
  ok(`${tag}: no errors, failed requests or native dialogs`, p);
  await p.close();
}

/* the job list on desktop widths: it fills the content area, two exams on a line where there is room (left to right in
   list order), and nothing runs out of its row */
async function widths(browser, truth) {
  const p = await newPage(browser, { seed: ['snapshot'], ...DESKTOP });
  for (const width of [1024, 1280, 1525, 1920]) {
    await p.setViewport({ width, height: 860 });
    await openV4(p, 'mcq/jobs');
    await v4Rows(p);
    const m = await p.$$eval('a[data-testid="job-row"]', l => {
      const r = l.map(e => { const b = e.getBoundingClientRect(); return { t: Math.round(b.top), x: b.left, r: b.right, name: e.innerText.split('\n')[0].trim(),
        out: [...e.querySelectorAll('*')].some(c => c.getBoundingClientRect().right > b.right + 1) }; }).sort((a, b) => a.t - b.t || a.x - b.x);
      return { names: r.map(x => x.name), cols: r.filter(x => x.t === r[0].t).length, width: Math.max(...r.map(x => x.r)) - Math.min(...r.map(x => x.x)), out: r.filter(x => x.out).map(x => x.name) };
    }).catch(() => ({ names: [], cols: 0, width: 0, out: ['no rows'] }));
    const area = Math.min(1280, width - 248);
    R.check(`desktop ${width} list: the rows fill the content area`, m.width >= area - 60 && m.width <= area, `${Math.round(m.width)} of ${area}`);
    R.check(`desktop ${width} list: ${width < 1088 ? 'one exam' : 'two exams'} on a line, in list order`, m.cols === (width < 1088 ? 1 : 2) && same(m.names, truth.date), `${m.cols} ${short(m.names.slice(0, 3).join(' | '))}`);
    R.check(`desktop ${width} list: nothing runs out of a row, no sideways scroll`, !m.out.length && await noHScroll(p), short(m.out.slice(0, 3).join(' | ')));
  }
  ok('desktop widths: no errors', p);
  await p.close();
}

async function mcqJob(browser, size) {
  const tag = `${size === PHONE ? 'phone' : 'desktop'} mcq job`;
  const job = JOBS.filter(j => j.ids.length > 20).sort((a, b) => b.ids.length - a.ids.length)[0];
  const want = job.ids.length;
  const p = await newPage(browser, { seed: ['snapshot'], ...size });
  await openV4(p, `mcq/job/${encodeURIComponent(job.name)}`);
  await p.waitForSelector('[data-testid="q0"]', { timeout: 20000 }).catch(() => {});
  R.check(`${tag}: one H1, the exam name`, (await h1Count(p)) === 1 && (await textOf(p, 'v4-h1')) === job.name, String(await textOf(p, 'v4-h1')));
  const n = Number(((await textOf(p, 'job-intro')) || '').match(/^(\d+) question/)?.[1]);
  R.check(`${tag}: question count matches the built jobs.json`, n === want && n > 0, `${n} data ${want}`);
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
  const where = await p.$eval('[data-testid="asExam"]', e => (e.closest('[data-testid="v4-header"]') ? 'header'
    : e.closest('[data-testid="v4-sticky"]') ? 'sticky' : 'other')).catch(() => 'missing');
  R.check(`${tag}: "Take an exam with these" sits ${size === DESKTOP ? 'top right in the header' : 'in the sticky bottom bar'}`,
    where === (size === DESKTOP ? 'header' : 'sticky'), where);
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
  const want = job.w.length;
  const p = await newPage(browser, { seed: ['snapshot'], ...size });
  await openV4(p, `written/job/${job.name.split('/').map(encodeURIComponent).join('/')}`);
  await p.waitForSelector('[data-testid="wr-q0"]', { timeout: 20000 }).catch(() => {});
  R.check(`${tag}: one H1, the exam name`, (await h1Count(p)) === 1 && (await textOf(p, 'v4-h1')) === job.name, String(await textOf(p, 'v4-h1')));
  const n = Number(((await textOf(p, 'job-intro')) || '').match(/^(\d+) question/)?.[1]);
  R.check(`${tag}: question count matches the built jobs.json`, n === want && n > 0, `${n} data ${want}`);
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

/* the source settings (Profile > Settings): the expectations come from the built data, each question's source from
   ids.json (MCQ) and written/<topic>.json (written; the written source falls back to the MCQ one until it is set) */
const IDS = dataJson('ids.json');
const MSRC = new Map(IDS.mcq.map(([id, , s]) => [id, s ? 'practice' : 'previous']));
const WSRC = new Map(dataJson('index.json').written.topics.flatMap(t => dataJson(`written/${t.topic}.json`).map(q => [q.id, q.source === 'practice' ? 'practice' : 'previous'])));
const keep = (ids, map, src) => (ids || []).filter(id => map.has(id) && (src === 'both' || map.get(id) === src));
const shownJobs = (kind, src) => JOBS.map(j => ({ name: j.name, n: kind === 'mcq' ? keep(j.ids, MSRC, src).length : keep(j.w, WSRC, src).length })).filter(j => j.n > 0);

async function setSettings(p, patch) {
  await p.evaluate((k, patch) => {
    const s = JSON.parse(localStorage.getItem(k) || '{}');
    s.settings = { ...(s.settings || {}), ...patch };
    localStorage.setItem(k, JSON.stringify(s));
  }, LS_KEY, patch);
}

async function sources(browser) {
  const p = await newPage(browser, { seed: ['snapshot'], ...DESKTOP });
  await openV4(p, 'mcq/jobs');
  for (const [kind, key] of [['mcq', 'questionSource'], ['written', 'wQuestionSource']]) {
    for (const src of ['previous', 'practice']) {
      const tag = `source ${kind} "${src}"`;
      await setSettings(p, { questionSource: 'both', wQuestionSource: 'both', [key]: src });
      const want = shownJobs(kind, src);
      await openV4(p, `${kind}/jobs`);
      if (want.length) {
        const got = await v4Rows(p);
        const n = examsOf(await textOf(p, 'jobs-intro'));
        R.check(`${tag} list: exam count is the exams with questions of this source`, n === want.length, `${n} want ${want.length}`);
        const counts = await p.$$eval('a[data-testid="job-row"]', l => l.map(a => [a.innerText.split('\n')[0].trim(), Number.parseInt(a.querySelector('[data-testid="job-count"]').innerText, 10)]));
        const by = new Map(want.map(j => [j.name, j.n]));
        const bad = counts.filter(([name, c]) => by.get(name) !== c);
        R.check(`${tag} list: every row counts only questions of this source`, got.length > 0 && !bad.length, short(bad.slice(0, 3).join(' | ')));
        R.check(`${tag} list: no source empty state`, !(await has(p, 'jobs-src-empty')));
      } else {
        await p.waitForSelector('[data-testid="jobs-src-empty"]', { timeout: 20000 }).catch(() => {});
        R.check(`${tag} list: no rows, a source empty state that names the setting`, (await count(p, 'a[data-testid="job-row"]')) === 0
          && /source/i.test((await textOf(p, 'jobs-src-empty')) || '') && new RegExp(src, 'i').test((await textOf(p, 'jobs-src-empty')) || ''), String(await textOf(p, 'jobs-src-empty')));
        R.check(`${tag} list: the intro says 0 exams`, examsOf(await textOf(p, 'jobs-intro')) === 0, String(await textOf(p, 'jobs-intro')));
        R.check(`${tag} list: the empty state links to Profile settings`, /\/v4\/profile$/.test(await p.$eval('[data-testid="jobs-src-settings"]', a => a.getAttribute('href')).catch(() => '')));
      }
      const job = JOBS.filter(j => (kind === 'mcq' ? j.ids : j.w || []).length > 1).sort((a, b) => (kind === 'mcq' ? b.ids.length - a.ids.length : b.w.length - a.w.length))[0];
      const n = keep(kind === 'mcq' ? job.ids : job.w, kind === 'mcq' ? MSRC : WSRC, src).length;
      await openV4(p, `${kind}/job/${job.name.split('/').map(encodeURIComponent).join('/')}`);
      const first = kind === 'mcq' ? 'q0' : 'wr-q0';
      await p.waitForSelector(`[data-testid="${n ? first : 'jobs-src-empty'}"]`, { timeout: 20000 }).catch(() => {});
      if (n) {
        const shown = Number(((await textOf(p, 'job-intro')) || '').match(/^(\d+) question/)?.[1]);
        R.check(`${tag} job page: the count is the questions of this source`, shown === n, `${shown} want ${n}`);
      } else {
        R.check(`${tag} job page: no questions, no exam button, a source empty state`, !(await has(p, first)) && !(await has(p, 'asExam')) && await has(p, 'jobs-src-empty'));
      }
      ok(`${tag}: no errors`, p);
    }
  }
  await setSettings(p, { questionSource: 'previous', wQuestionSource: undefined });
  const mJob = JOBS.filter(j => j.ids.length > 20).sort((a, b) => b.ids.length - a.ids.length)[0];
  const pool = keep(mJob.ids, MSRC, 'previous');
  await openV4(p, `mcq/job/${encodeURIComponent(mJob.name)}`);
  await p.waitForSelector('[data-testid="q0"]', { timeout: 20000 }).catch(() => {});
  await press(p, 'asExam');
  await p.waitForSelector('[data-testid="v4-count"]', { visible: true, timeout: 8000 }).catch(() => {});
  const sheet = (await textOf(p, 'v4-count')) || '';
  const total = Number((sheet.match(/(\d+) questions? here/) || [])[1]);
  R.check('source "previous": the exam pool of a job draws only from its previous-year questions', total > 0 && total <= pool.length, `${total} / ${pool.length}`);
  await press(p, 'v4-count-cancel');
  await setSettings(p, { questionSource: 'practice', wQuestionSource: undefined });
  await openV4(p, 'written/jobs');
  const wPrac = shownJobs('written', 'practice').length;
  await p.waitForSelector(`[data-testid="${wPrac ? 'job-row' : 'jobs-src-empty'}"]`, { timeout: 20000 }).catch(() => {});
  R.check('source: an unset written source follows the MCQ one ("practice")', examsOf(await textOf(p, 'jobs-intro')) === wPrac, String(await textOf(p, 'jobs-intro')));
  ok('source: no errors', p);
  await p.close();
}

async function dark(browser) {
  const p = await newPage(browser, { seed: ['snapshot', 'dark'], ...PHONE });
  for (const path of ['mcq/jobs?sort=added', 'written/jobs']) {
    await openV4(p, path);
    await v4Rows(p);
    R.check(`dark ${path}: the page is dark`, await isDarkUi(p));
    const bad = await contrast(p, ['[data-testid="job-count"]', '[data-testid="job-added"]', '[data-testid="jobs-intro"]', '[data-testid="job-cat"]', '[data-testid="job-year"]', '[data-testid="job-by"]', '[data-testid="job-year-head"] [dir="auto"]', 'a[data-testid="job-row"] [dir="auto"]']);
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
    try { truth = dataTruth(kind); } catch (e) { R.check(`${kind}: jobs.json reference read`, false, short(e && e.stack || e, 300)); }
    if (truth) {
      for (const size of [PHONE, DESKTOP]) {
        try { await list(browser, kind, size, truth); } catch (e) { R.check(`${kind} list: ran to the end`, false, short(e && e.stack || e, 400)); }
      }
    }
  }
  await Promise.all(['mcq', 'written'].flatMap(kind => [PHONE, DESKTOP].map(size => filters(browser, kind, size, dataTruth(kind))
    .catch(e => R.check(`${kind} filters: ran to the end`, false, short(e && e.stack || e, 400))))));
  try { await widths(browser, dataTruth('mcq')); } catch (e) { R.check('list widths: ran to the end', false, short(e && e.stack || e, 400)); }
  for (const size of [PHONE, DESKTOP]) {
    for (const t of [mcqJob, wJob]) {
      try { await t(browser, size); } catch (e) { R.check(`${t.name}: ran to the end`, false, short(e && e.stack || e, 400)); }
    }
  }
  try { await dark(browser); } catch (e) { R.check('dark: ran to the end', false, short(e && e.stack || e, 400)); }
  try { await sources(browser); } catch (e) { R.check('sources: ran to the end', false, short(e && e.stack || e, 400)); }
} finally {
  await shutdown(browser);
}
process.exit(R.done('v4-jobs') ? 1 : 0);
