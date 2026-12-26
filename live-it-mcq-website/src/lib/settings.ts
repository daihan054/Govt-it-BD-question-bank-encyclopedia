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

export const perQSec = (s: FullSettings): number => Math.max(1, +s.perQSec || 36);

export const examMinutes = (n: number, s: FullSettings): number => (n * perQSec(s)) / 60;

export const gradable = (q: QuestionLike): boolean => q.answer !== null && q.options.length > 1;

export const isVisible = (q: QuestionLike | null | undefined, s: FullSettings): boolean => {
  if (!q) return false;
  const src = s.questionSource;
  return src === 'both' || src === q.source;
};

export const visibleBank = <Q extends QuestionLike>(bank: Q[], s: FullSettings): Q[] => bank.filter(q => isVisible(q, s));

export const examPool = <Q extends QuestionLike>(visible: Q[]): Q[] => visible.filter(q => gradable(q) && !q.conflict);
