/* The saved state of a Flashcards card and the checks the progress store needs (clean, merge), apart from the deck
   algorithm in flashcards.ts so the store does not pull that into the first bundle. Pure: unit tested in Node. */

export type CardState = [box: number, due: number, at: number];
export type Cards = Record<string, CardState>;

export const MASTERED = 6;
export const HIDDEN = -1;
/* well above the bank's MCQs; 20 000 cards in one shard still fit firestore.rules' document cap */
export const MAX_CARDS = 20_000;

export const CARD_ID = /^[0-9a-f]{12}$/;
export const goodCard = (v: unknown, id: string): boolean =>
  CARD_ID.test(id) && Array.isArray(v) && v.length === 3 && v.every(n => typeof n === 'number' && Number.isInteger(n))
  && (v[0] as number) >= HIDDEN && (v[0] as number) <= MASTERED && (v[1] as number) >= 0 && (v[1] as number) < 1e7
  && (v[2] as number) >= 0 && (v[2] as number) < 1e10;

/* per card the newer state (larger at) wins; a tie keeps a's */
export function mergeCards(a: Cards | null | undefined, b: Cards | null | undefined): Cards | undefined {
  if (!a && !b) return undefined;
  const out: Cards = { ...(a || {}) };
  for (const [id, v] of Object.entries(b || {})) {
    const old = out[id];
    if (!old || v[2] > old[2]) out[id] = v;
  }
  return out;
}

