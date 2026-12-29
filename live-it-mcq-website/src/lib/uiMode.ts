/* The v3 site is the main site now: getMode() is always 'v3' in the app. modeOfPath / readMode / writeMode are kept
   for old sessionStorage flags and their tests. Pure: no React Native, no @/ imports (unit tested in Node). */

export type UiMode = 'v3' | null;

const KEY = 'livemcq-ui';
const OLD_KEYS = ['livemcq-v2'];

export function modeOfPath(p: string): UiMode {
  if (p === '/v3' || p.startsWith('/v3/')) return 'v3';
  return null;
}

type SessionLike = { getItem(k: string): string | null; setItem(k: string, v: string): void; removeItem(k: string): void };

function session(): SessionLike | null {
  try {
    const w = (globalThis as { window?: { sessionStorage?: SessionLike } }).window;
    return w && w.sessionStorage ? w.sessionStorage : null;
  } catch {
    return null;
  }
}

export function readMode(store: SessionLike | null = session()): UiMode {
  try {
    if (!store) return null;
    return store.getItem(KEY) === 'v3' ? 'v3' : null;
  } catch {
    return null;
  }
}

export function writeMode(m: UiMode, store: SessionLike | null = session()): void {
  try {
    if (!store) return;
    OLD_KEYS.forEach(k => store.removeItem(k));
    if (m) store.setItem(KEY, m);
    else store.removeItem(KEY);
  } catch { /* private mode */ }
}

let current: UiMode = 'v3';
/* the mode the shell is showing now, for code outside React (where to go after cancelling an exam) */
export const getMode = (): UiMode => current;
export const setCurrentMode = (m: UiMode): void => { current = m; };

/* screens where the nav steps aside or must stay out of the way: a running exam and its marking */
const FOCUS = ['/exam', '/wrunning', '/wgrade', '/v3/written/exam'];
export const isFocusPath = (p: string): boolean => FOCUS.some(f => p === f || p.startsWith(f + '/'));
