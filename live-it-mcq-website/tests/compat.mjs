import {
  HAS_LEGACY, LS_KEY, RUNNING_KEY, SNAPSHOT, WRUNNING_KEY, launch, liveId, newPage, openNew, openOld, readKey, readState, reporter, seedValues,
  short, shutdown, wait,
} from './harness.mjs';

const R = reporter();
/* v4 is the main site: its home, the screens that read progress, and two old paths that redirect to their v4 pages */
const SCREENS = ['', 'v4/results', 'v4/profile', 'v4/mcq/care', 'v4/written/care', 'v4/weak/mcq', 'v4/weak/written', 'subjects', 'v3/mcq/care'];
const snap = JSON.parse(SNAPSHOT);
/* a bookmark the old site saves: a question that exists in the built data (harness liveId) */
const BOOKMARK = liveId('mcq', 'eb83b9b6691f');
const fingerprint = raw => {
  try {
    const o = JSON.parse(raw);
    return Object.fromEntries(Object.entries(o).map(([k, v]) => [k, Array.isArray(v) ? v.length : v && typeof v === 'object' ? Object.keys(v).length : v]));
  } catch { return raw; }
};

async function loadsUnchanged(browser, seedName) {
  const seeded = seedValues([seedName])[LS_KEY];
  let p = await newPage(browser, { seed: [seedName] });
  for (const path of SCREENS) await openNew(p, path);
  await wait(2500);
  let now = await readState(p);
  R.check(`new site leaves the ${seedName} key byte for byte after loading ${SCREENS.length} screens`, now === seeded,
    now === seeded ? '' : short(JSON.stringify(fingerprint(now)), 300));
  R.check(`new site: no page errors with the ${seedName} fixture`, !p.errors.length, short(p.errors.join(' | '), 300));
  await p.close();

  if (!HAS_LEGACY) return;
  p = await newPage(browser, { seed: [seedName] });
  for (const path of ['', 'results', 'profile']) await openOld(p, path);
  await wait(1000);
  now = await readState(p);
  R.check(`old site leaves the ${seedName} key byte for byte after loading`, now === seeded,
    now === seeded ? '' : short(JSON.stringify(fingerprint(now)), 300));
  await p.close();
}

async function oldHistory(p) {
  await openOld(p, 'results');
  return p.evaluate(() => ({
    mcq: document.querySelectorAll('#mcqHist [data-del]').length,
    written: document.querySelectorAll('[data-wdel]').length,
  }));
}

const browser = await launch();
let failed = 0;
try {
  await loadsUnchanged(browser, 'snapshot');
  await loadsUnchanged(browser, 'snapshot-nodelete');

  let p;
  if (HAS_LEGACY) {
    p = await newPage(browser, { seed: ['snapshot'] });
    const before = await oldHistory(p);
    R.check('old site shows the snapshot history', before.mcq === snap.results.length && before.written === snap.writtenResults.length,
      JSON.stringify(before));
    for (const path of SCREENS) await openNew(p, path);
    await wait(2000);
    const after = await oldHistory(p);
    R.check('old site history count is unchanged after the new site ran', JSON.stringify(after) === JSON.stringify(before),
      `${JSON.stringify(before)} -> ${JSON.stringify(after)}`);
    R.check('old site: no page errors after the new site ran', !p.errors.length, short(p.errors.join(' | '), 300));
    await p.close();

    p = await newPage(browser, { seed: ['snapshot'] });
    await openOld(p, '');
    await p.evaluate(() => window.LIVEMCQ.merge({ bookmarks: [BOOKMARK], course: { 7: { done: true, at: '2026-12-01T00:00:00.000Z' } } }));
    const written = await readState(p);
    for (const path of SCREENS) await openNew(p, path);
    await wait(2000);
    const kept = await readState(p);
    R.check('a save by the old site survives the new site loading', kept === written && JSON.parse(kept).bookmarks.includes(BOOKMARK),
      kept === written ? '' : short(JSON.stringify(fingerprint(kept)), 300));
    await p.close();
  } else R.info('old app checks skipped (set LEGACY_DIR to a scripts/build_site.py build to run them)');

  p = await newPage(browser, { seed: ['snapshot', 'running', 'wrunning'] });
  await openNew(p, '');
  const run = [await readKey(p, RUNNING_KEY), await readKey(p, WRUNNING_KEY)];
  const cards = { mcq: !!(await p.$('[data-testid="v4-home-running"]')), written: !!(await p.$('[data-testid="v4-home-wrunning"]')) };
  R.check('home offers to resume the running MCQ and written exams of the old format', cards.mcq && cards.written, JSON.stringify(cards));
  for (const path of ['', 'v4/mcq/care', 'v4/written/care', 'subjects', 'written']) await openNew(p, path);
  await wait(1500);
  const run2 = [await readKey(p, RUNNING_KEY), await readKey(p, WRUNNING_KEY)];
  R.check('new site keeps the running MCQ and written exams', !!run[0] && !!run[1] && run2[0] === run[0] && run2[1] === run[1]);
  const keys = await p.evaluate(() => Object.keys(localStorage).sort());
  R.info('localStorage keys after the new site ran: ' + keys.join(', '));
  await p.close();
} catch (e) {
  console.error('COMPAT CRASHED', e);
  failed = 1;
} finally {
  failed = R.done('compat') || failed;
  await shutdown(browser);
}
process.exit(failed ? 1 : 0);
