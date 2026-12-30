import type { QuestionSource, Settings } from '../state/types';

export interface FullSettings extends Settings {
  correct: number;
  wrong: number;
  cut: number;
  examDate: string;
  questionSource: QuestionSource;
  perQSec: number;
}

export interface QuestionLike {
  id: string;
  topic: string;
  sub: string;
  options: string[];
  answer: number | null;
  source?: string;
  conflict?: unknown;
}

export function withDefaults(raw: Settings | null | undefined): FullSettings {
  const s = Object.assign({ correct: 1, wrong: 0.25, cut: 50, examDate: '', questionSource: 'both', perQSec: 36 }, raw) as FullSettings;
  if (raw && raw.questionSource === undefined) {
    if (raw.removePractice !== undefined) s.questionSource = raw.removePractice ? 'previous' : 'both';
    else if (raw.practiceSet !== undefined) s.questionSource = raw.practiceSet ? 'both' : 'previous';
  }
  return s;
}

const SOURCES: readonly QuestionSource[] = ['previous', 'practice', 'both'];

/* the written section's question source: its own setting; until the user sets it, the MCQ one (the single setting
   both sections used before they were split) */
export const wSource = (s: Pick<FullSettings, 'questionSource' | 'wQuestionSource'>): QuestionSource =>
  SOURCES.includes(s.wQuestionSource as QuestionSource) ? (s.wQuestionSource as QuestionSource)
    : SOURCES.includes(s.questionSource) ? s.questionSource : 'both';

export const perQSec = (s: FullSettings): number => Math.max(1, +s.perQSec || 36);

export const examMinutes = (n: number, s: FullSettings): number => (n * perQSec(s)) / 60;

const clampTo = (v: unknown, lo: number, hi: number, d: number): number => {
  const x = +(v as number);
  return Number.isFinite(x) && x > 0 ? Math.min(hi, Math.max(lo, x)) : d;
};

/* written exams: minutes and marks per question (Written settings); defaults here, so withDefaults stays as app.js had it */
export const W_MIN_LIMITS = [1, 180] as const;
export const W_MARK_LIMITS = [1, 100] as const;
export const wMinPerQ = (s: Pick<FullSettings, 'wMinPerQ'>): number => clampTo(s.wMinPerQ, W_MIN_LIMITS[0], W_MIN_LIMITS[1], 9);
export const wMarksPerQ = (s: Pick<FullSettings, 'wMarksPerQ'>): number => clampTo(s.wMarksPerQ, W_MARK_LIMITS[0], W_MARK_LIMITS[1], 10);
export const writtenMinutes = (n: number, s: Pick<FullSettings, 'wMinPerQ'>): number => n * wMinPerQ(s);

/* the Settings form's fields as typed */
export interface SettingsFields {
  correct: string;
  wrong: string;
  cut: string;
  pqs: string;
  source: QuestionSource | '';
  wsource?: QuestionSource | '';
  wmin?: string;
  wmarks?: string;
}

/* a typed number: Bengali digits (০-৯, from a Bengali keyboard) are read as 0-9 */
export const typedNumber = (v: string | undefined): number =>
  +String(v ?? '').trim().replace(/[\u09e6-\u09ef]/g, d => String(d.charCodeAt(0) - 0x09e6));

/* the change the Settings form's Save writes (app.js's #save): an empty or unreadable field takes the default; marks per
   correct answer stay positive and the target stays within 0-100 % */
export const settingsChange = (f: SettingsFields): Settings => ({
  correct: Math.abs(typedNumber(f.correct)) || 1,
  wrong: Math.abs(typedNumber(f.wrong) || 0),
  cut: Math.min(100, Math.max(0, typedNumber(f.cut) || 0)),
  perQSec: Math.max(1, typedNumber(f.pqs) || 36),
  questionSource: f.source || 'both',
  ...(f.wsource === undefined ? {} : { wQuestionSource: f.wsource || 'both' }),
  ...(f.wmin === undefined ? {} : { wMinPerQ: clampTo(typedNumber(f.wmin), W_MIN_LIMITS[0], W_MIN_LIMITS[1], 9) }),
  ...(f.wmarks === undefined ? {} : { wMarksPerQ: clampTo(typedNumber(f.wmarks), W_MARK_LIMITS[0], W_MARK_LIMITS[1], 10) }),
});

export const gradable = (q: QuestionLike): boolean => q.answer !== null && q.options.length > 1;

export const isVisible = (q: QuestionLike | null | undefined, s: FullSettings): boolean => {
  if (!q) return false;
  const src = s.questionSource;
  return src === 'both' || src === q.source;
};

export const visibleBank = <Q extends QuestionLike>(bank: Q[], s: FullSettings): Q[] => bank.filter(q => isVisible(q, s));

export const examPool = <Q extends QuestionLike>(visible: Q[]): Q[] => visible.filter(q => gradable(q) && !q.conflict);
