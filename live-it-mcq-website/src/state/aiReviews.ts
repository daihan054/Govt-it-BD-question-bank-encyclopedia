import type { AiReview } from '../lib/aiTypes';
import type { KVStorage } from './types';

/** Full AI reviews, on this device only: not part of KEEP, sync or export */
export const AI_REVIEWS_KEY = 'livemcq-ai-v1';
export const REVIEWS_PER_QUESTION = 3;

export function loadReviews(id: string, storage?: KVStorage | null): AiReview[] {
  throw new Error('not implemented');
}

export function saveReview(id: string, review: AiReview, storage?: KVStorage | null): void {
  throw new Error('not implemented');
}
