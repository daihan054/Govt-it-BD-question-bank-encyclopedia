import { goodMemo, MAX_MEMO } from '../lib/memo';
import type { ProgressLike } from './merge';
import type { AiSummary } from './types';

export const MAX_IMPORT_CHARS = 20_000_000;

const FILE = /^[A-Za-z0-9_.-]{1,200}\.json$/;
const BAD_KEYS = new Set(['__proto__', 'constructor', 'prototype']);
const RESULT_NUMBERS = ['score', 'max_score', 'correct', 'wrong', 'skipped', 'time_used_sec', 'time_limit_sec'];
const GRADES = new Set(['no', 'part', 'ok']);

type Obj = Record<string, unknown>;

const isObj = (x: unknown): x is Obj => !!x && typeof x === 'object' && !Array.isArray(x);
const isNum = (x: unknown) => typeof x === 'number' && Number.isFinite(x);
const optional = (x: unknown, ok: (v: unknown) => boolean) => x === undefined || x === null || ok(x);

function entries(o: Obj): [string, unknown][] {
  return Object.keys(o).filter(k => !BAD_KEYS.has(k)).map(k => [k, o[k]]);
}

function pick(o: unknown, keep: (v: unknown, k: string) => boolean): Obj {
  const out: Obj = {};
  if (isObj(o)) for (const [k, v] of entries(o)) if (keep(v, k)) out[k] = v;
  return out;
}

const list = (x: unknown, keep: (v: unknown) => boolean): unknown[] => (Array.isArray(x) ? x.filter(keep) : []);

function goodResult(r: unknown): boolean {
  if (!isObj(r) || typeof r.file !== 'string' || !FILE.test(r.file)) return false;
  if (!optional(r.answers, a => Array.isArray(a) && a.every(isObj))) return false;
  if (!optional(r.exam_id, v => typeof v === 'string')) return false;
  if (!optional(r.exam_title, v => typeof v === 'string')) return false;
  return RESULT_NUMBERS.every(k => optional(r[k], isNum));
}

const goodEvent = (e: unknown) => isObj(e) && typeof e.id === 'string' && typeof e.at === 'string';

export const AI_FLAGS = ['illegible', 'blank', 'off_topic', 'not_answer_sheet', 'injection_attempt', 'model_answer_missing', 'multiple_questions'];

const str = (max: number) => (v: unknown) => typeof v === 'string' && v.length <= max;
const strs = (n: number, max: number) => (v: unknown) => Array.isArray(v) && v.length <= n && v.every(str(max));

const AI_FIELDS: Record<string, (v: unknown, s: Obj) => boolean> = {
  v: v => v === 1,
  m: str(60),
  got: (v, s) => isNum(v) && (v as number) >= 0 && isNum(s.of) && (v as number) <= (s.of as number),
  of: v => isNum(v) && (v as number) > 0 && (v as number) <= 100,
  conf: v => isNum(v) && (v as number) >= 0 && (v as number) <= 1,
  flags: v => Array.isArray(v) && v.length <= AI_FLAGS.length && v.every(f => AI_FLAGS.includes(f as string)),
  miss: strs(5, 120),
  note: str(400),
  at: str(40),
};
const AI_REQUIRED = ['v', 'm', 'got', 'of', 'conf', 'at'];

/* A short AI marking summary, kept only when every field is well formed; unknown keys are dropped, key order is kept */
export function cleanAi(x: unknown): AiSummary | undefined {
  if (!isObj(x) || !AI_REQUIRED.every(k => k in x)) return undefined;
  const out: Obj = {};
  for (const [k, v] of entries(x)) {
    if (!Object.prototype.hasOwnProperty.call(AI_FIELDS, k)) continue;
    if (!AI_FIELDS[k](v, x)) return undefined;
    out[k] = Array.isArray(v) ? v.slice() : v;
  }
  return out as unknown as AiSummary;
}

/* A written event or answer stays whole; only a bad ai field is removed */
function withAi(o: unknown): unknown {
  if (!isObj(o) || !('ai' in o)) return o;
  const ai = cleanAi(o.ai);
  const out: Obj = {};
  for (const [k, v] of entries(o)) {
    if (k !== 'ai') out[k] = v;
    else if (ai) out[k] = ai;
  }
  return out;
}

function withAiAnswers(r: unknown): unknown {
  const answers = (r as Obj).answers;
  if (!Array.isArray(answers) || !answers.some(a => isObj(a) && 'ai' in a)) return r;
  return { ...(r as Obj), answers: answers.map(withAi) };
}

const SETTINGS_CHECK: Record<string, (v: unknown) => boolean> = {
  aiConsent: v => typeof v === 'boolean',
  aiFullMarks: v => isNum(v) && (v as number) >= 1 && (v as number) <= 100,
  wMinPerQ: v => isNum(v) && (v as number) >= 1 && (v as number) <= 180,
  wMarksPerQ: v => isNum(v) && (v as number) >= 1 && (v as number) <= 100,
};

const goodSetting = (v: unknown, k: string) =>
  Object.prototype.hasOwnProperty.call(SETTINGS_CHECK, k) ? SETTINGS_CHECK[k](v) : v === null || ['string', 'number', 'boolean'].includes(typeof v);

const goodClass = (c: unknown) =>
  isObj(c) && optional(c.t, isNum) && optional(c.d, isNum) && optional(c.done, v => typeof v === 'boolean') && optional(c.at, v => typeof v === 'string');

/* Progress that came from outside this browser (an imported file, the cloud copy): keep only entries of the
   shape the app writes, so a crafted file cannot break the screens or delete results under odd names. */
export function cleanProgress(raw: unknown): ProgressLike | null {
  if (!isObj(raw)) return null;
  const out: ProgressLike = {};
  if ('results' in raw) out.results = list(raw.results, goodResult) as ProgressLike['results'];
  if ('writtenResults' in raw) out.writtenResults = list(raw.writtenResults, goodResult).map(withAiAnswers) as ProgressLike['writtenResults'];
  if ('practice' in raw) out.practice = list(raw.practice, goodEvent) as ProgressLike['practice'];
  if ('written' in raw) out.written = list(raw.written, w => goodEvent(w) && GRADES.has((w as Obj).grade as string)).map(withAi) as ProgressLike['written'];
  if ('bookmarks' in raw) out.bookmarks = list(raw.bookmarks, b => typeof b === 'string') as string[];
  if ('drafts' in raw) out.drafts = pick(raw.drafts, v => typeof v === 'string') as ProgressLike['drafts'];
  if ('settings' in raw) out.settings = pick(raw.settings, goodSetting) as ProgressLike['settings'];
  if ('course' in raw) out.course = pick(raw.course, goodClass) as ProgressLike['course'];
  if ('memo' in raw) {
    const memo = pick(raw.memo, goodMemo) as Record<string, number>;
    const keys = Object.keys(memo);
    out.memo = keys.length > MAX_MEMO ? Object.fromEntries(keys.slice(0, MAX_MEMO).map(k => [k, memo[k]])) : memo;
  }
  if ('deleted' in raw) out.deleted = list(raw.deleted, f => typeof f === 'string' && FILE.test(f)) as string[];
  return out;
}

/* How many of the results now in the store an import would delete through its "deleted" list */
export function importDeletes(current: { results?: { file?: string }[] | null; writtenResults?: { file?: string }[] | null }, incoming: ProgressLike | null): number {
  const gone = new Set(incoming?.deleted || []);
  if (!gone.size) return 0;
  return [...(current.results || []), ...(current.writtenResults || [])].filter(r => r.file && gone.has(r.file)).length;
}
