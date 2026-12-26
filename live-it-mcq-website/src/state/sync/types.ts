import type { ProgressLike } from '../merge';
import type { Change, Progress } from '../types';

export interface Account {
  signedIn: boolean;
  name?: string;
  email?: string;
  photo?: string;
  syncing?: boolean;
  ok?: boolean;
}

export interface SavedExam {
  id: string;
  title: string;
  minutes: number;
  ids: string[];
}

export type LoadedProgress = ProgressLike & { exams?: SavedExam[] };

export interface SyncProvider {
  readonly kind: 'firebase' | 'local';
  readonly account: Account;
  load(): Promise<LoadedProgress>;
  save(change: Change | null, full: Progress): Promise<{ saved?: string } | void>;
  flush(full: Progress): Promise<void>;
  deleteResults(files: string[], written: string[], full: Progress): Promise<void>;
  onAuthChange(cb: (account: Account) => void): () => void;
  signIn(): Promise<void>;
  signOut(): Promise<void>;
}

export interface SyncStatus {
  mode: 'static' | 'local' | null;
  ready: boolean;
  account: Account;
  exams: SavedExam[] | null;
}
