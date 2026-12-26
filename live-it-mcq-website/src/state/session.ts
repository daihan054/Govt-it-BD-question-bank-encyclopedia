import type { KVStorage, RunningExam, RunningWritten } from './types';

export const RUNNING_KEY = 'livemcq-running';
export const WRITTEN_RUNNING_KEY = 'livemcq-written-running';
export const DARK_KEY = 'livemcq-dark';

const browserStorage = (): KVStorage | null => {
  try {
    return typeof localStorage === 'undefined' ? null : localStorage;
  } catch (e) {
    return null;
  }
};

function read<T>(key: string, storage: KVStorage | null): T | null {
  try {
    return storage ? JSON.parse(storage.getItem(key) as string) : null;
  } catch (e) {
    return null;
  }
}

function write(key: string, value: unknown, storage: KVStorage | null): void {
  try {
    if (storage) storage.setItem(key, JSON.stringify(value));
  } catch (e) {}
}

function remove(key: string, storage: KVStorage | null): void {
  try {
    if (storage) storage.removeItem(key);
  } catch (e) {}
}

export const running = (storage = browserStorage()): RunningExam | null => read<RunningExam>(RUNNING_KEY, storage);
export const keepRunning = (s: RunningExam, storage = browserStorage()): void => write(RUNNING_KEY, s, storage);
export const dropRunning = (storage = browserStorage()): void => remove(RUNNING_KEY, storage);

export const wRunning = (storage = browserStorage()): RunningWritten | null => read<RunningWritten>(WRITTEN_RUNNING_KEY, storage);
export const keepWRunning = (s: RunningWritten, storage = browserStorage()): void => write(WRITTEN_RUNNING_KEY, s, storage);
export const dropWRunning = (storage = browserStorage()): void => remove(WRITTEN_RUNNING_KEY, storage);

export function isDark(storage = browserStorage()): boolean {
  try {
    return !!(storage && storage.getItem(DARK_KEY));
  } catch (e) {
    return false;
  }
}

export function setDark(dark: boolean, storage = browserStorage()): void {
  try {
    if (storage) storage.setItem(DARK_KEY, dark ? '1' : '');
  } catch (e) {}
}
