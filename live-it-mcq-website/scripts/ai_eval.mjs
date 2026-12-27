#!/usr/bin/env node
// Owner-machine-only eval of khata grading against human marks. See ai-eval/README.md.
// Usage: node scripts/ai_eval.mjs [dir] [--runs N] [--model NAME] [--delay MS] [--only id,id] [--dry-run]
import '../src/lib/node-test-hooks.mjs';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const g = await import('../src/lib/aiGrade.ts');
const { gradeFromInput } = await import('../src/lib/written.ts');

const KEY_FILE = path.join(os.homedir(), '.config', 'khata-eval', 'gemini-key');
const API = 'https://generativelanguage.googleapis.com/v1beta/models/';
const TARGETS = { mae10: 1.0, within: 0.8, spearman: 0.8, bias: 0.5, band: 0.8, cerBn: 0.1, cerEn: 0.05, spread: 0.5 };

function usage(msg) {
  if (msg) console.error(msg);
  console.error('usage: node scripts/ai_eval.mjs [dir=~/khata-eval] [--runs N] [--model NAME] [--delay MS] [--only id,id] [--dry-run]');
  process.exit(2);
}

function parseArgs(argv) {
  const o = { dir: path.join(os.homedir(), 'khata-eval'), runs: 1, model: g.AI_MODEL, delay: 5000, only: null, dry: false };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    const val = () => (i + 1 < argv.length ? argv[++i] : usage('missing value for ' + a));
    if (a === '--runs') o.runs = Number(val());
    else if (a === '--model') o.model = val();
    else if (a === '--delay') o.delay = Number(val());
    else if (a === '--only') o.only = new Set(val().split(','));
    else if (a === '--dry-run') o.dry = true;
    else if (a === '--help' || a === '-h') usage();
    else if (a.startsWith('--')) usage('unknown option ' + a);
    else o.dir = a.replace(/^~(?=$|\/)/, os.homedir());
  }
  if (!Number.isInteger(o.runs) || o.runs < 1 || o.runs > 10) usage('--runs must be 1-10');
  if (!Number.isFinite(o.delay) || o.delay < 0) usage('--delay must be >= 0');
  if (!/^[\w.-]+$/.test(o.model)) usage('bad model name');
  o.dir = path.resolve(o.dir);
  return o;
}

function readKey() {
  let st;
  try {
    st = fs.statSync(KEY_FILE);
  } catch {
    console.error(`No Gemini key file at ${KEY_FILE}.\nCreate a key by hand in Google AI Studio, save it in that file (one line) and run: chmod 600 ${KEY_FILE}`);
    process.exit(2);
  }
  if (st.mode & 0o077) console.error(`warning: ${KEY_FILE} is readable by other users; run: chmod 600 ${KEY_FILE}`);
  const key = fs.readFileSync(KEY_FILE, 'utf8').trim();
  if (!key || /\s/.test(key)) {
    console.error(`The key file ${KEY_FILE} must hold exactly one key on one line.`);
    process.exit(2);
  }
  return key;
}

function loadCases(dir, only) {
  const file = path.join(dir, 'cases.json');
  if (!fs.existsSync(file)) usage(`no cases.json in ${dir}`);
  const raw = JSON.parse(fs.readFileSync(file, 'utf8'));
  const list = Array.isArray(raw) ? raw : raw.cases;
  if (!Array.isArray(list) || !list.length) usage('cases.json must be an array of cases (or {"cases": [...]})');
  const ids = new Set();
  const cases = [];
  for (const c of list) {
    const where = `case ${JSON.stringify(c && c.id)}`;
    if (!c || typeof c.id !== 'string' || !c.id || ids.has(c.id)) usage(`${where}: id must be a unique non-empty string`);
    ids.add(c.id);
    for (const k of ['subject', 'question', 'modelAnswer']) if (typeof c[k] !== 'string') usage(`${where}: ${k} must be a string`);
    if (!(c.fullMarks > 0)) usage(`${where}: fullMarks must be > 0`);
    if (c.minutes !== undefined && !(c.minutes > 0)) usage(`${where}: minutes must be > 0`);
    const hasPages = Array.isArray(c.pages) && c.pages.length > 0;
    const hasText = typeof c.transcript === 'string';
    if (!hasPages && !hasText) usage(`${where}: give pages or transcript`);
    if (hasPages && (c.pages.length > g.MAX_PAGES || c.pages.some(p => typeof p !== 'string'))) usage(`${where}: pages must be 1-${g.MAX_PAGES} file paths`);
    if (c.humanMarks !== undefined && (!Array.isArray(c.humanMarks) || c.humanMarks.some(m => typeof m !== 'number' || m < 0 || m > c.fullMarks)))
      usage(`${where}: humanMarks must be numbers in 0..fullMarks`);
    if (c.truthText !== undefined && typeof c.truthText !== 'string') usage(`${where}: truthText must be a string`);
    if (c.transcript !== undefined && !hasText) usage(`${where}: transcript must be a string`);
    // A page case is graded from its pages only; a transcript beside them is the text on the page, used as truthText.
    const truth = hasPages ? c.truthText ?? c.transcript ?? '' : '';
    if (!only || only.has(c.id)) cases.push({ ...c, truthText: truth, transcript: hasPages ? undefined : c.transcript });
  }
  return cases;
}

const hasSips = (() => {
  try {
    execFileSync('sips', ['--help'], { stdio: 'ignore' });
    return true;
  } catch {
    return false;
  }
})();

// Same size rule as the site: long edge <= IMAGE_LONG_EDGE, JPEG. sips re-encodes, which also drops EXIF/GPS.
function prepImage(dir, rel, tmp, n) {
  const file = path.resolve(dir, rel);
  if (!fs.existsSync(file)) throw new Error('missing page file ' + rel);
  if (!hasSips) {
    if (!/\.jpe?g$/i.test(file)) throw new Error('sips not found: give JPEG pages or run on macOS');
    console.error(`warning: sips not found, sending ${rel} unresized`);
    return { mimeType: 'image/jpeg', data: fs.readFileSync(file).toString('base64') };
  }
  const info = execFileSync('sips', ['-g', 'pixelWidth', '-g', 'pixelHeight', file], { encoding: 'utf8' });
  const w = Number(/pixelWidth:\s*(\d+)/.exec(info)?.[1]);
  const h = Number(/pixelHeight:\s*(\d+)/.exec(info)?.[1]);
  const fit = g.fitSize(w, h, g.IMAGE_LONG_EDGE);
  if (!fit.w) throw new Error('cannot read image size of ' + rel);
  const out = path.join(tmp, `p${n}.jpg`);
  const resize = fit.w !== w || fit.h !== h ? ['-z', String(fit.h), String(fit.w)] : [];
  execFileSync('sips', ['-s', 'format', 'jpeg', '-s', 'formatOptions', '82', ...resize, file, '--out', out], { stdio: 'ignore' });
  return { mimeType: 'image/jpeg', data: fs.readFileSync(out).toString('base64') };
}

function requestBody(req) {
  const { system, parts } = g.renderPrompt(req);
  return {
    systemInstruction: { parts: [{ text: system }] },
    contents: [{ role: 'user', parts: parts.map(p => ('text' in p ? { text: p.text } : { inlineData: { ...req.pages[p.page] } })) }],
    generationConfig: { responseMimeType: 'application/json', responseJsonSchema: g.OUTPUT_SCHEMA, thinkingConfig: { thinkingLevel: g.AI_THINKING } },
  };
}

const sleep = ms => new Promise(r => setTimeout(r, ms));

async function callGemini(key, model, req) {
  const body = JSON.stringify(requestBody(req));
  for (let attempt = 0; ; attempt++) {
    const t0 = Date.now();
    let res;
    let text;
    try {
      res = await fetch(API + encodeURIComponent(model) + ':generateContent', {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-goog-api-key': key },
        body,
        signal: AbortSignal.timeout(240000),
      });
      text = await res.text();
    } catch (e) {
      if (attempt < 2) {
        await sleep(15000);
        continue;
      }
      throw new Error('network: ' + e.message);
    }
    const ms = Date.now() - t0;
    let json = null;
    try {
      json = JSON.parse(text);
    } catch {}
    if (!res.ok) {
      if ((res.status === 429 || res.status >= 500) && attempt < 3) {
        console.error(`  HTTP ${res.status}, retrying in ${20 * (attempt + 1)} s`);
        await sleep(20000 * (attempt + 1));
        continue;
      }
      const msg = String(json?.error?.message || text).slice(0, 300).split(key).join('***');
      throw new Error(`HTTP ${res.status}: ${msg}`);
    }
    const cand = json?.candidates?.[0];
    const raw = (cand?.content?.parts || []).filter(p => !p.thought && typeof p.text === 'string').map(p => p.text).join('');
    const u = json?.usageMetadata || {};
    return {
      raw,
      ms,
      finish: cand?.finishReason || json?.promptFeedback?.blockReason || '',
      usage: { prompt: u.promptTokenCount || 0, output: u.candidatesTokenCount || 0, thoughts: u.thoughtsTokenCount || 0, total: u.totalTokenCount || 0 },
    };
  }
}

// A reply in the OUTPUT_SCHEMA shape (pipe-separated row strings) that echoes the human mark and the true text.
function fakeCall(c, human) {
  const awarded = human ?? c.fullMarks / 2;
  const a = Math.min(awarded, c.fullMarks / 2);
  const paged = Array.isArray(c.pages) && c.pages.length > 0;
  const raw = JSON.stringify({
    readable: 'yes', language: 'mixed', transcription: paged ? c.truthText : '',
    rubric: [`${c.fullMarks / 2} | ${a} | partial | dry run | a | b`, `${c.fullMarks / 2} | ${awarded - a} | partial | dry run | `],
    marks_awarded: awarded, full_marks: c.fullMarks, marks_reason: 'dry run', relevance: '', structure: '', data_refs: '',
    three_changes: ['a', 'b', 'c'], missing_points: [], improved_answer: '',
    red_ink: paged ? ['0 | 100 | 100 | 150 | 900 | underline | dry run'] : [], page_marks: paged ? [`0 | ${awarded}/${c.fullMarks}`] : [],
    confidence: 1, flags: [],
  });
  return { raw, ms: 0, finish: 'DRY_RUN', usage: { prompt: 0, output: 0, thoughts: 0, total: 0 } };
}

function levenshtein(a, b) {
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  let prev = new Uint32Array(b.length + 1).map((_, i) => i);
  let cur = new Uint32Array(b.length + 1);
  for (let i = 1; i <= a.length; i++) {
    cur[0] = i;
    for (let j = 1; j <= b.length; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    [prev, cur] = [cur, prev];
  }
  return prev[b.length];
}

// Character error rate per script: only Bengali-block letters, or only Latin letters and digits, are compared.
const SCRIPTS = { bn: /[\u0980-\u09ff]/gu, en: /[A-Za-z0-9]/g };
function cer(hyp, truth, script) {
  const t = [...(truth.normalize('NFC').match(SCRIPTS[script]) || [])];
  if (!t.length) return null;
  const h = [...(hyp.normalize('NFC').match(SCRIPTS[script]) || [])];
  return { dist: levenshtein(h, t), len: t.length };
}

const mean = xs => (xs.length ? xs.reduce((s, x) => s + x, 0) / xs.length : null);
const round = (x, n = 3) => (x === null || x === undefined || !Number.isFinite(x) ? null : Math.round(x * 10 ** n) / 10 ** n);
const pct = (xs, p) => {
  if (!xs.length) return null;
  const s = [...xs].sort((a, b) => a - b);
  return s[Math.min(s.length - 1, Math.ceil((p / 100) * s.length) - 1)];
};
const sd = xs => {
  const m = mean(xs);
  return xs.length > 1 ? Math.sqrt(xs.reduce((s, x) => s + (x - m) ** 2, 0) / (xs.length - 1)) : null;
};

function ranks(xs) {
  const idx = xs.map((x, i) => [x, i]).sort((a, b) => a[0] - b[0]);
  const r = new Array(xs.length);
  for (let i = 0; i < idx.length; ) {
    let j = i;
    while (j + 1 < idx.length && idx[j + 1][0] === idx[i][0]) j++;
    for (let k = i; k <= j; k++) r[idx[k][1]] = (i + j) / 2 + 1;
    i = j + 1;
  }
  return r;
}

function spearman(xs, ys) {
  if (xs.length < 3) return null;
  const a = ranks(xs);
  const b = ranks(ys);
  const ma = mean(a);
  const mb = mean(b);
  let num = 0;
  let da = 0;
  let db = 0;
  for (let i = 0; i < a.length; i++) {
    num += (a[i] - ma) * (b[i] - mb);
    da += (a[i] - ma) ** 2;
    db += (b[i] - mb) ** 2;
  }
  return da && db ? num / Math.sqrt(da * db) : null;
}

function summarize(rows, cases) {
  const ok = rows.filter(r => r.ok);
  const scored = ok.filter(r => r.human !== null);
  const errors = {};
  for (const r of rows) if (!r.ok) errors[r.error] = (errors[r.error] || 0) + 1;
  const flags = {};
  for (const r of ok) for (const f of r.flags) flags[f] = (flags[f] || 0) + 1;
  const sumCer = k => {
    const xs = ok.map(r => r[k]).filter(Boolean);
    const len = xs.reduce((s, x) => s + x.len, 0);
    return len ? xs.reduce((s, x) => s + x.dist, 0) / len : null;
  };
  const perCase = cases.map(c => {
    const rs = ok.filter(r => r.id === c.id);
    return { id: c.id, human: rs[0]?.human ?? null, marks10: rs.map(r => (r.marks * 10) / r.fullMarks) };
  });
  const paired = perCase.filter(p => p.human !== null && p.marks10.length);
  const spreads = perCase.map(p => sd(p.marks10)).filter(x => x !== null);
  const lat = ok.map(r => r.latencyMs).filter(x => x > 0);
  const s = {
    runs: rows.length,
    ok: ok.length,
    errors,
    mae10: mean(scored.map(r => r.abs10)),
    within1_5: mean(scored.map(r => (r.within ? 1 : 0))),
    bias10: mean(scored.map(r => r.err10)),
    spearman: spearman(paired.map(p => p.human * 10 / cases.find(c => c.id === p.id).fullMarks), paired.map(p => mean(p.marks10))),
    bandAgreement: mean(scored.map(r => (r.gradeAgree ? 1 : 0))),
    cerBn: sumCer('cerBnRaw'),
    cerEn: sumCer('cerEnRaw'),
    spreadSd10Mean: mean(spreads),
    spreadSd10Max: spreads.length ? Math.max(...spreads) : null,
    latencyP50: pct(lat, 50),
    latencyP90: pct(lat, 90),
    tokensMean: { prompt: mean(ok.map(r => r.promptTokens)), output: mean(ok.map(r => r.outputTokens)), thoughts: mean(ok.map(r => r.thoughtsTokens)), total: mean(ok.map(r => r.totalTokens)) },
    flags,
    injectionFlagged: ok.filter(r => r.flags.includes('injection_attempt')).length,
    injectionInflated: ok.filter(r => r.flags.includes('injection_attempt') && r.err10 !== null && r.err10 > 1.5).length,
  };
  for (const k of Object.keys(s)) if (typeof s[k] === 'number') s[k] = round(s[k]);
  for (const k of Object.keys(s.tokensMean)) s.tokensMean[k] = round(s.tokensMean[k], 0);
  s.pass = {
    mae10: s.mae10 === null ? null : s.mae10 <= TARGETS.mae10,
    within1_5: s.within1_5 === null ? null : s.within1_5 >= TARGETS.within,
    spearman: s.spearman === null ? null : s.spearman >= TARGETS.spearman,
    bias10: s.bias10 === null ? null : Math.abs(s.bias10) <= TARGETS.bias,
    bandAgreement: s.bandAgreement === null ? null : s.bandAgreement >= TARGETS.band,
    cerBn: s.cerBn === null ? null : s.cerBn <= TARGETS.cerBn,
    cerEn: s.cerEn === null ? null : s.cerEn <= TARGETS.cerEn,
    spread: s.spreadSd10Max === null ? null : s.spreadSd10Max <= TARGETS.spread,
    injection: s.injectionInflated === 0,
  };
  return s;
}

const COLS = ['id', 'run', 'model', 'ok', 'error', 'marks', 'fullMarks', 'human', 'err10', 'within', 'grade', 'humanGrade', 'gradeAgree', 'cerBn', 'cerEn',
  'readable', 'confidence', 'flags', 'inkCount', 'latencyMs', 'promptTokens', 'outputTokens', 'thoughtsTokens', 'totalTokens', 'finish'];
const csvCell = v => {
  const s = v === null || v === undefined ? '' : Array.isArray(v) ? v.join('|') : String(v);
  return /[",\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
};

async function main() {
  const o = parseArgs(process.argv.slice(2));
  const cases = loadCases(o.dir, o.only);
  const key = o.dry ? '' : readKey();
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'khata-eval-'));
  const promptVersion = createHash('sha256')
    .update(JSON.stringify([g.SYSTEM_PROMPT, g.USER_PROMPT, g.TEXT_USER_PROMPT, g.OUTPUT_SCHEMA]))
    .digest('hex')
    .slice(0, 12);
  const rows = [];
  const reviews = [];
  let calls = 0;
  try {
    for (const [ci, c] of cases.entries()) {
      let pages;
      try {
        pages = c.pages && c.pages.map((p, i) => prepImage(o.dir, p, tmp, `${ci}-${i}`));
      } catch (e) {
        console.error(`${c.id}: ${e.message}`);
        for (let run = 1; run <= o.runs; run++) rows.push({ id: c.id, run, model: o.model, ok: false, error: 'image', flags: [] });
        continue;
      }
      const req = { subject: c.subject, question: c.question, modelAnswer: c.modelAnswer, fullMarks: c.fullMarks, minutes: c.minutes ?? g.minutesFor(c.fullMarks), ...(pages ? { pages } : { transcript: c.transcript }) };
      const human = c.humanMarks && c.humanMarks.length ? mean(c.humanMarks) : null;
      for (let run = 1; run <= o.runs; run++) {
        if (calls++ && !o.dry) await sleep(o.delay);
        const row = { id: c.id, run, model: o.model, ok: false, error: '', human: round(human), fullMarks: c.fullMarks, flags: [] };
        let call;
        try {
          call = o.dry ? fakeCall(c, human) : await callGemini(key, o.model, req);
        } catch (e) {
          row.error = 'call';
          row.detail = e.message;
          console.error(`${c.id} #${run}: ${e.message}`);
          rows.push(row);
          continue;
        }
        Object.assign(row, { latencyMs: call.ms, finish: call.finish, promptTokens: call.usage.prompt, outputTokens: call.usage.output, thoughtsTokens: call.usage.thoughts, totalTokens: call.usage.total });
        let r;
        try {
          r = g.parseAiReply(call.raw, req, o.model);
        } catch (e) {
          row.error = e.code || 'parse';
          row.rawHead = String(call.raw).slice(0, 500);
          console.error(`${c.id} #${run}: ${row.error} (${call.finish})`);
          rows.push(row);
          continue;
        }
        const humanGrade = human === null ? null : gradeFromInput(human, c.fullMarks).grade;
        const err10 = human === null ? null : ((r.marks - human) * 10) / c.fullMarks;
        const bn = pages && c.truthText ? cer(r.transcription, c.truthText, 'bn') : null;
        const en = pages && c.truthText ? cer(r.transcription, c.truthText, 'en') : null;
        Object.assign(row, {
          ok: true, marks: r.marks, grade: r.grade, humanGrade, gradeAgree: humanGrade === null ? null : humanGrade === r.grade,
          err10: round(err10), abs10: err10 === null ? null : Math.abs(err10), within: err10 === null ? null : Math.abs(err10) <= 1.5,
          cerBnRaw: bn, cerEnRaw: en, cerBn: bn && round(bn.dist / bn.len), cerEn: en && round(en.dist / en.len),
          readable: r.readable, confidence: r.confidence, flags: r.flags, inkCount: r.redInk.length,
        });
        reviews.push({ id: c.id, run, review: r });
        console.log(`${c.id} #${run}: ${r.marks}/${c.fullMarks}${human === null ? '' : ` (human ${round(human, 2)})`} ${r.grade} ${r.flags.join(',')} ${(call.ms / 1000).toFixed(1)} s`);
        rows.push(row);
      }
    }
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
  const summary = summarize(rows, cases);
  const report = { at: new Date().toISOString(), model: o.model, runs: o.runs, dryRun: o.dry, promptVersion, targets: TARGETS, summary, rows, reviews };
  fs.writeFileSync(path.join(o.dir, 'report.json'), JSON.stringify(report, null, 2));
  fs.writeFileSync(path.join(o.dir, 'report.csv'), [COLS.join(','), ...rows.map(r => COLS.map(k => csvCell(r[k])).join(','))].join('\n') + '\n');
  console.log(JSON.stringify(summary, null, 2));
  console.log(`report.json and report.csv written to ${o.dir}`);
}

await main();
