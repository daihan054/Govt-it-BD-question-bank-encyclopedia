import { lazy, Suspense, type ReactNode } from 'react';
import type { Tick } from '@/lib/wcover';

export interface SectionTicks {
  mcq: { care: Tick; read: Tick };
  written: { care: Tick; read: Tick };
}

const NONE: Tick = { done: false, progress: null };
export const NO_TICKS: SectionTicks = { mcq: { care: NONE, read: NONE }, written: { care: NONE, read: NONE } };

const NavTicks = lazy(() => import('./NavTicks'));

/* renders with no ticks first, then with the real ones once the tick hooks have loaded */
export function WithTicks({ render }: { render: (t: SectionTicks) => ReactNode }) {
  return <Suspense fallback={<>{render(NO_TICKS)}</>}><NavTicks render={render} /></Suspense>;
}
