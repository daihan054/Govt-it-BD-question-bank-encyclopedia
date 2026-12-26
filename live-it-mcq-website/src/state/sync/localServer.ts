import type { Change } from '../types';
import type { LoadedProgress, SyncProvider } from './types';

type FetchLike = (url: string, init?: { method?: string; headers?: Record<string, string>; body?: string; cache?: 'no-store' }) => Promise<{
  ok: boolean;
  status: number;
  headers: { get(name: string): string | null };
  json(): Promise<unknown>;
}>;

export function createLocalServerProvider(fetchFn: FetchLike = (url, init) => fetch(url, init), base = ''): SyncProvider {
  async function post(url: Change['url'], data: unknown): Promise<{ saved?: string }> {
    const r = await fetchFn(base + url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
    if (!r.ok) throw new Error(String(r.status));
    return (await r.json()) as { saved?: string };
  }

  return {
    kind: 'local',
    account: { signedIn: false },
    async load() {
      const r = await fetchFn(base + '/api/state', { cache: 'no-store' });
      if (!r.ok || !/json/.test(r.headers.get('content-type') || '')) throw new Error(String(r.status));
      return (await r.json()) as LoadedProgress;
    },
    save(change) {
      return change ? post(change.url, change.data) : Promise.resolve();
    },
    async flush() {},
    async deleteResults(files, written) {
      await post('/api/delete-results', { files: [...new Set([...files, ...written])] });
    },
    onAuthChange(cb) {
      cb({ signedIn: false });
      return () => {};
    },
    async signIn() {
      throw new Error('sign-in is off in the local app');
    },
    async signOut() {},
  };
}
