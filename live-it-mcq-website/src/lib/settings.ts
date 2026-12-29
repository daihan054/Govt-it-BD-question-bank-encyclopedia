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

export const gradable = (q: QuestionLike): boolean => q.answer !== null && q.options.length > 1;

export const isVisible = (q: QuestionLike | null | undefined, s: FullSettings): boolean => {
  if (!q) return false;
  const src = s.questionSource;
  return src === 'both' || src === q.source;
};

export const visibleBank = <Q extends QuestionLike>(bank: Q[], s: FullSettings): Q[] => bank.filter(q => isVisible(q, s));

export const examPool = <Q extends QuestionLike>(visible: Q[]): Q[] => visible.filter(q => gradable(q) && !q.conflict);
