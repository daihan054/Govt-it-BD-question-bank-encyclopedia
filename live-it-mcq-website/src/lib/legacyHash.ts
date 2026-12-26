export function pathFromLegacyHash(hash: string): string | null {
  if (!hash.startsWith('#/')) return null;
  const path = hash.slice(1).replace(/\/+$/, '');
  return path === '' ? '/' : path;
}
