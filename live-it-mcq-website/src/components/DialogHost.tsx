import { Suspense, useCallback, useEffect } from 'react';
import { useStore } from 'zustand';
import { answer, dialogStore, registerHost } from '@/state/dialog';
import { ConfirmSheet, useEverShown } from './Modal';

/* shows the queued ask() / tell() dialogs one at a time; mounted once in the root layout */
export function DialogHost() {
  const top = useStore(dialogStore, s => s.queue[0] ?? null);
  useEffect(() => registerHost(), []);
  const onAnswer = useCallback((id: number, yes: boolean) => answer(id, yes), []);
  if (!useEverShown(!!top)) return null;
  return <Suspense fallback={null}><ConfirmSheet dialog={top} onAnswer={onAnswer} /></Suspense>;
}
