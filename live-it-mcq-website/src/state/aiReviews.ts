import type { AiReview } from '../lib/aiTypes';
import type { KVStorage } from './types';

/** Full AI reviews, on this device only: not part of KEEP, sync or export */
export const AI_REVIEWS_KEY = 'livemcq-ai-v1';
export const REVIEWS_PER_QUESTION = 3;
export const MAX_REVIEW_CHARS = 1_000_000;

type Reviews = Record<string, AiReview[]>;

const BAD_KEYS = new Set(['__proto__', 'constructor', 'prototype']);

const browserStorage = (): KVStorage | null => {
  try {
    return typeof localStorage === 'undefined' ? null : localStorage;
  } catch (e) {
    return null;
  }
};

const isObj = (x: unknown): x is Record<string, unknown> => !!x && typeof x === 'object' && !Array.isArray(x);

function readAll(storage: KVStorage | null): Reviews {
  const out: Reviews = Object.create(null);
  let raw: unknown = null;
  try {
    raw = storage ? JSON.parse(storage.getItem(AI_REVIEWS_KEY) as string) : null;
  } catch (e) {
    return out;
  }
  if (!isObj(raw)) return out;
  for (const id of Object.keys(raw)) {
    const list = raw[id];
    if (BAD_KEYS.has(id) || !Array.isArray(list)) continue;
    const good = list.filter(isObj).slice(0, REVIEWS_PER_QUESTION) as unknown as AiReview[];
    if (good.length) out[id] = good;
  }
  return out;
}

/* Drops the oldest review of all questions; false when nothing is left */
function dropOldest(all: Reviews): boolean {
  let best: { id: string; i: number; at: string } | null = null;
  for (const id of Object.keys(all)) {
    for (let i = 0; i < all[id].length; i++) {
      const r = all[id][i];
      const at = typeof r.at === 'string' ? r.at : '';
      if (!best || at < best.at || (at === best.at && id === best.id && i > best.i)) best = { id, i, at };
    }
  }
  if (!best) return false;
  const { id, i } = best;
  all[id].splice(i, 1);
  if (!all[id].length) delete all[id];
  return true;
}

/** Newest first, at most REVIEWS_PER_QUESTION */
export function loadReviews(id: string, storage: KVStorage | null = browserStorage()): AiReview[] {
  return readAll(storage)[id] || [];
}

export function saveReview(id: string, review: AiReview, storage: KVStorage | null = browserStorage()): void {
  if (!storage || BAD_KEYS.has(id)) return;
  const all = readAll(storage);
  all[id] = [review, ...(all[id] || [])].slice(0, REVIEWS_PER_QUESTION);
  let text = JSON.stringify(all);
  while (text.length > MAX_REVIEW_CHARS && dropOldest(all)) text = JSON.stringify(all);
  try {
    storage.setItem(AI_REVIEWS_KEY, text);
  } catch (e) {}
}
