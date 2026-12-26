const ALL_QUESTIONS = /^\/topic\/[^/]+\/$/;
const WRITTEN_ALL = /^\/(w|wread)\/([^/]+)\/(\/.*)?$/;

export function pathFromLegacyHash(hash: string): string | null {
  if (!hash.startsWith('#/')) return null;
  const raw = hash.slice(1);
  if (ALL_QUESTIONS.test(raw)) return raw + 'all';
  const written = WRITTEN_ALL.exec(raw);
  if (written) return `/${written[1]}/${written[2]}/*${(written[3] ?? '').replace(/\/+$/, '')}`;
  const path = raw.replace(/\/+$/, '');
  return path === '' ? '/' : path;
}
