import { fileURLToPath } from 'node:url';
import { LS_KEY, dialogOk, launch, newPage, openNew, readKey, reporter, settle, short, shutdown, wait } from './harness.mjs';

/* AI khata marking, with the model replaced by window.__LIVEMCQ_AI_FAKE__ (honoured only on test hosts).
   No request may reach Google: the test fails on any request to *.googleapis.com or reCAPTCHA. */

const R = reporter();
const FIXTURE = fileURLToPath(new URL('./fixtures/khata.jpg', import.meta.url));
const SUB = 'w/compiler-and-toc/Compiler%20vs%20Interpreter';
const AI_KEY = 'livemcq-ai-v1';
const EVIL = ' <img src=https://x onerror="window.__pwned=1"> <script>window.__pwned=1</script> <a href="https://evil.example/">click</a>';

/* line k of the fixture page, as a 0-1000 box */
const line = (k, x1 = 460) => [Math.round((190 + 220 * k) / 3.2), 150, Math.round((260 + 220 * k) / 3.2), x1];

const REPLY = {
  readable: 'yes',
  language: 'en',
  transcription: 'Q1. Compiler vs Interpreter\nA compiler translates the whole program\ninto machine code before it runs.',
  rubric: [
    { point: 'Compiler definition', max: 3, awarded: 2.5, status: 'partial', evidence: 'A compiler translates the whole program' },
    { point: 'Interpreter definition', max: 3, awarded: 2.5, status: 'partial', evidence: 'one statement at a time' },
    { point: 'Examples', max: 2, awarded: 1.5, status: 'partial', evidence: 'C, Python' },
    { point: 'Comparison table', max: 2, awarded: 0.5, status: 'missing', evidence: '' },
  ],
  marks: 7,
  marks_awarded: 7,
  full_marks: 10,
  marks_reason: 'Basic definitions are right but the comparison is thin.' + EVIL,
  relevance: 'The answer stays on the question.',
  structure: 'No conclusion.',
  data_refs: 'Name a real compiler such as GCC.',
  three_changes: ['Add a comparison table', 'Give memory use', 'Add a short conclusion' + EVIL],
  red_ink: [
    { page: 0, box: line(1, 880), mark: 'tick', text: 'ঠিক' },
    { page: 0, box: line(2, 760), mark: 'underline', text: 'আরও পরিষ্কার লিখুন' + EVIL },
    { page: 0, box: line(7, 920), mark: 'cross', text: '' },
    { page: 0, box: line(5, 620), mark: 'circle', text: 'উদাহরণ ভালো' },
    { page: 0, box: line(8, 860), mark: 'question', text: '' },
    { page: 0, box: line(9, 900), mark: 'comment', text: 'তুলনার টেবিল দিন' },
  ],
  page_marks: [{ page: 0, text: '৭/১০' }],
  missing_points: ['Comparison table', 'Memory use'],
  mistakes: [],
  presentation: '',
  handwriting: '',
  examiner_comment: 'Fair answer.' + EVIL,
  improved_answer: 'A compiler ...' + EVIL,
  confidence: 0.7,
  flags: [],
};
const SHAPES = REPLY.red_ink.filter(r => r.page === 0).length;
const NOTES = REPLY.red_ink.filter(r => r.page === 0 && r.text).length;

async function aiPage(browser, fake, seed = ['snapshot']) {
  const p = await newPage(browser, { seed, width: 420, height: 900, mobile: true });
  p.google = [];
  await p.setRequestInterception(true);
  p.on('request', r => {
    if (/(^https?:\/\/[^/]*googleapis\.com)|recaptcha/i.test(r.url())) {
      p.google.push(r.url());
      r.abort().catch(() => {});
    } else r.continue().catch(() => {});
  });
  await p.evaluateOnNewDocument(f => { window.__LIVEMCQ_AI_FAKE__ = f; }, { calls: [], reply: REPLY, ...fake });
  return p;
}

const click = async (p, id) => {
  const el = await p.waitForSelector(`[data-testid="${id}"]`, { visible: true, timeout: 15000 });
  await el.click();
};
const text = (p, id) => p.$eval(`[data-testid="${id}"]`, e => e.innerText.trim()).catch(() => '');

async function upload(p, panel) {
  const input = await p.waitForSelector(`[data-testid="${panel}"] [data-testid="ai-file"]`, { timeout: 15000 });
  await input.uploadFile(FIXTURE);
  await p.waitForSelector(`[data-testid="${panel}"] [data-testid="ai-thumb-0"]`, { timeout: 20000 });
}

async function runAi(p, panel) {
  await click(p, 'ai-consent');
  await click(p, 'ai-run');
  try {
    await p.waitForSelector(`[data-testid="${panel}"] [data-testid="ai-marks"]`, { timeout: 20000 });
  } catch {
    throw new Error(`no result card; the panel says: ${short(await text(p, panel), 300)} | errors: ${short(p.errors.join(' | '), 200)}`);
  }
  await settle(p, { idle: 300 });
}

/* what the fake received: one JPEG page and its size */
const sent = p => p.evaluate(async () => {
  const calls = window.__LIVEMCQ_AI_FAKE__.calls || [];
  const req = calls[0];
  if (!req) return { calls: 0 };
  const pages = req.pages || [];
  const dims = await Promise.all(pages.map(pg => new Promise(res => {
    const img = new Image();
    img.onload = () => res([img.naturalWidth, img.naturalHeight]);
    img.onerror = () => res([0, 0]);
    img.src = `data:${pg.mimeType};base64,${pg.data}`;
  })));
  return {
    calls: calls.length, pages: pages.length, mime: pages.map(pg => pg.mimeType), jpeg: pages.every(pg => pg.data.startsWith('/9j/')),
    dims, fullMarks: req.fullMarks, minutes: req.minutes, subject: req.subject, question: (req.question || '').length,
    transcript: req.transcript,
  };
});

/* AI text must stay text: no element made from it, and the escaped markup shows as characters */
const safety = (p, panel) => p.evaluate(panel => {
  const root = document.querySelector(`[data-testid="${panel}"]`);
  if (!root) return { found: false };
  const imgs = [...root.querySelectorAll('img')].map(i => i.getAttribute('src') || '');
  return {
    found: true,
    links: root.querySelectorAll('a').length,
    scripts: root.querySelectorAll('script').length,
    foreignImgs: imgs.filter(s => !s.startsWith('data:image/jpeg;base64,')),
    xImgs: document.querySelectorAll('img[src^="https://x"]').length,
    pwned: window.__pwned === 1,
    literal: root.innerText.includes('<img src=https://x') && root.innerText.includes('<script>'),
  };
}, panel);

/* the red ink sits over the photo that was sent, unchanged (the page is shown as a data: URL of the sent JPEG) */
const ink = (p, panel) => p.evaluate(async panel => {
  const box = document.querySelector(`[data-testid="${panel}"] [data-testid="ai-ink-0"]`);
  if (!box) return { found: false };
  const img = box.querySelector('[data-testid="ink-img"]');
  const svg = box.querySelector('[data-testid="ink-svg"]');
  const marks = svg ? svg.querySelectorAll('[data-testid="ink-mark"]').length : 0;
  const notes = box.querySelectorAll('[data-testid="ink-note"]').length;
  const src = img.getAttribute('src') || '';
  const same = src === 'data:image/jpeg;base64,' + window.__LIVEMCQ_AI_FAKE__.calls[0].pages[0].data;
  const loaded = img.complete && img.naturalWidth > 0;
  const ir = img.getBoundingClientRect(), sr = svg ? svg.getBoundingClientRect() : null;
  const over = !!sr && Math.abs(ir.left - sr.left) < 2 && Math.abs(ir.top - sr.top) < 2 && Math.abs(ir.width - sr.width) < 2;
  return { found: true, loaded, same, marks, notes, over, score: !!box.querySelector('[data-testid="ink-score"]') };
}, panel);

async function practice(browser) {
  const p = await aiPage(browser, { signedIn: true, config: { enabled: true } });
  await openNew(p, SUB);
  await click(p, 'wans0-summary');
  await click(p, 'ai0');
  const panel = 'ai0-panel';
  await upload(p, panel);
  R.check('practice: no per-user daily count is shown', !(await p.$('[data-testid="ai-left"]')) && !/Left today/.test(await text(p, panel)), await text(p, panel));
  R.check('practice: the run button waits for consent', await p.$eval('[data-testid="ai-run"]', e => e.getAttribute('aria-disabled') === 'true'));
  await runAi(p, panel);

  const s = await sent(p);
  R.check('practice: the fake got one call with one JPEG page', s.calls === 1 && s.pages === 1 && s.mime[0] === 'image/jpeg' && s.jpeg, JSON.stringify(s));
  R.check('practice: the page was resized to a long edge <= 2000 px', s.dims && s.dims[0] && Math.max(...s.dims[0]) <= 2000 && Math.max(...s.dims[0]) >= 1000,
    JSON.stringify(s.dims));
  R.check('practice: the request has full marks 10, 12 minutes, subject and question', s.fullMarks === 10 && s.minutes === 12 && !!s.subject && s.question > 0,
    JSON.stringify(s));
  R.check('practice: the card shows 7 / 10', (await text(p, 'ai-marks')) === '7 / 10', await text(p, 'ai-marks'));
  for (const part of ['ai-part-marks', 'ai-part-relevance', 'ai-part-structure', 'ai-part-data', 'ai-part-changes', 'ai-part-ink']) {
    R.check(`practice: the card has ${part}`, !!(await p.$(`[data-testid="${panel}"] [data-testid="${part}"]`)));
  }
  const order = await p.evaluate(panel => [...document.querySelectorAll(`[data-testid="${panel}"] [data-testid^="ai-part-"]`)].map(e => e.dataset.testid), panel);
  R.check('practice: the six parts are in order', order.join() === 'ai-part-marks,ai-part-relevance,ai-part-structure,ai-part-data,ai-part-changes,ai-part-ink', order.join());

  const safe = await safety(p, panel);
  R.check('practice: AI text makes no img, a or script element', safe.found && !safe.links && !safe.scripts && !safe.foreignImgs.length && !safe.xImgs && !safe.pwned,
    JSON.stringify(safe));
  R.check('practice: AI markup is shown as plain characters', safe.literal);

  const red = await ink(p, panel);
  R.check('practice: red ink renders as SVG over the uploaded image', red.found && red.loaded && red.same && red.over && red.marks === SHAPES && red.score,
    JSON.stringify(red));
  R.check('practice: red-ink comments render as text', red.notes === NOTES, JSON.stringify(red));
  await click(p, 'ai-ink-toggle');
  R.check('practice: "Hide red ink" hides the overlay', !(await p.$(`[data-testid="${panel}"] [data-testid="ink-svg"]`)));
  await click(p, 'ai-ink-toggle');

  R.check('practice: the model answer is revealed', !!(await p.$('[data-testid="model0"]')));
  const sug = await p.$eval('[data-testid="g0-part"]', e => e.innerText).catch(() => '');
  R.check('practice: the AI\'s grade is marked "AI suggests"', sug.includes('AI suggests'), sug);
  const reviews = JSON.parse((await readKey(p, AI_KEY)) || '{}');
  R.check('practice: the full review is saved on the device', Object.values(reviews).some(list => list.length === 1 && list[0].marks === 7),
    short(JSON.stringify(reviews), 120));

  const before = JSON.parse(await readKey(p, LS_KEY)).written.length;
  await click(p, 'ai-use');
  await wait(400);
  const written = JSON.parse(await readKey(p, LS_KEY)).written;
  const last = written[written.length - 1];
  R.check('practice: "Use these marks" writes a written event with ai', written.length === before + 1 && last.grade === 'part' && last.ai && last.ai.got === 7 && last.ai.of === 10,
    short(JSON.stringify(last), 300));
  R.check('practice: no request went to Google', !p.google.length, p.google.join(' '));
  R.check('practice: no page errors', !p.errors.length, short(p.errors.join(' | '), 300));
  await p.close();
}

async function dailyQuota(browser) {
  const p = await aiPage(browser, { signedIn: true, error: 'daily_quota' });
  await openNew(p, SUB);
  await click(p, 'wans0-summary');
  await p.type('[data-testid="draft0"]', 'A compiler translates the whole program at once.');
  await click(p, 'ai0-typed');
  await click(p, 'ai-consent');
  await click(p, 'ai-run');
  await p.waitForSelector('[data-testid="ai-error"]', { visible: true, timeout: 10000 }).catch(() => {});
  const err = await text(p, 'ai-error');
  const calls = await p.evaluate(() => window.__LIVEMCQ_AI_FAKE__.calls.length);
  R.check("daily quota: Google's daily quota error says today's quota is used up", /Today's AI quota is used up/.test(err) && /after 2 PM/.test(err), err);
  R.check('daily quota: not retried', calls === 1, String(calls));
  R.check('daily quota: no page errors', !p.errors.length, short(p.errors.join(' | '), 300));
  await p.close();
}

async function typed(browser) {
  const p = await aiPage(browser, { signedIn: true });
  await openNew(p, SUB);
  await click(p, 'wans0-summary');
  R.check('typed: no typed-answer button without a draft', !(await p.$('[data-testid="ai0-typed"]')));
  await p.type('[data-testid="draft0"]', 'A compiler translates the whole program at once.');
  await click(p, 'ai0-typed');
  await runAi(p, 'ai0-panel');
  const s = await sent(p);
  R.check('typed: the draft is sent as a transcript without pages', s.calls === 1 && !s.pages && /compiler/.test(s.transcript || ''), JSON.stringify(s));
  R.check('typed: no red ink for a typed answer', !(await p.$('[data-testid="ai0-panel"] [data-testid="ai-part-ink"]')));
  R.check('typed: no request went to Google', !p.google.length, p.google.join(' '));
  await p.close();
}

async function busy(browser) {
  const p = await aiPage(browser, { signedIn: true, error: 'busy', failTimes: 1, retryMs: 2500 });
  await openNew(p, SUB);
  await click(p, 'wans0-summary');
  await p.type('[data-testid="draft0"]', 'A compiler translates the whole program at once.');
  await click(p, 'ai0-typed');
  await click(p, 'ai-consent');
  await click(p, 'ai-run');
  await p.waitForSelector('[data-testid="ai-retry"]', { visible: true, timeout: 10000 }).catch(() => {});
  const note = await text(p, 'ai-retry');
  await p.screenshot({ path: process.env.AI_SHOTS ? process.env.AI_SHOTS + '/retry.png' : '/dev/null' }).catch(() => {});
  R.check('busy: the panel says it will retry by itself, with a countdown', /busy/.test(note) && /retrying by itself in \d+ s/.test(note) && /2\/3/.test(note), note);
  await p.waitForSelector('[data-testid="ai0-panel"] [data-testid="ai-marks"]', { timeout: 15000 }).catch(() => {});
  R.check('busy: the retry gives the result', (await text(p, 'ai-marks')) === '7 / 10', await text(p, 'ai0-panel'));
  const used = await p.evaluate(() => window.__LIVEMCQ_AI_FAKE__.calls.length);
  R.check('busy: one failed call and one retry', used === 2, String(used));

  await click(p, 'ai-reset');
  await p.evaluate(() => Object.assign(window.__LIVEMCQ_AI_FAKE__, { error: 'busy', failTimes: undefined, retryMs: 0 }));
  await click(p, 'ai-run');
  await p.waitForSelector('[data-testid="ai-error"]', { visible: true, timeout: 15000 }).catch(() => {});
  const err = await text(p, 'ai-error');
  const cool = await text(p, 'ai-cool');
  const disabled = await p.$eval('[data-testid="ai-run"]', e => e.getAttribute('aria-disabled') === 'true' || e.disabled === true).catch(() => null);
  await p.screenshot({ path: process.env.AI_SHOTS ? process.env.AI_SHOTS + '/gaveup.png' : '/dev/null' }).catch(() => {});
  R.check('busy: after giving up, the message says busy and that nothing was spent', /busy/.test(err) && /nothing was counted/.test(err) && !/quota/i.test(err), err);
  R.check('busy: the run button waits with a countdown', disabled === true && /try again in \d+ s/.test(cool), `${disabled} ${cool}`);
  R.check('busy: no request went to Google', !p.google.length, p.google.join(' '));
  R.check('busy: no page errors', !p.errors.length, short(p.errors.join(' | '), 300));
  await p.close();
}

async function exam(browser) {
  const p = await aiPage(browser, { signedIn: true }, ['snapshot', 'wrunning']);
  await openNew(p, 'wgrade');
  await click(p, 'wai-0');
  const panel = 'wai-0-panel';
  await upload(p, panel);
  R.check('exam: no full-marks picker', !(await p.$(`[data-testid="${panel}"] [data-testid="ai-fm-10"]`)));
  await runAi(p, panel);
  const s = await sent(p);
  R.check('exam: marks fixed to the exam\'s 10 and minutes 30 * 10 / 20 = 15', s.fullMarks === 10 && s.minutes === 15, JSON.stringify(s));
  R.check('exam: the card shows 7 / 10', (await text(p, 'ai-marks')) === '7 / 10', await text(p, 'ai-marks'));
  await click(p, 'ai-use');
  await wait(300);
  const typedMark = await p.$eval('[data-testid="wn-0"]', e => e.value);
  R.check('exam: "Use these marks" fills the mark input', typedMark === '7', typedMark);
  const tot = await text(p, 'wtot');
  R.check('exam: the total counts the AI mark', tot.startsWith('Total 7 / 20'), tot);
  await click(p, 'wdone');
  await dialogOk(p);
  await p.waitForFunction(() => location.pathname.includes('/wresult/'), { timeout: 15000 }).catch(() => {});
  await settle(p);
  const state = JSON.parse(await readKey(p, LS_KEY));
  const res = state.writtenResults[state.writtenResults.length - 1];
  R.check('exam: the result\'s first answer carries ai, the second does not',
    !!res && res.answers[0].ai && res.answers[0].ai.got === 7 && !res.answers[1].ai, short(JSON.stringify(res && res.answers), 300));
  const graded = state.written.slice(-2);
  R.check('exam: the written events carry ai only where AI marked', graded[0].ai && !graded[1].ai && graded[0].exam, short(JSON.stringify(graded), 300));
  await p.waitForSelector('[data-testid="wres-aipill-1"]', { timeout: 10000 }).catch(() => {});
  R.check('exam: the result page shows the AI pill and note', !!(await p.$('[data-testid="wres-aipill-1"]')) && !!(await p.$('[data-testid="wres-ai-1"]')));
  R.check('exam: no request went to Google', !p.google.length, p.google.join(' '));
  R.check('exam: no page errors', !p.errors.length, short(p.errors.join(' | '), 300));
  await p.close();
}

async function disabled(browser) {
  const p = await aiPage(browser, { signedIn: true, config: { enabled: false, msg: '' } });
  await openNew(p, SUB);
  await click(p, 'wans0-summary');
  await click(p, 'ai0');
  await p.waitForSelector('[data-testid="ai-off"]', { timeout: 15000 }).catch(() => {});
  R.check('disabled: the panel says AI is off', (await text(p, 'ai-off')) === 'AI check is turned off right now', await text(p, 'ai-off'));
  R.check('disabled: no upload or run button', !(await p.$('[data-testid="ai-run"]')) && !(await p.$('[data-testid="ai-file"]')));
  await p.close();
}

async function signedOut(browser) {
  const p = await aiPage(browser, { signedIn: false });
  await openNew(p, SUB);
  await click(p, 'wans0-summary');
  await click(p, 'ai0');
  await p.waitForSelector('[data-testid="ai-signin"]', { timeout: 15000 }).catch(() => {});
  R.check('signed out: the panel asks to sign in', !!(await p.$('[data-testid="ai-signin"]')) && (await text(p, 'ai-signedout')).includes('Sign in'));
  R.check('signed out: no run button', !(await p.$('[data-testid="ai-run"]')));
  R.check('signed out: no request went to Google', !p.google.length, p.google.join(' '));
  await p.close();
}

const browser = await launch();
try {
  for (const t of [practice, typed, busy, dailyQuota, exam, disabled, signedOut]) {
    try {
      await t(browser);
    } catch (e) {
      R.check(`${t.name}: ran to the end`, false, short(e && e.stack || e, 400));
    }
  }
} finally {
  await shutdown(browser);
}
process.exit(R.done('ai') ? 1 : 0);
