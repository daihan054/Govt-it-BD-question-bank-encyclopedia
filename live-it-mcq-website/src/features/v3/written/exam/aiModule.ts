import { useEffect, useState } from 'react';

/* The AI pieces (image prep, the Firebase AI client, the result card) live in the lazy AiCheck chunk. They are reached
   only through this dynamic import: a static import here would move them into __common, which loads on every page. */

export type AiMod = typeof import('@/features/written/ai/AiCheck');

let loading: Promise<AiMod> | null = null;

export function loadAi(): Promise<AiMod> {
  if (!loading) loading = import('@/features/written/ai/AiCheck').catch(e => { loading = null; throw e; });
  return loading;
}

/* the module once it has loaded; failed = true when the chunk could not be fetched */
export function useAiModule(): { ai: AiMod | null; failed: boolean } {
  const [ai, setAi] = useState<AiMod | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let live = true;
    loadAi().then(m => live && setAi(() => m), () => live && setFailed(true));
    return () => { live = false; };
  }, []);
  return { ai, failed };
}
