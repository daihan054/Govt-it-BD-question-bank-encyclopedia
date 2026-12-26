const ALL_QUESTIONS = /^\/topic\/[^/]+\/$/;

export function pathFromLegacyHash(hash: string): string | null {
  if (!hash.startsWith('#/')) return null;
  const raw = hash.slice(1);
  if (ALL_QUESTIONS.test(raw)) return raw + 'all';
  const path = raw.replace(/\/+$/, '');
  return path === '' ? '/' : path;
}
