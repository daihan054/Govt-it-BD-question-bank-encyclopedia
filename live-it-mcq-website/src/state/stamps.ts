import type { Drafts, Settings, Stamps } from './types';

/* When each bookmark, draft and setting last changed, so a merge of two devices keeps the newest choice instead of
   bringing back what one of them removed. Keys: 'b:<question id>' (bookmark), 'd:<question id>' (draft) and
   's:<setting>'. Values are unix milliseconds: positive = set or changed at that time, negative = removed at that time
   (bookmarks and drafts). Progress saved before this existed has no stamps; there the old merge rule still applies. */

export const MAX_STAMPS = 100_000;
const MAX_MS = 1e14;
const KEY = /^[bds]:.{1,200}$/;
/* a removal is kept this long; after it the entry is dropped (a device offline longer may bring the item back) */
export const KEEP_REMOVED_MS = 400 * 24 * 3600 * 1000;

export const goodStamp = (v: unknown, k: string): boolean =>
  KEY.test(k) && typeof v === 'number' && Number.isFinite(v) && v !== 0 && Math.abs(v) < MAX_MS;

const at = (s: Stamps | null | undefined, k: string): number => (s && Object.prototype.hasOwnProperty.call(s, k) ? s[k] : 0);

/* the time is never 0, so the sign always says set or removed */
export function stamp(s: Stamps | null | undefined, key: string, on: boolean, nowMs: number): Stamps {
  const t = Math.max(1, Math.floor(nowMs));
  return { ...(s || {}), [key]: on ? t : -t };
}

/* per key the latest change wins; a tie keeps a's */
export function mergeStamps(a: Stamps | null | undefined, b: Stamps | null | undefined): Stamps | undefined {
  if (!a && !b) return undefined;
  const out: Stamps = { ...(a || {}) };
  for (const [k, v] of Object.entries(b || {})) {
    const old = out[k];
    if (old === undefined || Math.abs(v) > Math.abs(old)) out[k] = v;
  }
  return out;
}

/* removals older than KEEP_REMOVED_MS are forgotten, so the map does not grow for ever */
export function pruneStamps(s: Stamps | undefined, nowMs: number): Stamps | undefined {
  if (!s) return s;
  const out: Stamps = {};
  for (const [k, v] of Object.entries(s)) if (v > 0 || nowMs + v < KEEP_REMOVED_MS) out[k] = v;
  return out;
}

/* bookmarks of both sides, less those whose latest change is a removal; a bookmark added on one side after the
   other removed it stays */
export function mergeBookmarks(a: string[] | null | undefined, b: string[] | null | undefined, s: Stamps | undefined): string[] {
  const out = new Set<string>();
  for (const id of [...(a || []), ...(b || [])]) if (at(s, 'b:' + id) >= 0) out.add(id);
  for (const k of Object.keys(s || {})) if (k.startsWith('b:') && (s as Stamps)[k] > 0) out.add(k.slice(2));
  return [...out];
}

/* per draft the side whose stamp is newer wins (a removal drops it); without stamps the local text (a) wins, as before
   (keys in the old Object.assign({}, b, a) order) */
export function mergeDrafts(a: Drafts | null | undefined, b: Drafts | null | undefined, sa: Stamps | null | undefined, sb: Stamps | null | undefined): Drafts {
  const out: Drafts = {};
  const ids = new Set([...Object.keys(b || {}), ...Object.keys(a || {}), ...[sa, sb].flatMap(s => Object.keys(s || {}).filter(k => k.startsWith('d:')).map(k => k.slice(2)))]);
  for (const id of ids) {
    const ta = at(sa, 'd:' + id), tb = at(sb, 'd:' + id);
    const useB = Math.abs(tb) > Math.abs(ta);
    const t = useB ? tb : ta;
    if (t < 0) continue;
    const text = useB ? (b || {})[id] ?? (a || {})[id] : (a || {})[id] ?? (b || {})[id];
    if (typeof text === 'string') out[id] = text;
  }
  return out;
}

/* per setting the newer stamp wins; a setting no side stamped keeps the old rule (b, the incoming copy, wins) */
export function mergeSettings(a: Settings | null | undefined, b: Settings | null | undefined, sa: Stamps | null | undefined, sb: Stamps | null | undefined): Settings {
  const out: Settings = {};
  for (const k of new Set([...Object.keys(a || {}), ...Object.keys(b || {})])) {
    const ta = at(sa, 's:' + k), tb = at(sb, 's:' + k);
    const hasA = !!a && Object.prototype.hasOwnProperty.call(a, k), hasB = !!b && Object.prototype.hasOwnProperty.call(b, k);
    const pickA = hasA && (!hasB || ta > tb);
    out[k] = pickA ? (a as Settings)[k] : hasB ? (b as Settings)[k] : (a as Settings)[k];
  }
  return out;
}
