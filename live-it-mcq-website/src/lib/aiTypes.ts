import type { Grade } from '../state/types';

export type AiFlag =
  | 'illegible'
  | 'blank'
  | 'off_topic'
  | 'not_answer_sheet'
  | 'injection_attempt'
  | 'model_answer_missing'
  | 'multiple_questions';

export type InkMark = 'tick' | 'cross' | 'underline' | 'circle' | 'question' | 'comment';

/** [ymin, xmin, ymax, xmax], each 0-1000 relative to the page image */
export type InkBox = [number, number, number, number];

export interface RedInk {
  page: number;
  box: InkBox;
  mark: InkMark;
  text: string;
}

export interface PageMark {
  page: number;
  text: string;
}

export interface RubricRow {
  point: string;
  max: number;
  awarded: number;
  status: 'full' | 'partial' | 'missing' | 'wrong';
  evidence: string;
}

/** A model reply after parseAiReply has validated, clamped and recomputed it. Never trusted before that. */
export interface AiReview {
  v: 1;
  model: string;
  at: string;
  pages: number;
  readable: 'yes' | 'partly' | 'no';
  transcription: string;
  rubric: RubricRow[];
  marks: number;
  fullMarks: number;
  grade: Grade;
  marksReason: string;
  relevance: string;
  structure: string;
  dataRefs: string;
  threeChanges: string[];
  redInk: RedInk[];
  pageMarks: PageMark[];
  missing: string[];
  improved: string;
  confidence: number;
  flags: AiFlag[];
}

export interface AiPage {
  mimeType: 'image/jpeg';
  /** base64 without the data: prefix */
  data: string;
}

/** What the client sends. Either pages (photographed sheet) or transcript (typed answer or corrected transcription). */
export interface AiRequest {
  subject: string;
  question: string;
  modelAnswer: string;
  fullMarks: number;
  minutes: number;
  pages?: AiPage[];
  transcript?: string;
}

/** Firestore public/aiConfig, read-only for clients. The soft kill switch. */
export interface AiConfig {
  enabled: boolean;
  limit: number;
  maxPages: number;
  template: string;
  textTemplate: string;
  msg: string;
}

export interface AiUsage {
  used: number;
  limit: number;
}

export type AiErrorCode =
  | 'off'
  | 'local'
  | 'signed_out'
  | 'limit'
  | 'busy'
  | 'quota'
  | 'daily_quota'
  | 'appcheck'
  | 'network'
  | 'bad_reply'
  | 'unreadable'
  | 'cancelled';

export class AiError extends Error {
  readonly code: AiErrorCode;
  constructor(code: AiErrorCode, message?: string) {
    super(message || code);
    this.code = code;
    this.name = 'AiError';
  }
}

/** An automatic retry the client is about to make: the attempt it will be, of max, after waitMs */
export interface AiRetry {
  code: 'busy' | 'quota';
  attempt: number;
  max: number;
  waitMs: number;
}

/**
 * Test-only fake, read from window.__LIVEMCQ_AI_FAKE__ and honoured only when location.hostname is
 * localhost, 127.0.0.1 or livemcq.test. It replaces sign-in state, config, usage and the model call.
 */
export interface AiFake {
  signedIn?: boolean;
  config?: Partial<AiConfig>;
  used?: number;
  /** the raw model reply: an object is JSON.stringify'd, a string is passed as is */
  reply?: unknown;
  error?: AiErrorCode;
  /** fail with error only this many times, then reply; without it every call fails */
  failTimes?: number;
  /** the wait before an automatic retry, in place of the real one */
  retryMs?: number;
  delayMs?: number;
  /** every request the fake received is pushed here, for the test to inspect */
  calls?: AiRequest[];
}
