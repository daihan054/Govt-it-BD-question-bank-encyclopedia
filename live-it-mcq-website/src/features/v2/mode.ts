import { Platform } from 'react-native';

/* The new design lives under /v2. Its pages link into the shared screens (exams, results, reading), so once the user
   is in /v2 the tab remembers it (sessionStorage) and keeps the new shell around those screens too, until "Classic site". */

export const V2 = '/v2';
const KEY = 'livemcq-v2';

export const isV2Path = (p: string): boolean => p === V2 || p.startsWith(V2 + '/');

/* screens where the nav steps aside: a running exam and its marking */
const FOCUS = ['/exam', '/wrunning', '/wgrade'];
export const isFocusPath = (p: string): boolean => FOCUS.some(f => p === f || p.startsWith(f + '/'));

/* classic hub pages that have a /v2 page: while in the new design, they open that page instead */
export const V2_HOME: Record<string, string> = {
  '/': V2,
  '/subjects': V2 + '/practice',
  '/written': V2 + '/written',
  '/wsubjects': V2 + '/written',
  '/profile': V2 + '/me',
};

export function readV2Flag(): boolean {
  try {
    return Platform.OS === 'web' && window.sessionStorage.getItem(KEY) === '1';
  } catch {
    return false;
  }
}

export function writeV2Flag(on: boolean): void {
  try {
    if (Platform.OS !== 'web') return;
    if (on) window.sessionStorage.setItem(KEY, '1');
    else window.sessionStorage.removeItem(KEY);
  } catch { /* private mode */ }
}

export interface Tab {
  key: string;
  href: string;
  label: string;
  icon: string;
}

export const TABS: Tab[] = [
  { key: 'today', href: V2, label: 'Today', icon: '🏠' },
  { key: 'practice', href: V2 + '/practice', label: 'Practice', icon: '📚' },
  { key: 'mock', href: V2 + '/mock', label: 'Mock', icon: '📝' },
  { key: 'written', href: V2 + '/written', label: 'Written', icon: '✍️' },
  { key: 'me', href: V2 + '/me', label: 'Me', icon: '👤' },
];

/* the tab a path belongs to; shared screens fall under the tab they are reached from most */
export function tabOf(p: string): string | null {
  if (p === V2) return 'today';
  for (const t of TABS.slice(1)) if (p === t.href || p.startsWith(t.href + '/')) return t.key;
  if (/^\/(w|wread|wcustom|wexam|wresult|wdue|wweak|wnew|wrepeat)(\/|$)/.test(p)) return 'written';
  if (/^\/(preset|custom|quiz|result|results|saved)(\/|$)/.test(p)) return 'mock';
  if (/^\/(topic|subjects|wrong|favorites|search|jobs|job|handnotes|hn|suggestions|sg|viva|vv|info|compass|course|routine)(\/|$)/.test(p)) return 'practice';
  if (/^\/(profile|awards|admin)(\/|$)/.test(p)) return 'me';
  return null;
}
