import { SNAPSHOT, clearIssues, launch, liveDoc, liveJob, liveMcq, newPage, reporter, short, shutdown, siteData, wait } from './harness.mjs';
import { issues, openV4, pathOf } from './v4-kit.mjs';

/* The desktop widths: the main v4 pages in windows of 1024, 1280, 1525 and 1920 px. On each page and width: (1) nothing
   scrolls sideways, (2) nothing sticks out of its card, (3) the content fills the room beside the side navigation, up to
   the page width. Each page is loaded once and its tab is then resized; TABS pages run at a time.
   Run: SITE_DIR=<build> PORT=8840 node tests/v4-width.mjs   (--page=result,home runs only the pages with these names) */

const R = reporter();
const WIDTHS = [1024, 1280, 1525, 1920];
const HEIGHT = 860;
const TABS = 4;
/* the least width of the content: the room less the gutters, up to nearly the page width (src/features/v4/kit/tokens.ts WIDTH) */
const GUTTERS = 60, READ = 1060, DOC = 840;

const enc = encodeURIComponent;
const id = s => `[data-testid="${s}"]`;
const jobPath = name => name.split('/').map(enc).join('/');

function pages() {
  const snap = JSON.parse(SNAPSHOT);
  const newest = l => l.slice().sort((a, b) => (a.submitted_at < b.submitted_at ? 1 : -1))[0];
  const mcq = liveMcq('c-programming', 'Pointers & Memory Allocation');
  /* a written subject with a named subtopic that has previous-year questions */
  const wSub = t => (t.subs || []).find(s => s.sub && !s.sub.includes('/') && (Array.isArray(s.n) ? s.n[0] : s.n) > 0);
  const wTopics = siteData('index').written.topics.filter(wSub);
  const wt = wTopics.find(t => t.topic === 'database') || wTopics[0];
  const w = `${enc(wt.topic)}/${enc(wSub(wt).sub)}`;
  const note = liveDoc('hn', '4615d0605248', 'topic');
  const m = `${enc(mcq.topic)}/${enc(mcq.sub)}`;
  const list = [
    ['home', '', id('v4-home')],
    ['mcq care subjects', 'mcq/care', id('subject-tile')],
    ['mcq care subject', `mcq/care/${enc(mcq.topic)}`, id('sub-tile')],
    ['mcq care subtopic', `mcq/care/${m}`, id('q0')],
    ['mcq read subject', `mcq/read/${enc(mcq.topic)}`, id('sub-row')],
    ['mcq read subtopic', `mcq/read/${m}`, id('q0')],
    ['mcq jobs', 'mcq/jobs', id('job-row')],
    ['mcq job', `mcq/job/${jobPath(liveJob('', 'mcq'))}`, id('q0')],
    ['mcq custom', 'mcq/custom', id('cx-subjects')],
    ['written care subjects', 'written/care', id('care-progress')],
    ['written care subject', `written/care/${enc(wt.topic)}`, id('v3w-subs')],
    ['written care subtopic', `written/care/${w}`, id('wq0')],
    ['written read subject', `written/read/${enc(wt.topic)}`, id('wr-subs')],
    ['written read subtopic', `written/read/${w}`, id('wr-q0')],
    ['written jobs', 'written/jobs', id('job-row')],
    ['written job', `written/job/${jobPath(liveJob('', 'written'))}`, id('wr-q0')],
    ['written custom', 'written/custom', id('cx-subjects')],
    ['mcq result', `result/${enc(newest(snap.results).file)}`, id('res-stats')],
    ['written result', `wresult/${enc(newest(snap.writtenResults).file)}`, id('v4x-tiles')],
    ['history', 'results', id('mcqHist')],
    ['profile', 'profile', id('stat-value')],
    ['mcq weakness', 'weak/mcq', id('weak-h1-head')],
    ['written weakness', 'weak/written', id('weak-h1-head')],
    ['library', 'library', id('v4-library')],
    ['hand note subtopic', `hn/topic/${enc(note)}/1`, id('doc-body')],
    ['mcq exam', 'exam', `${id('q0-opt0')}, ${id('v4-exam-panel')}`],
  ].map(([name, path, ready]) => ({ name, path, ready, max: name === 'hand note subtopic' ? DOC : READ, exam: name === 'mcq exam' }));
  const only = (process.argv.find(a => a.startsWith('--page=')) || '').slice(7);
  return only ? list.filter(p => only.split(',').includes(p.name) || only.split(',').some(o => p.name.endsWith(' ' + o))) : list;
}

/* the page has laid itself out for this window: the window has the width, no placeholder is left, and the boxes stopped moving */
async function settled(p, width, timeout = 8000) {
  const end = Date.now() + timeout;
  let last = '', same = 0;
  while (Date.now() < end) {
    await wait(120);
    const now = await p.evaluate(() => {
      const loading = document.querySelector('[data-testid="skeleton-card"], [data-testid="v4-skeleton"], [data-testid="weak-loading"], [data-testid="v4-doc-loading"]');
      let sum = 0, n = 0;
      for (const e of document.querySelectorAll('.v4 [data-testid]')) {
        const b = e.getBoundingClientRect();
        sum += b.left + b.width * 3 + b.top * 7 + b.height * 11;
        n++;
      }
      return `${loading ? 'loading' : 'ready'} ${window.innerWidth} ${n} ${Math.round(sum)}`;
    });
    same = now === last ? same + 1 : 0;
    last = now;
    if (same >= 3 && now.startsWith(`ready ${width} `)) return '';
  }
  return `the layout did not settle (${last})`;
}

/* measured in the page: { sideways, out, content, room } */
function measure(exam) {
  const MIN_RADIUS = 8, TOL = 1;
  const px = v => parseFloat(v) || 0;
  const name = e => {
    const own = e.getAttribute('data-testid');
    if (own) return own;
    const up = e.parentElement && e.parentElement.closest('[data-testid]');
    return `${e.tagName.toLowerCase()}${up ? ' in ' + up.getAttribute('data-testid') : ''}`;
  };
  const styles = new Map();
  const css = e => {
    let s = styles.get(e);
    if (!s) {
      const c = getComputedStyle(e);
      s = {
        clips: c.overflowX !== 'visible',
        pinned: c.position === 'fixed' || c.position === 'sticky',
        card: px(c.borderLeftWidth) > 0 && px(c.borderRightWidth) > 0 && Math.min(px(c.borderTopLeftRadius), px(c.borderTopRightRadius)) >= MIN_RADIUS,
      };
      styles.set(e, s);
    }
    return s;
  };
  const shown = e => {
    const b = e.getBoundingClientRect();
    return b.width > 1 && b.height > 1 && e.checkVisibility({ opacityProperty: true, visibilityProperty: true });
  };
  const root = document.querySelector('.v4');

  /* 1. sideways scroll: the document, the v4 frame, and every scroller that is meant to go up and down only */
  const sideways = [];
  const over = (e, what) => { const d = e.scrollWidth - e.clientWidth; if (d > TOL) sideways.push(`${what} by ${d} px`); };
  over(document.documentElement, 'document');
  for (const e of [root, ...root.querySelectorAll('*')]) {
    const c = getComputedStyle(e);
    if (e.classList.contains('v4')) over(e, 'v4 frame');
    else if (/auto|scroll/.test(c.overflowY) && c.overflowX === 'hidden' && !e.closest('.md') && shown(e)) over(e, name(e));
  }

  /* 2. each visible element against its nearest card. What sits in a scroller or a clipping box (the card itself too) is
     left out, and so are screen-reader text, KaTeX and the inside of an svg. Only the outermost offender is reported. */
  const out = [], bad = new Set();
  const inside = (e, set) => { for (let a = e.parentElement; a; a = a.parentElement) if (set.has(a)) return true; return false; };
  for (const e of root.querySelectorAll('*')) {
    if (e.closest('.katex') || (e.parentElement && e.parentElement.closest('svg'))) continue;
    let card = null;
    for (let a = e.parentElement; a && a !== root; a = a.parentElement) {
      if (css(a).clips) break;
      if (css(a).card) { card = a; break; }
    }
    if (!card || !shown(e)) continue;
    const b = e.getBoundingClientRect(), c = card.getBoundingClientRect();
    const right = b.right - c.right, left = c.left - b.left;
    if (right <= TOL && left <= TOL) continue;
    if (!inside(e, bad)) {
      out.push(`${name(e)} sticks out of ${name(card)} by ${[right > TOL ? `${Math.round(right)} px right` : '', left > TOL ? `${Math.round(left)} px left` : ''].filter(Boolean).join(', ')}`);
    }
    bad.add(e);
  }

  /* 3. the content: from the left edge of the leftmost card or text block in the page to the right edge of the rightmost
     (small boxes such as buttons do not count, nor what scrolls sideways); an exam counts its panel too */
  const main = document.querySelector('#v4-main');
  const panel = exam ? document.querySelector('[data-testid="v4-exam-panel"]') : null;
  const blocks = panel ? [panel] : [];
  for (const e of main ? main.querySelectorAll('*') : []) {
    if (!(css(e).card || e.classList.contains('md')) || e.getBoundingClientRect().width < 200 || !shown(e)) continue;
    let skip = false;
    for (let a = e; a && a !== main && !skip; a = a.parentElement) skip = css(a).pinned || /auto|scroll/.test(getComputedStyle(a).overflowX);
    if (!skip) blocks.push(e);
  }
  const boxes = blocks.map(e => e.getBoundingClientRect());
  const content = boxes.length ? Math.max(...boxes.map(b => b.right)) - Math.min(...boxes.map(b => b.left)) : 0;
  const nav = document.querySelector('[data-testid="v4-sidenav"]');
  const side = nav ? (nav.closest('[data-testid="top"]') || nav).getBoundingClientRect().width : 0;
  return { sideways, out, content: Math.round(content), room: Math.round(window.innerWidth - side), nav: !!nav };
}

async function run(p, pg) {
  clearIssues(p);
  await p.setViewport({ width: WIDTHS[0], height: HEIGHT, deviceScaleFactor: 1 });
  await openV4(p, pg.path);
  for (const sel of pg.ready.split(', ')) {
    if (!(await p.waitForSelector(sel, { timeout: 15000 }).catch(() => null))) {
      R.check(`${pg.name}: opens`, false, `no ${sel} on ${pathOf(p)}`);
      return;
    }
  }
  await p.evaluate(() => document.fonts.ready.then(() => true));
  for (const width of WIDTHS) {
    if (width !== WIDTHS[0]) await p.setViewport({ width, height: HEIGHT, deviceScaleFactor: 1 });
    const late = await settled(p, width);
    const m = await p.evaluate(measure, pg.exam);
    const least = Math.min(m.room - GUTTERS, pg.max);
    const wrong = [
      late,
      m.nav === pg.exam ? `side navigation ${m.nav ? 'shown' : 'missing'}` : '',
      m.sideways.length ? `scrolls sideways: ${m.sideways.slice(0, 3).join('; ')}` : '',
      m.out.length ? `${m.out.length} out of a card: ${m.out.slice(0, 4).join('; ')}` : '',
      m.content < least ? `content is ${m.content} px wide, at least ${least} expected (room ${m.room})` : '',
    ].filter(Boolean);
    R.check(`${pg.name} @ ${width}`, !wrong.length, wrong.length ? short(wrong.join(' | '), 700) : `${m.content} px`);
  }
  if (issues(p).length) R.check(`${pg.name}: no errors or failed requests`, false, short(issues(p).join(' | '), 300));
}

const browser = await launch();
try {
  const all = pages();
  R.check('there are pages to check', all.length > 0);
  /* the running exam has its own tab, so the other pages show no exam to resume */
  const queue = all.filter(pg => !pg.exam);
  const tab = async (seed, next) => {
    let p = null;
    for (let pg = next(); pg; pg = next()) {
      try {
        p = p || await newPage(browser, { seed, width: WIDTHS[0], height: HEIGHT });
        await run(p, pg);
      } catch (e) {
        R.check(`${pg.name}: ran to the end`, false, short(e && e.stack || e, 400));
        if (p) await p.close();
        p = null;
      }
    }
    if (p) await p.close();
  };
  const exams = all.filter(pg => pg.exam);
  await Promise.all(Array.from({ length: TABS }, async (_, i) => {
    if (!i) await tab(['snapshot', 'running'], () => exams.shift());
    await tab(['snapshot'], () => queue.shift());
  }));
} finally {
  await shutdown(browser);
}
process.exit(R.done('v4-width') ? 1 : 0);
