/// <reference types="node" />
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { dhakaDay } from './aiGrade';
import {
  addedBy, AGAIN_GAP, BOX_DAYS, buildDeck, dayOf, deckCounts, dueQueue, forecast, hidden, HIDDEN, MASTERED, minuteOf, requeue, restored, reviewed, SESSION_SIZE, wrongAnswers,
} from './flashcards';
import * as cardState from './cardState';
import { goodCard, mergeCards } from './cardState';
import type { CardState, DeckCard } from './flashcards';

const A = 'aaaaaaaaaaaa', B = 'bbbbbbbbbbbb', C = 'cccccccccccc', D = 'dddddddddddd', E = 'eeeeeeeeeeee';
const NOW = Date.parse('2026-12-31T10:00:00.000Z');
const TODAY = dayOf(NOW);
const MIN = 60_000, DAY = 86_400_000;
/* buildDeck as of a clock far ahead, so the fixed test times are never in the future */
const deckAt = (r: Parameters<typeof buildDeck>[0], c: Parameters<typeof buildDeck>[1], t: number) => buildDeck(r, c, t, Infinity);
const iso = (ms: number) => new Date(ms).toISOString();

type Ans = { id: string; topic?: string; status: string };
const result = (at: number | string, answers: Ans[]) => ({ submitted_at: typeof at === 'number' ? iso(at) : at, answers });
const wrong = (id: string, topic = 'database'): Ans => ({ id, topic, status: 'wrong' });
const right = (id: string, topic = 'database'): Ans => ({ id, topic, status: 'correct' });

const card = (id: string, extra: Partial<DeckCard> = {}): DeckCard =>
  ({ id, topic: 'database', box: 0, due: TODAY, status: 'new', wrongs: 1, lastWrong: NOW, reviewed: false, ...extra });

test('constants', () => {
  assert.deepEqual(BOX_DAYS, [0, 1, 3, 7, 14, 30]);
  assert.equal(MASTERED, 6);
  assert.equal(HIDDEN, -1);
  assert.equal(SESSION_SIZE, 20);
  assert.equal(AGAIN_GAP, 3);
});

test('dayOf: the Asia/Dhaka day, the same number as dhakaDay in aiGrade.ts', () => {
  const times = [0, NOW, Date.parse('2026-12-31T17:59:59.999Z'), Date.parse('2026-12-31T18:00:00.000Z'), Date.parse('2024-02-29T23:30:00Z'), 1_700_000_000_123];
  for (const ms of times) assert.equal(String(dayOf(ms)), dhakaDay(new Date(ms)), iso(ms));
  /* midnight in Dhaka is 18:00 UTC: the day changes there */
  assert.equal(dayOf(Date.parse('2026-12-31T18:00:00.000Z')) - dayOf(Date.parse('2026-12-31T17:59:59.999Z')), 1);
  assert.equal(dayOf(Date.parse('2026-12-31T00:00:00.000Z')), dayOf(Date.parse('2026-12-31T17:59:00.000Z')));
  assert.equal(minuteOf(NOW + 59_999), minuteOf(NOW));
  assert.equal(minuteOf(NOW + MIN), minuteOf(NOW) + 1);
});

test('wrongAnswers: only wrong answers with a card id, oldest first, an unreadable time counts as 0', () => {
  const out = wrongAnswers([
    result(NOW, [wrong(A), right(B), { id: C, status: 'skipped' }, wrong('abc'), wrong('AAAAAAAAAAAA'), wrong(D + '0'), { id: E, status: 'wrong' }]),
    result(NOW - DAY, [wrong(B, 'os')]),
    result('not a date', [wrong(C)]),
    { answers: [wrong(D)] },
    { submitted_at: iso(NOW), answers: null },
    { submitted_at: iso(NOW) },
    result(NOW, [null as unknown as Ans]),
  ]);
  assert.deepEqual(out, [
    { id: C, topic: 'database', at: 0 },
    { id: D, topic: 'database', at: 0 },
    { id: B, topic: 'os', at: NOW - DAY },
    { id: A, topic: 'database', at: NOW },
    { id: E, topic: '', at: NOW },
  ]);
  assert.deepEqual(wrongAnswers([]), []);
});

test('buildDeck: a question answered wrong becomes a new card, due on the day of the mistake', () => {
  const deck = deckAt([result(NOW, [wrong(A), right(B)])], undefined, TODAY);
  assert.deepEqual(deck, [{ id: A, topic: 'database', box: 0, due: TODAY, status: 'new', wrongs: 1, lastWrong: NOW, reviewed: false }]);
  const old = deckAt([result(NOW - 3 * DAY, [wrong(A)])], {}, TODAY)[0];
  assert.equal(old.status, 'new');
  assert.equal(old.due, TODAY - 3);
  /* a mistake stamped in the future (a skewed clock) is still due today, not later */
  const ahead = deckAt([result(NOW + 5 * DAY, [wrong(A)])], null, TODAY)[0];
  assert.equal(ahead.due, TODAY);
  assert.equal(ahead.status, 'new');
  assert.deepEqual(deckAt([], { [A]: [1, TODAY, 1] }, TODAY), []);
});

test('buildDeck: wrongs count every mistake, the latest mistake and the latest topic are kept', () => {
  const deck = deckAt([result(NOW, [wrong(A, 'os')]), result(NOW - DAY, [wrong(A, 'database')]), result(NOW - 2 * DAY, [wrong(A, '')])], undefined, TODAY);
  assert.equal(deck.length, 1);
  assert.equal(deck[0].wrongs, 3);
  assert.equal(deck[0].lastWrong, NOW);
  assert.equal(deck[0].topic, 'os');
});

test('buildDeck: a saved review state decides the status', () => {
  const exam = [result(NOW - 10 * DAY, [wrong(A), wrong(B), wrong(C), wrong(D), wrong(E)])];
  const at = minuteOf(NOW - DAY);
  const cards: Record<string, CardState> = {
    [A]: [1, TODAY, at],
    [B]: [2, TODAY - 2, at],
    [C]: [3, TODAY + 7, at],
    [D]: [MASTERED, TODAY - 1, at],
    [E]: [HIDDEN, TODAY - 1, at],
  };
  const deck = Object.fromEntries(deckAt(exam, cards, TODAY).map(c => [c.id, c]));
  assert.deepEqual([A, B, C, D, E].map(id => deck[id].status), ['due', 'due', 'later', 'mastered', 'hidden']);
  assert.deepEqual([A, B, C, D, E].map(id => deck[id].box), [1, 2, 3, MASTERED, HIDDEN]);
  assert.deepEqual([A, B, C].map(id => deck[id].due), [TODAY, TODAY - 2, TODAY + 7]);
  assert.ok([A, B, C, D, E].every(id => deck[id].reviewed));
});

test('buildDeck: an exam mistake after the last review puts the card back in box 0, due at once', () => {
  const reviewAt = NOW - 2 * DAY;
  for (const s of [[3, TODAY + 5, minuteOf(reviewAt)], [MASTERED, TODAY, minuteOf(reviewAt)], [HIDDEN, TODAY, minuteOf(reviewAt)]] as CardState[]) {
    const c = deckAt([result(NOW - 20 * DAY, [wrong(A)]), result(NOW, [wrong(A)])], { [A]: s }, TODAY)[0];
    assert.deepEqual([c.box, c.due, c.status, c.reviewed, c.wrongs], [0, TODAY, 'new', false, 2], JSON.stringify(s));
  }
  /* a mistake made before the review does not reset it */
  const before = deckAt([result(reviewAt - MIN, [wrong(A)])], { [A]: [3, TODAY + 5, minuteOf(reviewAt)] }, TODAY)[0];
  assert.deepEqual([before.box, before.status], [3, 'later']);
});

test('buildDeck: a mistake in the same minute as the review counts as before it', () => {
  const m = Math.floor(NOW / MIN) * MIN;
  const same = deckAt([result(m + 59_000, [wrong(A)])], { [A]: [2, TODAY + 3, minuteOf(m)] }, TODAY)[0];
  assert.deepEqual([same.box, same.due, same.status, same.reviewed], [2, TODAY + 3, 'later', true]);
  const next = deckAt([result(m + MIN, [wrong(A)])], { [A]: [2, TODAY + 3, minuteOf(m)] }, TODAY)[0];
  assert.deepEqual([next.box, next.status], [0, 'new']);
});

test('buildDeck: an unreadable exam time never resets a reviewed card', () => {
  const c = deckAt([result('zzz', [wrong(A)])], { [A]: [4, TODAY + 14, 0] }, TODAY)[0];
  assert.deepEqual([c.box, c.status], [4, 'later']);
  const fresh = deckAt([result('zzz', [wrong(A)])], undefined, TODAY)[0];
  assert.deepEqual([fresh.due, fresh.status], [0, 'new']);
});

test('reviewed: right climbs the box ladder 0 -> 5, then mastered; due is today + BOX_DAYS', () => {
  let box = 0;
  const seen: CardState[] = [];
  for (let i = 0; i < 6; i++) {
    const s = reviewed({ box }, true, TODAY, NOW);
    seen.push(s);
    box = s[0];
  }
  const at = minuteOf(NOW);
  assert.deepEqual(seen, [
    [1, TODAY + 1, at], [2, TODAY + 3, at], [3, TODAY + 7, at], [4, TODAY + 14, at], [5, TODAY + 30, at], [MASTERED, TODAY, at],
  ]);
  for (let b = 1; b < 5; b++) assert.equal(reviewed({ box: b }, true, TODAY, NOW)[1], TODAY + BOX_DAYS[b + 1]);
  assert.equal(reviewed({ box: MASTERED }, true, TODAY, NOW)[0], MASTERED);
  /* a hidden card answered right starts again from box 1 */
  assert.deepEqual(reviewed({ box: HIDDEN }, true, TODAY, NOW), [1, TODAY + 1, at]);
});

test('reviewed: wrong resets to box 0, due today', () => {
  for (const box of [0, 1, 3, 5, MASTERED, HIDDEN]) assert.deepEqual(reviewed({ box }, false, TODAY, NOW), [0, TODAY, minuteOf(NOW)], String(box));
});

test('hidden and restored', () => {
  assert.deepEqual(hidden(TODAY, NOW), [HIDDEN, TODAY, minuteOf(NOW)]);
  assert.deepEqual(restored(TODAY, NOW), [0, TODAY, minuteOf(NOW)]);
  /* a card restored after a hide in the same exam history is due again */
  const exam = [result(NOW - DAY, [wrong(A)])];
  assert.equal(deckAt(exam, { [A]: hidden(TODAY, NOW) }, TODAY)[0].status, 'hidden');
  const back = deckAt(exam, { [A]: restored(TODAY, NOW) }, TODAY)[0];
  assert.deepEqual([back.box, back.due, back.status], [0, TODAY, 'due']);
});

test('dueQueue: only due cards, most overdue first, then lowest box, most mistakes, latest mistake, id', () => {
  const deck = [
    card('a1', { due: TODAY, box: 2, status: 'due' }),
    card('a2', { due: TODAY - 3, box: 4, status: 'due' }),
    card('a3', { due: TODAY, box: 0, wrongs: 1 }),
    card('a4', { due: TODAY, box: 0, wrongs: 3 }),
    card('a5', { due: TODAY, box: 0, wrongs: 1, lastWrong: NOW + 1 }),
    card('a0', { due: TODAY, box: 0, wrongs: 1 }),
    card('l', { due: TODAY + 1, box: 1, status: 'later' }),
    card('m', { due: TODAY - 9, box: MASTERED, status: 'mastered' }),
    card('h', { due: TODAY - 9, box: HIDDEN, status: 'hidden' }),
    card('o', { due: TODAY - 1, topic: 'os', status: 'due', box: 1 }),
  ];
  assert.deepEqual(dueQueue(deck).map(c => c.id), ['a2', 'o', 'a4', 'a5', 'a0', 'a3', 'a1']);
  assert.deepEqual(dueQueue(deck, 'os').map(c => c.id), ['o']);
  assert.deepEqual(dueQueue(deck, 'database').map(c => c.id), ['a2', 'a4', 'a5', 'a0', 'a3', 'a1']);
  assert.deepEqual(dueQueue(deck, null).length, 7);
  assert.deepEqual(dueQueue(deck, 'nope'), []);
  assert.deepEqual(dueQueue([]), []);
});

test('deckCounts', () => {
  const deck = [
    card('n1'), card('n2'),
    card('d1', { status: 'due', box: 2, reviewed: true }),
    card('l1', { status: 'later', box: 3, due: TODAY + 3 }),
    card('m1', { status: 'mastered', box: MASTERED }),
    card('h1', { status: 'hidden', box: HIDDEN }), card('h2', { status: 'hidden', box: HIDDEN }),
  ];
  assert.deepEqual(deckCounts(deck), { total: 5, due: 3, fresh: 2, learning: 4, mastered: 1, hidden: 2 });
  assert.deepEqual(deckCounts([]), { total: 0, due: 0, fresh: 0, learning: 0, mastered: 0, hidden: 0 });
});

test('forecast: cards due on each of the next days, overdue in today, hidden and mastered and far ones left out', () => {
  const deck = [
    card('t', { due: TODAY }), card('o', { due: TODAY - 5, status: 'due' }),
    card('t1', { due: TODAY + 1, status: 'later' }), card('t3', { due: TODAY + 3, status: 'later' }), card('t3b', { due: TODAY + 3, status: 'later' }),
    card('t6', { due: TODAY + 6, status: 'later' }), card('t7', { due: TODAY + 7, status: 'later' }), card('t30', { due: TODAY + 30, status: 'later' }),
    card('m', { due: TODAY, status: 'mastered', box: MASTERED }), card('h', { due: TODAY + 1, status: 'hidden', box: HIDDEN }),
  ];
  assert.deepEqual(forecast(deck, TODAY), [2, 1, 0, 2, 0, 0, 1]);
  assert.deepEqual(forecast(deck, TODAY, 8), [2, 1, 0, 2, 0, 0, 1, 1]);
  assert.deepEqual(forecast(deck, TODAY, 2), [2, 1]);
  assert.deepEqual(forecast([], TODAY), [0, 0, 0, 0, 0, 0, 0]);
});

test('addedBy: distinct wrong answers of a result that were not in the deck before', () => {
  const r = result(NOW, [wrong(A), wrong(A), wrong(B), right(C), { id: D, status: 'skipped' }, wrong(E)]);
  assert.equal(addedBy(r, []), 3);
  assert.equal(addedBy(r, [{ id: A }, { id: C }]), 2);
  assert.equal(addedBy(r, [{ id: A }, { id: B }, { id: E }]), 0);
  assert.equal(addedBy({ answers: null }, []), 0);
  assert.equal(addedBy({}, []), 0);
});

test('requeue: right drops the card, wrong brings it back AGAIN_GAP cards later', () => {
  const q = ['a', 'b', 'c', 'd', 'e', 'f'];
  assert.deepEqual(requeue(q, 'a', true), ['b', 'c', 'd', 'e', 'f']);
  assert.deepEqual(requeue(q, 'a', false), ['b', 'c', 'd', 'a', 'e', 'f']);
  assert.deepEqual(requeue(q, 'a', false).indexOf('a'), AGAIN_GAP);
  assert.deepEqual(requeue(q, 'c', false), ['a', 'b', 'd', 'c', 'e', 'f']);
  /* a short queue: the card goes to the end */
  assert.deepEqual(requeue(['a', 'b'], 'a', false), ['b', 'a']);
  assert.deepEqual(requeue(['a'], 'a', false), ['a']);
  assert.deepEqual(requeue(['a'], 'a', true), []);
  assert.deepEqual(requeue([], 'z', false), ['z']);
  assert.deepEqual(q, ['a', 'b', 'c', 'd', 'e', 'f']);
});

test('mergeCards: per card the newer state wins, a tie keeps the first copy', () => {
  const a = { [A]: [1, 10, 100], [B]: [2, 20, 200], [C]: [3, 30, 300] } as Record<string, CardState>;
  const b = { [A]: [5, 50, 101], [B]: [0, 0, 199], [C]: [4, 40, 300], [D]: [1, 1, 1] } as Record<string, CardState>;
  assert.deepEqual(mergeCards(a, b), { [A]: [5, 50, 101], [B]: [2, 20, 200], [C]: [3, 30, 300], [D]: [1, 1, 1] });
  assert.deepEqual(mergeCards(b, a), { [A]: [5, 50, 101], [B]: [2, 20, 200], [C]: [4, 40, 300], [D]: [1, 1, 1] });
  assert.deepEqual(Object.keys(a), [A, B, C]);
  assert.equal(mergeCards(null, undefined), undefined);
  assert.equal(mergeCards(undefined, undefined), undefined);
  assert.deepEqual(mergeCards(a, null), a);
  assert.notEqual(mergeCards(a, null), a);
  assert.deepEqual(mergeCards(null, b), b);
  assert.deepEqual(mergeCards({}, {}), {});
});

test('goodCard: only a 12 hex digit id with three whole numbers in range', () => {
  for (const v of [[0, 0, 0], [MASTERED, 9_999_999, 9_999_999_999], [HIDDEN, TODAY, minuteOf(NOW)], [3, TODAY + 7, 5]]) {
    assert.equal(goodCard(v, A), true, JSON.stringify(v));
  }
  assert.equal(goodCard(reviewed({ box: 0 }, true, TODAY, NOW), '0123456789ab'), true);
  for (const id of ['', 'aaaaaaaaaaa', 'aaaaaaaaaaaaa', 'AAAAAAAAAAAA', 'gggggggggggg', '__proto__', 'aaaaaaaaaaa ', ' aaaaaaaaaaaa', 'aaaaaa/aaaaa']) {
    assert.equal(goodCard([0, 0, 0], id), false, JSON.stringify(id));
  }
  const bad: unknown[] = [
    null, undefined, 5, 'x', {}, { 0: 1, 1: 1, 2: 1, length: 3 }, [], [0, 0], [0, 0, 0, 0],
    [0.5, 0, 0], [0, 1.5, 0], [0, 0, 2.5], [NaN, 0, 0], [0, Infinity, 0], [0, 0, -Infinity],
    [-2, 0, 0], [7, 0, 0], [0, -1, 0], [0, 1e7, 0], [0, 0, -1], [0, 0, 1e10],
    [true, 0, 0], [0, false, 0], [0, 0, true], ['1', 0, 0], [0, '1', 0], [0, 0, null], [[1], 0, 0],
  ];
  for (const v of bad) assert.equal(goodCard(v, A), false, JSON.stringify(v));
});

test('a whole day: exam, review, mistake again, then mastered over the box days', () => {
  const exam = [result(NOW, [wrong(A), wrong(B, 'os')])];
  let cards: Record<string, CardState> = {};
  let deck = deckAt(exam, cards, TODAY);
  assert.deepEqual(deckCounts(deck).due, 2);
  let day = TODAY, t = NOW + MIN;
  cards[A] = reviewed(deck.find(c => c.id === A)!, true, day, t);
  cards[B] = hidden(day, t);
  deck = deckAt(exam, cards, day);
  assert.deepEqual(deck.map(c => c.status), ['later', 'hidden']);
  assert.deepEqual(dueQueue(deck), []);
  for (const gap of BOX_DAYS.slice(1)) {
    day += gap;
    t += gap * DAY;
    deck = deckAt(exam, cards, day);
    const c = deck.find(x => x.id === A)!;
    assert.equal(c.status, 'due', `day +${day - TODAY}`);
    cards = { ...cards, [A]: reviewed(c, true, day, t) };
  }
  deck = deckAt(exam, cards, day);
  assert.equal(deck.find(c => c.id === A)!.status, 'mastered');
  assert.deepEqual(deckCounts(deck), { total: 1, due: 0, fresh: 0, learning: 0, mastered: 1, hidden: 1 });
  const again = [...exam, result(t + MIN, [wrong(A), wrong(B, 'os')])];
  deck = deckAt(again, cards, day);
  assert.deepEqual(deck.map(c => [c.status, c.box]), [['new', 0], ['new', 0]]);
});

test('buildDeck: an exam stamped in the future counts as now, so a later review sticks', () => {
  const ahead = NOW + 30 * DAY;
  const c = buildDeck([result(ahead, [wrong(A)])], { [A]: [3, TODAY + 7, minuteOf(NOW)] }, TODAY, NOW)[0];
  assert.deepEqual([c.box, c.status], [3, 'later']);
  const h = buildDeck([result(ahead, [wrong(A)])], { [A]: [HIDDEN, TODAY, minuteOf(NOW)] }, TODAY, NOW)[0];
  assert.equal(h.status, 'hidden');
});

test('flashcards.ts and cardState.ts agree on the shared constants', () => {
  assert.equal(MASTERED, cardState.MASTERED);
  assert.equal(HIDDEN, cardState.HIDDEN);
});
