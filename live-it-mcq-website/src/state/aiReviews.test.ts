/// <reference types="node" />
import assert from 'node:assert/strict';
import { test } from 'node:test';
import type { AiReview } from '../lib/aiTypes';
import { AI_REVIEWS_KEY, loadReviews, MAX_REVIEW_CHARS, REVIEWS_PER_QUESTION, saveReview } from './aiReviews';
import { KEEP, type KVStorage } from './types';

const mem = (init?: Record<string, string>): KVStorage & { data: Map<string, string>; fail: boolean } => {
  const data = new Map<string, string>(Object.entries(init || {}));
  const s = {
    data,
    fail: false,
    getItem: (k: string) => data.get(k) ?? null,
    setItem: (k: string, v: string) => {
      if (s.fail) throw new Error('QuotaExceededError');
      data.set(k, v);
    },
    removeItem: (k: string) => void data.delete(k),
  };
  return s;
};

const review = (at: string, extra: Partial<AiReview> = {}): AiReview => ({
  v: 1, model: 'gemini-3.8-flash', at, pages: 1, readable: 'yes', transcription: 't', rubric: [], marks: 5, fullMarks: 10, grade: 'part',
  marksReason: '', relevance: '', structure: '', dataRefs: '', threeChanges: [], redInk: [], pageMarks: [], missing: [], improved: '', confidence: 0.5, flags: [],
  ...extra,
});

const iso = (n: number) => new Date(Date.UTC(2026, 11, 1) + n * 60000).toISOString();

test('reviews are kept per question, newest first, at most three', () => {
  const s = mem();
  assert.equal(AI_REVIEWS_KEY, 'livemcq-ai-v1');
  assert.ok(!(KEEP as readonly string[]).includes(AI_REVIEWS_KEY));
  assert.deepEqual(loadReviews('q1', s), []);
  for (let i = 0; i < 5; i++) saveReview('q1', review(iso(i)), s);
  saveReview('q2', review(iso(9)), s);
  assert.deepEqual(loadReviews('q1', s).map(r => r.at), [iso(4), iso(3), iso(2)]);
  assert.equal(loadReviews('q1', s).length, REVIEWS_PER_QUESTION);
  assert.deepEqual(loadReviews('q2', s), [review(iso(9))]);
  assert.deepEqual(Object.keys(JSON.parse(s.data.get(AI_REVIEWS_KEY) as string)), ['q1', 'q2']);
});

test('over about 1 MB the oldest reviews of any question go first', () => {
  const s = mem();
  const big = 'x'.repeat(300_000);
  saveReview('old', review(iso(0), { transcription: big }), s);
  saveReview('mid', review(iso(1), { transcription: big }), s);
  saveReview('new', review(iso(2), { transcription: big }), s);
  saveReview('old', review(iso(3), { transcription: big }), s);
  const all = JSON.parse(s.data.get(AI_REVIEWS_KEY) as string);
  assert.ok((s.data.get(AI_REVIEWS_KEY) as string).length <= MAX_REVIEW_CHARS);
  assert.deepEqual(loadReviews('old', s).map(r => r.at), [iso(3)]);
  assert.deepEqual(loadReviews('mid', s).map(r => r.at), [iso(1)]);
  assert.deepEqual(loadReviews('new', s).map(r => r.at), [iso(2)]);
  assert.deepEqual(Object.keys(all).sort(), ['mid', 'new', 'old']);
  saveReview('x', review(iso(4), { transcription: big }), s);
  assert.deepEqual(loadReviews('mid', s), []);
  assert.ok(!('mid' in JSON.parse(s.data.get(AI_REVIEWS_KEY) as string)));
});

test('missing or broken storage and broken JSON never throw', () => {
  assert.deepEqual(loadReviews('q', null), []);
  assert.doesNotThrow(() => saveReview('q', review(iso(0)), null));
  for (const bad of ['{bad', 'null', '[1,2]', '"x"', '{"q":"x","r":[1,null,"s"]}']) {
    const s = mem({ [AI_REVIEWS_KEY]: bad });
    assert.deepEqual(loadReviews('q', s), []);
    assert.deepEqual(loadReviews('r', s), []);
    saveReview('q', review(iso(1)), s);
    assert.deepEqual(loadReviews('q', s), [review(iso(1))]);
  }
  const s = mem();
  s.fail = true;
  assert.doesNotThrow(() => saveReview('q', review(iso(0)), s));
  assert.deepEqual(loadReviews('q', s), []);
  const throwing: KVStorage = {
    getItem: () => {
      throw new Error('SecurityError');
    },
    setItem: () => {
      throw new Error('SecurityError');
    },
    removeItem: () => {},
  };
  assert.deepEqual(loadReviews('q', throwing), []);
  assert.doesNotThrow(() => saveReview('q', review(iso(0)), throwing));
});

test('odd question ids cannot touch prototypes', () => {
  const s = mem({ [AI_REVIEWS_KEY]: '{"__proto__":[{"at":"x"}],"q":[{"at":"y"}]}' });
  assert.deepEqual(loadReviews('__proto__', s), []);
  assert.deepEqual(loadReviews('toString', s), []);
  saveReview('__proto__', review(iso(0)), s);
  saveReview('q', review(iso(1)), s);
  assert.deepEqual(Object.keys(JSON.parse(s.data.get(AI_REVIEWS_KEY) as string)), ['q']);
  assert.equal(({} as Record<string, unknown>).at, undefined);
});
