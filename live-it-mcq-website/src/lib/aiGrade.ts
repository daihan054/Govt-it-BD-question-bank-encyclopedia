import type { AiSummary } from '../state/types';
import { AiError, type AiFlag, type AiRequest, type AiReview, type InkBox } from './aiTypes';

export const KNOWN_FLAGS: readonly AiFlag[] = [
  'illegible',
  'blank',
  'off_topic',
  'not_answer_sheet',
  'injection_attempt',
  'model_answer_missing',
  'multiple_questions',
];

/** BPSC-style: 200 marks in 4 hours */
export const MIN_PER_MARK = 1.2;
export const MAX_PAGES = 4;
export const DAILY_LIMIT = 10;
export const IMAGE_LONG_EDGE = 2000;

export const SYSTEM_PROMPT = '';
export const USER_PROMPT = '';
export const TEXT_USER_PROMPT = '';
export const OUTPUT_SCHEMA: Record<string, unknown> = {};

export function minutesFor(fullMarks: number, minPerMark: number = MIN_PER_MARK): number {
  throw new Error('not implemented');
}

export function fitSize(w: number, h: number, max: number = IMAGE_LONG_EDGE): { w: number; h: number } {
  throw new Error('not implemented');
}

/** Day number in Asia/Dhaka (UTC+6) as a string; the same key firestore.rules computes for users/{uid}/aiUsage/{day} */
export function dhakaDay(now: Date = new Date()): string {
  throw new Error('not implemented');
}

/** Validate, clamp and recompute a raw model reply. Throws AiError('bad_reply') when it cannot be used. */
export function parseAiReply(raw: string, req: AiRequest, model: string, now: Date = new Date()): AiReview {
  throw new AiError('bad_reply');
}

/** The short, synced form of a review, at most about 1 KB */
export function toSummary(r: AiReview): AiSummary {
  throw new Error('not implemented');
}

/** Pixel rectangle of a 0-1000 box on an image drawn at w x h */
export function inkRect(box: InkBox, w: number, h: number): { x: number; y: number; width: number; height: number } {
  throw new Error('not implemented');
}

/** Which margin a comment for this box goes in */
export function marginSide(box: InkBox): 'left' | 'right' {
  throw new Error('not implemented');
}
