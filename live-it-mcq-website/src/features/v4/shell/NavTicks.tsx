import type { ReactNode } from 'react';
import { useMcqSectionTicks } from '@/features/v3/mcq/sectionTicks';
import { useWSectionTicks } from '@/features/v3/written/sectionTicks';
import type { SectionTicks } from './ticks';

/* the section ticks of the side navigation and the tabs, loaded after the shell's first paint (lazy) */
export default function NavTicks({ render }: { render: (t: SectionTicks) => ReactNode }) {
  const mcq = useMcqSectionTicks();
  const written = useWSectionTicks();
  return <>{render({ mcq, written })}</>;
}
