import { cleanProgress } from '../clean';
import { progressOnly, type Mode, type ProgressStoreApi } from '../progressStore';
import type { Account, SyncProvider, SyncStatus } from './types';

export interface ConnectDeps {
  store: ProgressStoreApi;
  setStatus(patch: Partial<SyncStatus>): void;
  tryLocal: boolean;
  local(): SyncProvider;
  firebase(): SyncProvider;
  saveError(mode: Mode): (e: unknown) => void;
  logError?(what: string, e: unknown): void;
}

export async function connectSync(d: ConnectDeps): Promise<SyncProvider> {
  const log = d.logError || ((what, e) => console.error(what, e));
  if (d.tryLocal) {
    const local = d.local();
    try {
      const data = await local.load();
      d.store.configure({ mode: 'local', storage: null, cloud: null, remote: (change, full) => local.save(change, full), onSaveError: d.saveError('local') });
      d.store.getState().replaceAll(data);
      d.setStatus({ mode: 'local', ready: true, exams: data.exams || [] });
      return local;
    } catch (e) {}
  }
  d.store.configure({ mode: 'static', onSaveError: d.saveError('static'), hydrated: true });
  d.setStatus({ mode: 'static', ready: true });
  const cloud = d.firebase();
  d.store.configure({ cloud: full => void cloud.save(null, full) });
  /* the account whose cloud copy is being merged; a failed load is tried again when the browser is back online */
  let current = 0;
  let retry: (() => void) | null = null;
  const stopRetry = () => {
    if (retry && typeof window !== 'undefined') window.removeEventListener('online', retry);
    retry = null;
  };
  async function pull(account: Account, turn: number): Promise<void> {
    d.setStatus({ account: { ...account, syncing: true } });
    try {
      d.store.getState().mergeIn(cleanProgress(await cloud.load()));
      await cloud.flush(progressOnly(d.store.getState()));
      if (turn === current) d.setStatus({ account: { ...account, syncing: false, ok: true } });
    } catch (e) {
      log('cloud load', e);
      if (turn !== current) return;
      d.setStatus({ account: { ...account, syncing: false, ok: false } });
      if (typeof window === 'undefined' || typeof window.addEventListener !== 'function') return;
      stopRetry();
      retry = () => {
        stopRetry();
        if (turn === current) void pull(account, turn);
      };
      window.addEventListener('online', retry);
    }
  }
  cloud.onAuthChange(account => {
    current++;
    stopRetry();
    if (!account.signedIn) {
      d.setStatus({ account });
      return;
    }
    void pull(account, current);
  });
  return cloud;
}
