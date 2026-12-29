import { useMemo } from 'react';
import { useStore } from 'zustand';
import { memoSet } from '../lib/memo';
import { withDefaults, type FullSettings } from '../lib/settings';
import { createProgressStore, type ProgressState } from './progressStore';
import { LS_KEY, type KVStorage } from './types';

export * from './progressStore';

const browserStorage = (): KVStorage | null => {
  try {
    return typeof localStorage === 'undefined' ? null : localStorage;
  } catch (e) {
    return null;
  }
};

const host = (): string => (typeof location === 'undefined' ? '' : location.hostname);
export const mightBeLocalServer = (): boolean => host() === 'localhost' || host() === '127.0.0.1';

export const progressStore = createProgressStore({ storage: browserStorage(), mode: 'static', hydrated: !mightBeLocalServer() });

export function useProgress<T>(selector: (s: ProgressState) => T): T {
  return useStore(progressStore, selector);
}

/* the ids marked "memorized" in reading mode; a new Set only when the marks change */
export function useMemorized(): Set<string> {
  const memo = useProgress(s => s.memo);
  return useMemo(() => memoSet(memo), [memo]);
}

export function useSettings(): FullSettings {
  const raw = useProgress(s => s.settings);
  return useMemo(() => withDefaults(raw), [raw]);
}

export const getSettings = (): FullSettings => withDefaults(progressStore.getState().settings);

export function downloadProgress(): void {
  if (typeof document === 'undefined') return;
  const { fileName, text } = progressStore.getState().exportProgress();
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([text], { type: 'application/json' }));
  a.download = fileName;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
  window.addEventListener('storage', e => {
    if ((e.key !== LS_KEY && e.key !== null) || progressStore.getState().mode !== 'static') return;
    let raw = null;
    try {
      raw = e.newValue ? JSON.parse(e.newValue) : null;
    } catch (err) {
      return;
    }
    progressStore.getState().replaceAll(raw);
  });
  const flush = () => {
    progressStore.getState().flushPending();
  };
  window.addEventListener('pagehide', flush);
  if (typeof document !== 'undefined') document.addEventListener('visibilitychange', () => document.visibilityState === 'hidden' && flush());
}
