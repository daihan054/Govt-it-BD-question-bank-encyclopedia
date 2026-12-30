import { mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  clickId, decodedPath, dialogOk, launch, liveWritten, LS_KEY, newPage, noNativeDialogs, openNew, readKey, reporter, settle, short, shutdown, wait,
} from './harness.mjs';
import { siteDir } from './server.mjs';

/* AI marking, with the model replaced by window.__LIVEMCQ_AI_FAKE__ (honoured only on test hosts).
   No request may reach Google: the test fails on any request to *.googleapis.com or reCAPTCHA.
   Two places mark with AI: the AiCheck panel under each question of a subtopic's practice list (/v4/written/care/..., v4 is the main site),
   and the written exam runner (/v4/written/exam), which uses the same AI client, image prep and ResultCard, with the
   /wresult page it saves to. The classic /wgrade exam panel is gone (it redirects to /v4/written/exam); its checks moved
   to the runner here. tests/v4-wexam.mjs covers the runner's own flow (phases, reload, own marks in the saved result,
   grade events, the daily quota "mark later", unreadable flags, the busy auto-retry with its countdown, cancel); this
   suite does not repeat those. It covers the AI-specific and security parts: consent, the request, the full result card
   and red ink, plain-text AI output, the image checks, the error halts, AI off / signed out, and that the AI code stays
   out of the JS every page loads. */

const R = reporter();
const FIXTURE = fileURLToPath(new URL('./fixtures/khata.jpg', import.meta.url));
const AI_KEY = 'livemcq-ai-v1';
const EVIL = ' <img src=https://x onerror="window.__pwned=1"> <script>window.__pwned=1</script> <a href="https://evil.example/">click</a>';
/* the seeded running exam (tests/fixtures/running.json "written"): 2 questions, 10 marks each, 30 minutes */
const FULL = 10;
const MINUTES = 15;
const RUN = ['snapshot', 'wrunning'];
/* the practice list the AI panel is tested on: Compiler vs Interpreter while the bank has it, else a live written subtopic
   (harness liveWritten reads the built data), so a content edit cannot fail the deploy */
const PRACTICE = liveWritten('compiler-and-toc', 'Compiler vs Interpreter');
const SUB = `v4/written/care/${PRACTICE.topic}/${encodeURIComponent(PRACTICE.sub)}`;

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
  await p.evaluateOnNewDocument(f => { window.__LIVEMCQ_AI_FAKE__ = f; }, { calls: [], signedIn: true, config: { enabled: true }, reply: REPLY, ...fake });
  return p;
}

const text = (p, id) => p.$eval(`[data-testid="${id}"]`, e => e.innerText.trim()).catch(() => '');
const has = async (p, id) => !!(await p.$(`[data-testid="${id}"]`));
const until = (p, id, timeout = 20000) => p.waitForSelector(`[data-testid="${id}"]`, { visible: true, timeout }).then(() => true, () => false);
const calls = p => p.evaluate(() => window.__LIVEMCQ_AI_FAKE__.calls.length);
const setFake = (p, patch) => p.evaluate(x => {
  for (const [k, v] of Object.entries(x)) {
    if (v === null) delete window.__LIVEMCQ_AI_FAKE__[k];
    else window.__LIVEMCQ_AI_FAKE__[k] = v;
  }
}, patch);

async function start(p) {
  await openNew(p, 'v4/written/exam');
  if (!(await until(p, 'v3x-paper'))) throw new Error('no paper phase: ' + short(await p.evaluate(() => document.body.innerText), 200));
}

/* a file into question i's gallery input; resolves when the slot is no longer preparing it */
async function putFile(p, i, file) {
  if (!(await has(p, `v3x-file-${i}`))) await clickId(p, `v3x-photo-${i}`);
  const input = await p.waitForSelector(`[data-testid="v3x-file-${i}"]`, { timeout: 15000 });
  await input.uploadFile(file);
  await wait(300);
  await p.waitForFunction(id => !document.querySelector(`[data-testid="${id}"]`), { timeout: 20000 }, `v3x-busy-${i}`).catch(() => {});
  await wait(200);
}

async function addPhoto(p, i) {
  await putFile(p, i, FIXTURE);
  return until(p, `v3x-thumb-${i}-0`);
}

async function toUpload(p) {
  await clickId(p, 'submit');
  await dialogOk(p);
  return until(p, 'v3x-upload');
}

/* to the mark phase; consent = also accept the AI notice first */
async function toMark(p, { consent = true } = {}) {
  if (consent && (await has(p, 'v3x-consent'))) await clickId(p, 'v3x-consent');
  await clickId(p, 'v3x-finish');
  return until(p, 'v3x-mark');
}

async function photoToMark(p) {
  await start(p);
  if (!(await addPhoto(p, 0))) throw new Error('the photo was not added: ' + (await text(p, 'v3x-slot-0')));
  await toUpload(p);
  await toMark(p);
}

function common(p, name) {
  R.check(`${name}: no request went to Google`, !p.google.length, p.google.join(' '));
  R.check(`${name}: no native dialogs`, noNativeDialogs(p), p.nativeDialogs.join(' | '));
  R.check(`${name}: no page errors`, !p.errors.length, short(p.errors.join(' | '), 300));
}

/* what the fake received in call k: its pages and their size */
const sent = (p, k = 0) => p.evaluate(async k => {
  const calls = window.__LIVEMCQ_AI_FAKE__.calls || [];
  const req = calls[k];
  if (!req) return { calls: calls.length };
  const pages = req.pages || [];
  const dims = await Promise.all(pages.map(pg => new Promise(res => {
    const img = new Image();
    img.onload = () => res([img.naturalWidth, img.naturalHeight]);
    img.onerror = () => res([0, 0]);
    img.src = `data:${pg.mimeType};base64,${pg.data}`;
  })));
  return {
    calls: calls.length, pages: pages.length, mime: pages.map(pg => pg.mimeType), jpeg: pages.every(pg => pg.data.startsWith('/9j/')),
    bytes: pages.map(pg => Math.floor(pg.data.length * 3 / 4)), dims, fullMarks: req.fullMarks, minutes: req.minutes, subject: req.subject,
    question: (req.question || '').length, transcript: req.transcript,
  };
}, k);

/* AI text must stay text: no element made from it, and the escaped markup shows as characters */
const safety = (p, rootId) => p.evaluate(rootId => {
  const root = document.querySelector(`[data-testid="${rootId}"]`);
  if (!root) return { found: false };
  const imgs = [...root.querySelectorAll('img')].map(i => i.getAttribute('src') || '');
  return {
    found: true,
    links: root.querySelectorAll('a').length,
    scripts: root.querySelectorAll('script').length,
    foreignImgs: imgs.filter(s => !s.startsWith('data:image/jpeg;base64,')),
    xImgs: document.querySelectorAll('img[src^="https://x"]').length,
    evilLinks: document.querySelectorAll('a[href^="https://evil"]').length,
    pwned: window.__pwned === 1,
    literal: root.innerText.includes('<img src=https://x') && root.innerText.includes('<script>'),
  };
}, rootId);
const inert = s => s.found && !s.links && !s.scripts && !s.foreignImgs.length && !s.xImgs && !s.evilLinks && !s.pwned;

/* the red ink sits over the photo that was sent, unchanged (the page is shown as a data: URL of the sent JPEG) */
const ink = (p, rootId) => p.evaluate(rootId => {
  const box = document.querySelector(`[data-testid="${rootId}"] [data-testid="ai-ink-0"]`);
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
}, rootId);

const click = (p, id) => clickId(p, id, 15000);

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

/* ---- the AI panel (AiCheck) under each question of a subtopic's practice list (/v4/written/care/...) ---- */

async function practice(browser) {
  const p = await aiPage(browser, { signedIn: true, config: { enabled: true } });
  await openNew(p, SUB);
  await click(p, 'wans0-head');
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
  R.check('practice: AI text makes no img, a or script element', inert(safe),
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
  await click(p, 'wans0-head');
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
  await click(p, 'wans0-head');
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
  await click(p, 'wans0-head');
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

async function disabled(browser) {
  const p = await aiPage(browser, { signedIn: true, config: { enabled: false, msg: '' } });
  await openNew(p, SUB);
  await click(p, 'wans0-head');
  await click(p, 'ai0');
  await p.waitForSelector('[data-testid="ai-off"]', { timeout: 15000 }).catch(() => {});
  R.check('disabled: the panel says AI is off', (await text(p, 'ai-off')) === 'AI check is turned off right now', await text(p, 'ai-off'));
  R.check('disabled: no upload or run button', !(await p.$('[data-testid="ai-run"]')) && !(await p.$('[data-testid="ai-file"]')));
  await p.close();
}

async function signedOut(browser) {
  const p = await aiPage(browser, { signedIn: false });
  await openNew(p, SUB);
  await click(p, 'wans0-head');
  await click(p, 'ai0');
  await p.waitForSelector('[data-testid="ai-signin"]', { timeout: 15000 }).catch(() => {});
  R.check('signed out: the panel asks to sign in', !!(await p.$('[data-testid="ai-signin"]')) && (await text(p, 'ai-signedout')).includes('Sign in'));
  R.check('signed out: no run button', !(await p.$('[data-testid="ai-run"]')));
  R.check('signed out: no request went to Google', !p.google.length, p.google.join(' '));
  await p.close();
}

/* ---- the written exam runner (/v4/written/exam) and the /wresult page it saves to ---- */

/* consent first, then one photo marked: the request, the full result card, red ink, plain text, re-mark, the saved result */
async function card(browser) {
  const p = await aiPage(browser, {}, RUN);
  await start(p);
  R.check('card: a photo is added to Q1', await addPhoto(p, 0), await text(p, 'v3x-slot-0'));
  R.check('card: nothing is sent while writing', (await calls(p)) === 0);
  await toUpload(p);
  const notice = await text(p, 'v3x-consent-box');
  R.check('card: the upload phase shows the AI notice', /sent to Google Gemini/.test(notice) && /We do not store your photos/.test(notice), notice);
  await toMark(p, { consent: false });
  await wait(1500);
  R.check('consent: nothing is sent before the AI notice is accepted', (await calls(p)) === 0 && !(await has(p, 'v3x-marks-0')), String(await calls(p)));
  R.check('consent: the mark phase still asks', await has(p, 'v3x-consent'));
  await clickId(p, 'v3x-consent');
  R.check('consent: accepting starts the marking', await until(p, 'v3x-marks-0'), await text(p, 'v3x-mark'));
  const st = JSON.parse(await readKey(p, LS_KEY));
  R.check('consent: the choice is saved in settings', st.settings && st.settings.aiConsent === true, short(JSON.stringify(st.settings), 200));
  R.check('consent: the notice is gone', !(await has(p, 'v3x-consent-box')));

  const s = await sent(p);
  R.check('card: the fake got one call with one JPEG page', s.calls === 1 && s.pages === 1 && s.mime[0] === 'image/jpeg' && s.jpeg && !s.transcript,
    JSON.stringify(s));
  R.check('card: the 2400x3200 photo was resized to a long edge <= 2000 px', s.dims && s.dims[0] && Math.max(...s.dims[0]) <= 2000 && Math.max(...s.dims[0]) >= 1000,
    JSON.stringify(s.dims));
  R.check('card: the page sent is at most 600 KB', s.bytes && s.bytes[0] > 0 && s.bytes[0] <= 600 * 1024, JSON.stringify(s.bytes));
  R.check(`card: the request has full marks ${FULL}, ${MINUTES} minutes (30 / 2), subject and question`,
    s.fullMarks === FULL && s.minutes === MINUTES && !!s.subject && s.question > 0, JSON.stringify(s));

  await clickId(p, 'v3x-feedback-0-head');
  R.check('card: the full AI feedback opens the result card', await until(p, 'ai-result', 10000));
  await clickId(p, 'ai-better-summary').catch(() => {});
  await wait(400);
  R.check('card: the card shows 7 / 10', (await text(p, 'ai-marks')) === '7 / 10', await text(p, 'ai-marks'));
  const root = 'v3x-q-0';
  for (const part of ['ai-part-marks', 'ai-part-relevance', 'ai-part-structure', 'ai-part-data', 'ai-part-changes', 'ai-part-ink']) {
    R.check(`card: the card has ${part}`, await has(p, part));
  }
  const order = await p.evaluate(() => [...document.querySelectorAll('[data-testid="ai-result"] [data-testid^="ai-part-"]')].map(e => e.dataset.testid));
  R.check('card: the six parts are in order', order.join() === 'ai-part-marks,ai-part-relevance,ai-part-structure,ai-part-data,ai-part-changes,ai-part-ink', order.join());

  const safe = await safety(p, root);
  R.check('card: AI text (reason, changes, red-ink notes, better answer) makes no img, a or script element', inert(safe), JSON.stringify(safe));
  R.check('card: AI markup is shown as plain characters', safe.literal);

  const red = await ink(p, root);
  R.check('card: red ink renders as SVG over the uploaded image', red.found && red.loaded && red.same && red.over && red.marks === SHAPES && red.score,
    JSON.stringify(red));
  R.check('card: red-ink comments render as text', red.notes === NOTES, JSON.stringify(red));
  await clickId(p, 'ai-ink-toggle');
  R.check('card: "Hide red ink" hides the overlay', !(await p.$(`[data-testid="${root}"] [data-testid="ink-svg"]`)));
  await clickId(p, 'ai-ink-toggle');

  const reviews = JSON.parse((await readKey(p, AI_KEY)) || '{}');
  R.check('card: the full review is saved on the device', Object.values(reviews).some(list => list.length === 1 && list[0].marks === 7),
    short(JSON.stringify(reviews), 120));

  await clickId(p, 'v3x-g-0-no');
  await wait(300);
  R.check('card: own marks replace the AI marks in the total', (await text(p, 'v3x-total')).startsWith('Total 0 / 20'), await text(p, 'v3x-total'));
  await clickId(p, 'ai-use');
  await wait(300);
  R.check('card: "Use AI marks" on the card brings the AI marks back', (await text(p, 'v3x-total')).startsWith('Total 7 / 20'), await text(p, 'v3x-total'));

  /* "Fix and re-mark": the corrected transcription goes instead of the photo (the old typed-answer check) */
  if (!(await has(p, 'ai-transcript'))) await clickId(p, 'ai-read-summary');
  await p.waitForSelector('[data-testid="ai-transcript"]', { visible: true, timeout: 10000 });
  await p.$eval('[data-testid="ai-transcript"]', e => { e.focus(); e.select(); });
  await p.keyboard.press('Backspace');
  await p.type('[data-testid="ai-transcript"]', 'A compiler translates the whole program at once.');
  await clickId(p, 'ai-regrade');
  await p.waitForFunction(() => window.__LIVEMCQ_AI_FAKE__.calls.length >= 2, { timeout: 20000 }).catch(() => {});
  await until(p, 'v3x-marks-0', 20000);
  await wait(500);
  const s2 = await sent(p, 1);
  R.check('re-mark: the corrected text is sent as a transcript without pages', s2.calls === 2 && !s2.pages && /compiler translates the whole/.test(s2.transcript || ''),
    JSON.stringify(s2));
  R.check('re-mark: the marks show again', (await text(p, 'v3x-marks-0')) === '7 / 10', await text(p, 'v3x-q-0'));

  await clickId(p, 'v3x-save');
  await p.waitForFunction(() => location.pathname.includes('/wresult/'), { timeout: 15000 }).catch(() => {});
  await settle(p);
  R.check('result: save opens the written result', decodedPath(p.url()).includes('/wresult/'), p.url());
  const state = JSON.parse(await readKey(p, LS_KEY));
  const res = state.writtenResults[state.writtenResults.length - 1];
  R.check('result: the first answer carries ai, the second does not',
    !!res && res.answers[0].ai && res.answers[0].ai.got === 7 && !res.answers[1].ai, short(JSON.stringify(res && res.answers), 300));
  R.check('result: the AI summary on the device keeps the reply as text', !!res && typeof res.answers[0].ai.note === 'string' && res.answers[0].ai.note.includes('<img'),
    short(JSON.stringify(res && res.answers[0].ai), 200));
  R.check('result: the page shows the AI pill', await until(p, 'wres-aipill-1', 10000));
  await clickId(p, 'wres-ai-1-head');
  await wait(400);
  const rs = await safety(p, 'wres-ai-1');
  R.check('result: the AI note makes no img, a or script element', inert(rs), JSON.stringify(rs));
  R.check('result: the AI note shows the markup as plain characters', rs.literal, short(await text(p, 'wres-ai-1'), 200));
  common(p, 'card');
  await p.close();
}

/* a network error stops the queue with "Try again"; after it the answer is marked */
async function network(browser) {
  const p = await aiPage(browser, { error: 'network' }, RUN);
  await photoToMark(p);
  R.check('network: the runner says so and offers "Try again"', await until(p, 'v3x-error') && /Network problem/.test(await text(p, 'v3x-error')) && await has(p, 'v3x-tryagain'),
    await text(p, 'v3x-mark'));
  R.check('network: the answer is "Not marked"', (await text(p, 'v3x-status-0')) === 'Not marked', await text(p, 'v3x-status-0'));
  await wait(1000);
  R.check('network: not retried by itself', (await calls(p)) === 1, String(await calls(p)));
  await setFake(p, { error: null });
  await clickId(p, 'v3x-tryagain');
  R.check('network: "Try again" marks it', await until(p, 'v3x-marks-0', 20000), await text(p, 'v3x-mark'));
  common(p, 'network');
  await p.close();
}

/* the client's automatic retries gave up: a cool-down with a countdown, and nothing was counted */
async function gaveUp(browser, code, max, re) {
  const name = `${code} gave up`;
  const p = await aiPage(browser, { error: code, retryMs: 0 }, RUN);
  await photoToMark(p);
  const ok = await until(p, 'v3x-cool');
  const msg = await text(p, 'v3x-cool');
  R.check(`${name}: the runner pauses with the reason`, ok && re.test(msg), msg);
  R.check(`${name}: the message says nothing was counted`, /nothing was counted/.test(msg) && !/quota is used up/.test(msg), msg);
  const off = await p.$eval('[data-testid="v3x-continue"]', e => e.getAttribute('aria-disabled') === 'true' || e.disabled === true).catch(() => null);
  R.check(`${name}: "Continue" waits with a countdown`, off === true && /You can continue in \d+ s/.test(await text(p, 'v3x-cool-secs')),
    `${off} ${await text(p, 'v3x-cool-secs')}`);
  R.check(`${name}: ${max} calls (the client's own retries), then it stops`, (await calls(p)) === max, String(await calls(p)));
  await clickId(p, 'v3x-self-btn');
  await wait(800);
  R.check(`${name}: "Mark it myself" stops the AI`, (await calls(p)) === max && !(await has(p, 'v3x-cool')), String(await calls(p)));
  common(p, name);
  await p.close();
}

const busyGaveUp = browser => gaveUp(browser, 'busy', 3, /very busy/);
const quotaGaveUp = browser => gaveUp(browser, 'quota', 2, /15 per minute/);

/* the image checks: a broken image and a non-image are refused, an SVG never runs, the page limit holds */
async function images(browser) {
  const dir = mkdtempSync(join(tmpdir(), 'livemcq-ai-'));
  const broken = join(dir, 'broken.png');
  const plain = join(dir, 'notes.txt');
  const svg = join(dir, 'evil.svg');
  writeFileSync(broken, Buffer.from('this is not a png at all, just text bytes'.repeat(20)));
  writeFileSync(plain, 'plain text answer');
  writeFileSync(svg, '<svg xmlns="http://www.w3.org/2000/svg" width="900" height="1200" onload="window.__pwned=1">'
    + '<script>window.__pwned=1</script><rect width="900" height="1200" fill="#fff"/><text x="50" y="100">answer</text></svg>');
  const p = await aiPage(browser, { config: { enabled: true, maxPages: 1 } }, RUN);
  try {
    await start(p);
    await putFile(p, 0, broken);
    const err = await text(p, 'v3x-slot-err-0');
    R.check('images: a broken image is refused with a message', /Could not open this image/.test(err) && !(await has(p, 'v3x-thumb-0-0')), err);
    await putFile(p, 0, plain);
    R.check('images: a non-image file is not added', !(await has(p, 'v3x-thumb-0-0')) && /^0\//.test(await text(p, 'v3x-count-0')), await text(p, 'v3x-count-0'));
    await putFile(p, 0, svg);
    const svgShot = await p.$eval('[data-testid="v3x-thumb-0-0"] img', e => e.getAttribute('src')).catch(() => null);
    const pwned = await p.evaluate(() => window.__pwned === 1);
    R.check('images: an SVG with a script is refused or redrawn as a JPEG, and its script never runs',
      !pwned && (svgShot === null || svgShot.startsWith('data:image/jpeg;base64,')), `${pwned} ${String(svgShot).slice(0, 40)} ${await text(p, 'v3x-slot-err-0')}`);
    if (svgShot) {
      await clickId(p, 'v3x-del-0-0');
      await p.waitForFunction(() => !document.querySelector('[data-testid="v3x-thumb-0-0"]'), { timeout: 5000 }).catch(() => {});
    }
    R.check('images: a real photo is added', await addPhoto(p, 0), await text(p, 'v3x-slot-0'));
    R.check('images: the slot is full at the config\'s 1 page', (await text(p, 'v3x-count-0')) === '1/1 pages' && !(await has(p, 'v3x-filebtn-0')),
      await text(p, 'v3x-count-0'));
    await putFile(p, 0, FIXTURE);
    R.check('images: a page over the limit is refused', /at most 1 page/.test(await text(p, 'v3x-slot-err-0')) && !(await has(p, 'v3x-thumb-0-1')),
      await text(p, 'v3x-slot-err-0'));
    R.check('images: nothing was sent to the AI', (await calls(p)) === 0, String(await calls(p)));
    common(p, 'images');
  } finally {
    await p.close();
    rmSync(dir, { recursive: true, force: true });
  }
}

async function runnerOff(browser) {
  const p = await aiPage(browser, { config: { enabled: false, msg: 'AI marking is paused for tonight.' } }, RUN);
  await start(p);
  await addPhoto(p, 0);
  await toUpload(p);
  R.check('runner off: the upload phase says AI is off', /AI check is turned off right now/.test(await text(p, 'v3x-gate')), await text(p, 'v3x-gate'));
  R.check('runner off: no AI notice to accept', !(await has(p, 'v3x-consent-box')));
  await toMark(p, { consent: false });
  R.check('runner off: the mark phase shows the admin\'s message', (await text(p, 'v3x-gate')) === 'AI marking is paused for tonight.', await text(p, 'v3x-gate'));
  await wait(1500);
  R.check('runner off: nothing is sent', (await calls(p)) === 0 && !(await has(p, 'v3x-send-0')), String(await calls(p)));
  R.check('runner off: the answer can be marked by hand', await has(p, 'v3x-g-0-ok'));
  common(p, 'runner off');
  await p.close();
}

async function runnerSignedOut(browser) {
  const p = await aiPage(browser, { signedIn: false }, RUN);
  await start(p);
  await addPhoto(p, 0);
  await toUpload(p);
  R.check('runner signed out: the upload phase asks to sign in', /Sign in with Google/.test(await text(p, 'v3x-gate')) && await has(p, 'v3x-signin'),
    await text(p, 'v3x-gate'));
  R.check('runner signed out: no AI notice to accept', !(await has(p, 'v3x-consent-box')));
  await toMark(p, { consent: false });
  await wait(1500);
  R.check('runner signed out: the mark phase still asks to sign in', await has(p, 'v3x-signin'));
  R.check('runner signed out: nothing is sent', (await calls(p)) === 0 && !(await has(p, 'v3x-send-0')), String(await calls(p)));
  common(p, 'runner signed out');
  await p.close();
}

/* the AI code (image prep, the client, the reply parser) is only in lazy chunks, never in the JS every page loads */
async function bundle() {
  const js = join(siteDir(), '_expo', 'static', 'js', 'web');
  const files = readdirSync(js).filter(f => f.endsWith('.js'));
  const shared = files.filter(f => /^(entry|__common)-/.test(f));
  R.check('bundle: the entry and __common chunks are there', shared.some(f => f.startsWith('entry-')) && shared.some(f => f.startsWith('__common-')), shared.join(' '));
  const MARKS = ['marks_awarded', 'createImageBitmap'];
  for (const m of MARKS) {
    const inShared = shared.filter(f => readFileSync(join(js, f), 'utf8').includes(m));
    const anywhere = files.filter(f => readFileSync(join(js, f), 'utf8').includes(m));
    R.check(`bundle: "${m}" is not in the entry or __common JS`, !inShared.length, inShared.join(' '));
    R.check(`bundle: "${m}" is in a lazy chunk (the check above is real)`, anywhere.length > 0, anywhere.join(' '));
  }
}

const browser = await launch();
try {
  try {
    await bundle();
  } catch (e) {
    R.check('bundle: ran to the end', false, short(e && e.stack || e, 400));
  }
  for (const t of [practice, typed, busy, dailyQuota, disabled, signedOut, card, network, busyGaveUp, quotaGaveUp, images, runnerOff, runnerSignedOut]) {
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
