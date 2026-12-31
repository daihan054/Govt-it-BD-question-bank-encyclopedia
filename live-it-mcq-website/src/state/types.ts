export const LS_KEY = 'livemcq-state-v1';
export const KEEP = ['results', 'practice', 'written', 'writtenResults', 'drafts', 'bookmarks', 'settings', 'course', 'deleted', 'memo', 'stamps', 'cards'] as const;
export type KeepKey = (typeof KEEP)[number];

export type AnswerStatus = 'correct' | 'wrong' | 'skipped';
export type Grade = 'no' | 'part' | 'ok';
export type QuestionSource = 'previous' | 'practice' | 'both';

export interface Marks {
  correct: number;
  wrong: number;
}

export interface Scope {
  topic: string;
  sub: string;
}

export interface ResultAnswer {
  id: string;
  n: number;
  topic: string;
  chosen: number | null;
  correct_idx: number | null;
  status: AnswerStatus;
  q?: string;
  options?: string[];
}

export interface Result {
  exam_id: string;
  exam_title: string;
  submitted_at: string;
  time_used_sec: number;
  time_limit_sec: number;
  auto_submitted: boolean;
  marks: Marks;
  score: number;
  max_score: number;
  correct: number;
  wrong: number;
  skipped: number;
  answers: ResultAnswer[];
  scope?: Scope;
  file: string;
}
export type NewResult = Omit<Result, 'file'> & { file?: string };

export interface PracticeEvent {
  id: string;
  status: 'correct' | 'wrong';
  at: string;
}

/** Short AI marking result kept with a written grade or answer (synced). The full review stays on the device. */
export interface AiSummary {
  v: 1;
  m: string;
  got: number;
  of: number;
  conf: number;
  flags?: string[];
  miss?: string[];
  note?: string;
  at: string;
}

export interface WrittenGrade {
  id: string;
  grade: Grade;
  at: string;
  exam?: string;
  ai?: AiSummary;
}

export interface WrittenAnswer {
  id: string;
  n: number;
  topic: string;
  q: string;
  marks: number;
  got: number;
  grade: Grade;
  ai?: AiSummary;
}

export interface WrittenResult {
  exam_id: string;
  exam_title: string;
  submitted_at: string;
  time_used_sec: number;
  time_limit_sec: number;
  per_question: number;
  max_score: number;
  score: number;
  answers: WrittenAnswer[];
  file: string;
}
export type NewWrittenResult = Omit<WrittenResult, 'file'> & { file?: string };

export interface Settings {
  correct?: number;
  wrong?: number;
  cut?: number;
  examDate?: string;
  planStart?: string;
  questionSource?: QuestionSource;
  wQuestionSource?: QuestionSource;
  perQSec?: number;
  profileName?: string;
  removePractice?: boolean;
  practiceSet?: boolean;
  aiConsent?: boolean;
  aiFullMarks?: number;
  wMinPerQ?: number;
  wMarksPerQ?: number;
  [key: string]: unknown;
}

export interface CourseEntry {
  t?: number;
  d?: number;
  done?: boolean;
  at?: string;
}
export type Course = Record<string, CourseEntry>;
export type Drafts = Record<string, string>;
/** Reading-mode "memorized" marks: question id -> unix seconds; a negative value is an unmark at that time */
export type Memo = Record<string, number>;
/** When each bookmark ('b:<id>'), draft ('d:<id>') and setting ('s:<key>') last changed, unix ms; negative = removed (stamps.ts) */
export type Stamps = Record<string, number>;
export type Cards = Record<string, [number, number, number]>;

export interface Progress {
  results: Result[];
  practice: PracticeEvent[];
  written: WrittenGrade[];
  writtenResults: WrittenResult[];
  drafts: Drafts;
  bookmarks: string[];
  settings: Settings;
  course: Course;
  deleted?: string[];
  memo?: Memo;
  stamps?: Stamps;
  /** Flashcards: question id -> [box, due day, unix minutes of the last review] (src/lib/flashcards.ts) */
  cards?: Cards;
}

export interface RunningExam {
  id: string;
  title: string;
  minutes: number;
  ids: string[];
  marks: Marks;
  startedAt: number;
  answers: Record<string, number>;
  scope: Scope | null;
  /* 'custom': started from the v4 Custom Exam form, so cancelling goes back to it (other exams share the id 'custom') */
  from?: 'custom';
}

export interface RunningWritten {
  id: string;
  title: string;
  minutes: number;
  marks: number;
  ids: string[];
  startedAt: number;
}

export type Change =
  | { url: '/api/results'; data: NewResult }
  | { url: '/api/written-results'; data: NewWrittenResult }
  | { url: '/api/practice'; data: PracticeEvent[] }
  | { url: '/api/written-grade'; data: WrittenGrade[] }
  | { url: '/api/drafts'; data: Drafts }
  | { url: '/api/bookmarks'; data: string[] }
  | { url: '/api/settings'; data: Settings }
  | { url: '/api/course'; data: Course }
  | { url: '/api/memo'; data: Memo }
  | { url: '/api/cards'; data: Cards }
  | { url: '/api/delete-results'; data: { files: string[] } };

export interface KVStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}
