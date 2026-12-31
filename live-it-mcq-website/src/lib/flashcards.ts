/* Flashcards: every MCQ answered wrong in an exam becomes a card, reviewed on a spaced schedule (a Leitner system) until
   it is answered right on six separate days in a row. Pure: unit tested in Node (flashcards.test.ts).

   A card's saved state is [box, due, at]:
   - box: 0..5 learning boxes, MASTERED once it passes the last box, HIDDEN when the user hides it ("I know this")
   - due: the Asia/Dhaka day number on which it is next shown
   - at: unix minutes of the last review (or hide), so a merge of two devices keeps the newest state per card
   A wrong answer in an exam taken after the card's last review puts the card back in box 0, due at once, even when it
   was mastered or hidden: the exam showed it is not known yet. Nothing is stored for a card never reviewed; its state is
   derived from the exam history. */

import type { CardState, Cards } from './cardState';

export type { CardState, Cards };
/* the same values as in cardState.ts (flashcards.test.ts checks); no runtime import, so node can load this file alone */
export const MASTERED = 6;
export const HIDDEN = -1;
const CARD_ID = /^[0-9a-f]{12}$/;

/* days until the next review once a card is answered right and moves into box n (box 0 is "due again today") */
export const BOX_DAYS = [0, 1, 3, 7, 14, 30];
export const SESSION_SIZE = 20;
/* a card answered wrong in a session comes back this many cards later in the same session */
export const AGAIN_GAP = 3;

const DAY_MS = 86_400_000;
const DHAKA_MS = 21_600_000;
export const dayOf = (ms: number): number => Math.floor((ms + DHAKA_MS) / DAY_MS);
export const minuteOf = (ms: number): number => Math.floor(ms / 60_000);

export type CardStatus = 'new' | 'due' | 'later' | 'mastered' | 'hidden';

export interface DeckCard {
  id: string;
  topic: string;
  box: number;
  due: number;
  status: CardStatus;
  /* times answered wrong in exams, and the last of them (ms) */
  wrongs: number;
  lastWrong: number;
  /* reviewed in Flashcards at least once since the last exam mistake */
  reviewed: boolean;
}

export interface WrongAnswer {
  id: string;
  topic: string;
  at: number;
}

type ResultLike = { submitted_at?: string; answers?: { id: string; topic?: string; status: string }[] | null };

/* every wrong exam answer, oldest first; an answer without a readable time counts as old (time 0) */
export function wrongAnswers(results: ResultLike[]): WrongAnswer[] {
  const out: WrongAnswer[] = [];
  for (const r of results) {
    const t = Date.parse(r.submitted_at || '');
    const at = Number.isFinite(t) ? t : 0;
    for (const a of r.answers || []) if (a && a.status === 'wrong' && CARD_ID.test(a.id)) out.push({ id: a.id, topic: a.topic || '', at });
  }
  return out.sort((x, y) => x.at - y.at);
}

/* the deck: one card per question answered wrong at least once, with its current status on `today` */
export function buildDeck(results: ResultLike[], cards: Cards | null | undefined, today: number, nowMs = Date.now()): DeckCard[] {
  const by = new Map<string, { topic: string; wrongs: number; lastWrong: number }>();
  for (const w of wrongAnswers(results)) {
    const c = by.get(w.id);
    if (c) {
      c.wrongs++;
      c.lastWrong = Math.max(c.lastWrong, w.at);
      if (w.topic) c.topic = w.topic;
    } else by.set(w.id, { topic: w.topic, wrongs: 1, lastWrong: w.at });
  }
  const out: DeckCard[] = [];
  for (const [id, c] of by) {
    const s = cards?.[id];
    /* minutes: a review in the same minute as the exam counts as after it */
    /* an exam stamped in the future (a device clock ahead) counts as now, so it cannot keep resetting the card */
    const fresh = !s || minuteOf(Math.min(c.lastWrong, nowMs)) > s[2];
    const box = fresh ? 0 : s[0];
    const due = fresh ? Math.min(today, dayOf(c.lastWrong)) : s[1];
    const status: CardStatus = box === HIDDEN ? 'hidden' : box >= MASTERED ? 'mastered'
      : due > today ? 'later' : fresh ? 'new' : 'due';
    out.push({ id, topic: c.topic, box, due, status, wrongs: c.wrongs, lastWrong: c.lastWrong, reviewed: !fresh });
  }
  return out;
}

export const isDue = (c: DeckCard): boolean => c.status === 'new' || c.status === 'due';

/* the order of a review session: the most overdue first, then the lowest box, the most mistakes, the latest mistake */
export function dueQueue(deck: DeckCard[], topic?: string | null): DeckCard[] {
  return deck
    .filter(c => isDue(c) && (!topic || c.topic === topic))
    .sort((a, b) => a.due - b.due || a.box - b.box || b.wrongs - a.wrongs || b.lastWrong - a.lastWrong || (a.id < b.id ? -1 : 1));
}

/* the state after one review: right moves the card up a box (past the last box it is mastered), wrong puts it back in
   box 0, due today */
export function reviewed(card: Pick<DeckCard, 'box'>, right: boolean, today: number, nowMs: number): CardState {
  const at = minuteOf(nowMs);
  if (!right) return [0, today, at];
  const box = Math.max(0, card.box) + 1;
  if (box >= MASTERED) return [MASTERED, today, at];
  return [box, today + BOX_DAYS[box], at];
}

export const hidden = (today: number, nowMs: number): CardState => [HIDDEN, today, minuteOf(nowMs)];
/* a hidden or mastered card back into the deck, due today */
export const restored = (today: number, nowMs: number): CardState => [0, today, minuteOf(nowMs)];

export interface DeckCounts {
  total: number;
  due: number;
  fresh: number;
  learning: number;
  mastered: number;
  hidden: number;
}

export function deckCounts(deck: DeckCard[]): DeckCounts {
  const n: DeckCounts = { total: 0, due: 0, fresh: 0, learning: 0, mastered: 0, hidden: 0 };
  for (const c of deck) {
    if (c.status === 'hidden') { n.hidden++; continue; }
    n.total++;
    if (c.status === 'mastered') n.mastered++;
    else {
      n.learning++;
      if (isDue(c)) n.due++;
      if (c.status === 'new') n.fresh++;
    }
  }
  return n;
}

/* how many cards fall due on each of the next `days` days (index 0 = today, overdue included) */
export function forecast(deck: DeckCard[], today: number, days = 7): number[] {
  const out = new Array(days).fill(0) as number[];
  for (const c of deck) {
    if (c.status === 'hidden' || c.status === 'mastered') continue;
    const i = Math.max(0, c.due - today);
    if (i < days) out[i]++;
  }
  return out;
}

/* the cards a result added or sent back to the deck: its wrong answers whose card was not already due from before */
export function addedBy(result: ResultLike, deckBefore: Pick<DeckCard, 'id'>[]): number {
  const had = new Set(deckBefore.map(c => c.id));
  return new Set((result.answers || []).filter(a => a && a.status === 'wrong' && CARD_ID.test(a.id) && !had.has(a.id)).map(a => a.id)).size;
}

/* In a session: a card answered wrong comes back AGAIN_GAP cards later; the queue is the ids still to show */
export function requeue(queue: string[], id: string, right: boolean): string[] {
  const rest = queue.filter(x => x !== id);
  if (right) return rest;
  const at = Math.min(AGAIN_GAP, rest.length);
  return [...rest.slice(0, at), id, ...rest.slice(at)];
}
