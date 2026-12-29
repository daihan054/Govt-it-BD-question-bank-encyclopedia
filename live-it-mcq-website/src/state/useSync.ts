import { useEffect } from 'react';
import { create } from 'zustand';
import { ask, tell } from './dialog';
import { MSG } from './messages';
import { dropRunning, dropWRunning } from './session';
import { mightBeLocalServer, progressStore, type Mode } from './store';
import { connectSync } from './sync/connect';
import { createFirebaseProvider } from './sync/firebase';
import { createLocalServerProvider } from './sync/localServer';
import type { Account, SyncProvider, SyncStatus } from './sync/types';

export type { SyncStatus };

export const useSyncStatus = create<SyncStatus>(() => ({ mode: null, ready: false, account: { signedIn: false }, exams: null }));

let provider: SyncProvider | null = null;
let started: Promise<void> | null = null;

const say = (text: string): void => {
  void tell(text);
};

export function startSync(): Promise<void> {
  return (
    started ||
    (started = connectSync({
      store: progressStore,
      setStatus: patch => useSyncStatus.setState(patch),
      tryLocal: mightBeLocalServer(),
      local: () => createLocalServerProvider(),
      firebase: () => createFirebaseProvider(),
      saveError: (mode: Mode) => () => say(mode === 'static' ? MSG.saveFailedStatic : MSG.saveFailedLocal),
    }).then(p => {
      provider = p;
    }))
  );
}

export function useSync(): SyncStatus {
  useEffect(() => {
    startSync();
  }, []);
  return useSyncStatus();
}

export const useAccount = (): Account => useSyncStatus(s => s.account);

export async function signIn(): Promise<void> {
  if (!provider || provider.kind !== 'firebase') return say(MSG.signInOff);
  try {
    await provider.signIn();
  } catch (e) {
    say(MSG.signInFailed + ((e as Error).message || e));
  }
}

export async function signOut(): Promise<void> {
  if (!provider || provider.kind !== 'firebase') return;
  if (!(await ask({ title: 'Sign out?', message: MSG.signOutConfirm, ok: 'Sign out', danger: true }))) return;
  await provider.signOut();
  progressStore.getState().clearLocal();
  dropRunning();
  dropWRunning();
  await forgetPhotos();
  if (typeof location !== 'undefined') location.reload();
}

/* the v3 written exam's answer-sheet photos and runner state stay on the device only: gone with the account */
async function forgetPhotos(): Promise<void> {
  try {
    const [{ wipeAll }, { dropRun }] = await Promise.all([import('../features/v3/written/exam/photoStore'), import('../lib/wqueue')]);
    dropRun();
    await wipeAll();
  } catch { /* nothing stored */ }
}

export const toggleSignIn = (): Promise<void> => (useSyncStatus.getState().account.signedIn ? signOut() : signIn());
