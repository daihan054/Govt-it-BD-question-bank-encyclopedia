import type { Memo } from '../state/types';

/* Reading-mode "memorized" marks. Each question id maps to unix seconds: positive = memorized at that time,
   negative = unmarked at that time. Keeping the unmark time lets a merge of two devices keep the latest choice. */

export const MEMO_ID = /^[0-9a-f]{12}$/;
export const MAX_MEMO = 50_000;
const MAX_SEC = 1e11;

export const goodMemo = (v: unknown, id: string): boolean =>
  MEMO_ID.test(id) && typeof v === 'number' && Number.isInteger(v) && v !== 0 && Math.abs(v) < MAX_SEC;

export const isMemorized = (memo: Memo | null | undefined, id: string): boolean =>
  !!memo && Object.prototype.hasOwnProperty.call(memo, id) && memo[id] > 0;

export function memoSet(memo: Memo | null | undefined): Set<string> {
  const s = new Set<string>();
  if (memo) for (const id of Object.keys(memo)) if (memo[id] > 0) s.add(id);
  return s;
}

/* mark or unmark one question; the time is never 0 so the sign always says which */
export function markMemo(memo: Memo | null | undefined, id: string, on: boolean, nowSec: number): Memo {
  const t = Math.max(1, Math.floor(nowSec));
  return { ...(memo || {}), [id]: on ? t : -t };
}

/* per question the latest mark or unmark wins; a tie keeps a's */
export function mergeMemo(a: Memo | null | undefined, b: Memo | null | undefined): Memo | undefined {
  if (!a && !b) return undefined;
  const out: Memo = { ...(a || {}) };
  for (const [id, v] of Object.entries(b || {})) {
    const old = out[id];
    if (old === undefined || Math.abs(v) > Math.abs(old)) out[id] = v;
  }
  return out;
}
