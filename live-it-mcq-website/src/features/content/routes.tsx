import { lazy, Suspense, type ComponentType } from 'react';
import { Page } from '@/components/Page';
import { SkeletonText } from '@/components/Skeleton';

/* The study-material routes load their screens on first visit. Ten route files share them, and Metro would put a module
   shared by two route chunks into __common, which every page loads (the first-bundle budget, ARCHITECTURE.md 9.3). */

const load = () => import('./screens');

function Loading() {
  return <Page><SkeletonText lines={1} className="mb-3 w-1/2" /><SkeletonText lines={8} /></Page>;
}

function screen<P extends object>(pick: (m: Awaited<ReturnType<typeof load>>) => ComponentType<P>) {
  const Lazy = lazy(() => load().then(m => ({ default: pick(m) })));
  return function StudyRoute(props: P) {
    return <Suspense fallback={<Loading />}><Lazy {...props} /></Suspense>;
  };
}

export const StudyRoute = screen(m => m.StudyScreen);
export const HandnotesRoute = screen(m => m.HandnotesScreen);
export const HandnoteRoute = screen(m => m.HandnoteScreen);
export const SuggestionsRoute = screen(m => m.SuggestionsScreen);
export const SuggestionRoute = screen(m => m.SuggestionScreen);
export const VivaRoute = screen(m => m.VivaScreen);
export const VivaDocRoute = screen(m => m.VivaDocScreen);
