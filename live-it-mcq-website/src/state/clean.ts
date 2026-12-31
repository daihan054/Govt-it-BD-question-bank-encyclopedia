import { goodMemo, MAX_MEMO } from '../lib/memo';
import { goodStamp, MAX_STAMPS } from './stamps';
import { goodCard, MAX_CARDS } from '../lib/cardState';
import type { ProgressLike } from './merge';
import type { AiSummary } from './types';

export const MAX_IMPORT_CHARS = 20_000_000;

/* Size limits for progress from outside this browser, far above real data (the bank has about 8000 MCQ and 4000
   written questions): an entry over a length limit is dropped, a list or map over its count keeps its first items. */
export const LIMITS = {
  results: 20_000,
  answers: 20_000,
  examId: 200,
  examTitle: 500,
  eventId: 200,
  eventAt: 40,
  bookmarks: 50_000,
  bookmarkChars: 200,
  drafts: 20_000,
  draftKeyChars: 200,
  draftChars: 200_000,
  settings: 200,
  settingKeyChars: 100,
  settingChars: 2_000,
  course: 500,
  courseKeyChars: 20,
  deleted: 50_000,
} as const;

const FILE = /^[A-Za-z0-9_.-]{1,200}\.json$/;
const BAD_KEYS = new Set(['__proto__', 'constructor', 'prototype']);
const RESULT_NUMBERS = ['score', 'max_score', 'correct', 'wrong', 'skipped', 'time_used_sec', 'time_limit_sec'];
const GRADES = new Set(['no', 'part', 'ok']);
const PRACTICE = new Set(['correct', 'wrong']);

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

const list = (x: unknown, keep: (v: unknown) => boolean, max = Infinity): unknown[] => (Array.isArray(x) ? x.filter(keep).slice(0, max) : []);

/* the first `max` keys of a cleaned map */
function first(o: Obj, max: number): Obj {
  const keys = Object.keys(o);
  return keys.length > max ? Object.fromEntries(keys.slice(0, max).map(k => [k, o[k]])) : o;
}

const shortStr = (max: number) => (v: unknown) => typeof v === 'string' && v.length <= max;

/* a time the screens can format: new Date(x) of anything else throws "Invalid time value" and blanks every page */
const goodTime = (v: unknown) => typeof v === 'string' && v.length <= LIMITS.eventAt && Number.isFinite(Date.parse(v));

const ANSWER_STRINGS = ['id', 'topic', 'q', 'status', 'grade'];
const ANSWER_NUMBERS = ['n', 'chosen', 'correct_idx', 'marks', 'got'];

/* one answer of a result: each field the screens read has the type the app writes */
const goodAnswer = (a: unknown): boolean =>
  isObj(a) && ANSWER_STRINGS.every(k => optional(a[k], v => typeof v === 'string'))
  && ANSWER_NUMBERS.every(k => optional(a[k], isNum))
  && optional(a.options, o => Array.isArray(o) && o.every(x => typeof x === 'string'));

function goodResult(r: unknown): boolean {
  if (!isObj(r) || typeof r.file !== 'string' || !FILE.test(r.file)) return false;
  if (!goodTime(r.submitted_at)) return false;
  if (!(Array.isArray(r.answers) && r.answers.length <= LIMITS.answers && r.answers.every(goodAnswer))) return false;
  if (!optional(r.exam_id, shortStr(LIMITS.examId))) return false;
  if (!optional(r.exam_title, shortStr(LIMITS.examTitle))) return false;
  return RESULT_NUMBERS.every(k => optional(r[k], isNum));
}

const goodEvent = (e: unknown) => isObj(e) && shortStr(LIMITS.eventId)(e.id) && goodTime(e.at);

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

const SOURCES = ['previous', 'practice', 'both'];

const SETTINGS_CHECK: Record<string, (v: unknown) => boolean> = {
  profileName: shortStr(LIMITS.settingChars),
  questionSource: v => SOURCES.includes(v as string),
  wQuestionSource: v => SOURCES.includes(v as string),
  aiConsent: v => typeof v === 'boolean',
  aiFullMarks: v => isNum(v) && (v as number) >= 1 && (v as number) <= 100,
  wMinPerQ: v => isNum(v) && (v as number) >= 1 && (v as number) <= 180,
  wMarksPerQ: v => isNum(v) && (v as number) >= 1 && (v as number) <= 100,
};

const goodSetting = (v: unknown, k: string) =>
  k.length <= LIMITS.settingKeyChars && (Object.prototype.hasOwnProperty.call(SETTINGS_CHECK, k) ? SETTINGS_CHECK[k](v)
    : v === null || ['number', 'boolean'].includes(typeof v) || shortStr(LIMITS.settingChars)(v));

const goodClass = (c: unknown) =>
  isObj(c) && optional(c.t, isNum) && optional(c.d, isNum) && optional(c.done, v => typeof v === 'boolean') && optional(c.at, v => typeof v === 'string');

/* Progress that came from outside this browser (an imported file, the cloud copy): keep only entries of the
   shape the app writes, so a crafted file cannot break the screens or delete results under odd names. */
export function cleanProgress(raw: unknown): ProgressLike | null {
  if (!isObj(raw)) return null;
  const out: ProgressLike = {};
  if ('results' in raw) out.results = list(raw.results, goodResult, LIMITS.results) as ProgressLike['results'];
  if ('writtenResults' in raw) out.writtenResults = list(raw.writtenResults, goodResult, LIMITS.results).map(withAiAnswers) as ProgressLike['writtenResults'];
  if ('practice' in raw) out.practice = list(raw.practice, p => goodEvent(p) && PRACTICE.has((p as Obj).status as string)) as ProgressLike['practice'];
  if ('written' in raw) out.written = list(raw.written, w => goodEvent(w) && GRADES.has((w as Obj).grade as string)).map(withAi) as ProgressLike['written'];
  if ('bookmarks' in raw) out.bookmarks = list(raw.bookmarks, shortStr(LIMITS.bookmarkChars), LIMITS.bookmarks) as string[];
  if ('drafts' in raw) {
    const drafts = pick(raw.drafts, (v, k) => k.length <= LIMITS.draftKeyChars && shortStr(LIMITS.draftChars)(v));
    out.drafts = first(drafts, LIMITS.drafts) as ProgressLike['drafts'];
  }
  if ('settings' in raw) out.settings = first(pick(raw.settings, goodSetting), LIMITS.settings) as ProgressLike['settings'];
  if ('course' in raw) out.course = first(pick(raw.course, (v, k) => k.length <= LIMITS.courseKeyChars && goodClass(v)), LIMITS.course) as ProgressLike['course'];
  if ('memo' in raw) {
    const memo = pick(raw.memo, goodMemo) as Record<string, number>;
    const keys = Object.keys(memo);
    out.memo = keys.length > MAX_MEMO ? Object.fromEntries(keys.slice(0, MAX_MEMO).map(k => [k, memo[k]])) : memo;
  }
  if ('cards' in raw) out.cards = first(pick(raw.cards, goodCard), MAX_CARDS) as ProgressLike['cards'];
  if ('stamps' in raw) out.stamps = first(pick(raw.stamps, goodStamp), MAX_STAMPS) as ProgressLike['stamps'];
  if ('deleted' in raw) out.deleted = list(raw.deleted, f => typeof f === 'string' && FILE.test(f), LIMITS.deleted) as string[];
  return out;
}

/* How many of the results now in the store an import would delete through its "deleted" list */
export function importDeletes(current: { results?: { file?: string }[] | null; writtenResults?: { file?: string }[] | null }, incoming: ProgressLike | null): number {
  const gone = new Set(incoming?.deleted || []);
  if (!gone.size) return 0;
  return [...(current.results || []), ...(current.writtenResults || [])].filter(r => r.file && gone.has(r.file)).length;
}
