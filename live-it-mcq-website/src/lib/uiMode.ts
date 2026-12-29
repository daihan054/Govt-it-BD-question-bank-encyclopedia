/* The v4 site is the main site (the cut-over, ARCHITECTURE.md 14): getMode() is 'v4' everywhere, and every path outside
   /v4 (the home '/', v3 and classic paths) is sent to its /v4 page by the root layout (mainRedirect). modeOfPath /
   readMode / writeMode are kept for old sessionStorage flags and their tests. Pure: no React Native, no @/ imports (unit
   tested in Node). */

export type UiMode = 'v3' | 'v4' | null;

/* the v4 pages live under /v4 */
export const isV4Path = (p: string): boolean => p === '/v4' || p.startsWith('/v4/') || p.startsWith('/v4?');

/* the v4 page of a v3 (or classic) path: '/' -> '/v4', '/v3/x' -> '/v4/x', '/x' -> '/v4/x', '/study' -> the Library tab;
   the query string is kept. v4paths.ts re-exports it as toV4. */
export function toV4(path: string): string {
  const q = path.indexOf('?');
  const raw = q < 0 ? path : path.slice(0, q);
  const query = q < 0 ? '' : path.slice(q);
  const p = raw.replace(/\/+$/, '') || '/';
  let out: string;
  if (isV4Path(p)) out = p;
  else if (p === '/' || p === '/v3') out = '/v4';
  else if (p === '/study') out = '/v4/library';
  else out = '/v4' + p.replace(/^\/v3(?=\/|$)/, '');
  return out + query;
}

/* navigation seams: where shared code (startExam, the written exam start, the runners) sends the user, by the shell's
   mode. The v3 / classic branch returns exactly the strings used before v4 existed (v4paths.test.ts). They live here, not
   in v4paths.ts, so the v4 route matcher stays out of the JS every page loads. */
export const homePath = (mode: UiMode): string => (mode === 'v4' ? '/v4' : '/');
export const examPath = (mode: UiMode): string => (mode === 'v4' ? '/v4/exam' : '/exam');
export const wexamPath = (mode: UiMode): string => (mode === 'v4' ? '/v4/written/exam' : mode === 'v3' ? '/v3/written/exam' : '/wrunning');
export const resultPath = (mode: UiMode, file: string): string => `${mode === 'v4' ? '/v4' : ''}/result/${encodeURIComponent(file)}`;
export const wresultPath = (mode: UiMode, file: string): string => `${mode === 'v4' ? '/v4' : ''}/wresult/${encodeURIComponent(file)}`;
export const historyPath = (mode: UiMode): string => (mode === 'v4' ? '/v4/results' : '/results');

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

/* the theme switch: the root layout registers its own, the v4 shell calls it (so v4 needs no theme code of its own) */
let themeSwitch: (() => void) | null = null;
export const setThemeSwitch = (f: (() => void) | null): void => { themeSwitch = f; };
export const switchTheme = (): void => { if (themeSwitch) themeSwitch(); };

let current: UiMode = 'v4';
/* the mode the shell is showing now, for code outside React (where to go after cancelling an exam) */
export const getMode = (): UiMode => current;
export const setCurrentMode = (m: UiMode): void => { current = m; };

/* screens where the nav steps aside or must stay out of the way: a running exam and its marking */
const FOCUS = ['/exam', '/wrunning', '/wgrade', '/v3/written/exam', '/v4/exam', '/v4/written/exam'];
export const isFocusPath = (p: string): boolean => FOCUS.some(f => p === f || p.startsWith(f + '/'));
