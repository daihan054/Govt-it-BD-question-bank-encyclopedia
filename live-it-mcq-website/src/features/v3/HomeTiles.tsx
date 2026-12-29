import type { Href } from 'expo-router';
import { Tile } from '@/components/Tile';
import type { Tick } from '@/lib/wcover';
import { v3McqCare, v3McqRead, v3WCare, v3WRead } from '@/lib/v3paths';

/* The home page's Subject Care and Reading mode tiles of one section, with the section's ✓ or % when given. The plain
   tiles are the first paint; HomeTicks.tsx (loaded after it) fills in the ticks. */
export type Section = 'mcq' | 'w';

const NO: Tick = { done: false, progress: null };

const TEXT = {
  mcq: { care: [v3McqCare(), 'Subject › subtopic › take an exam'], read: [v3McqRead(), 'Read the MCQs with answers and explanations'] },
  w: { care: [v3WCare(), 'Subject › subtopic › take a written exam'], read: [v3WRead(), 'Read the written answers'] },
} as const;

export function SectionTiles({ section, care = NO, read = NO }: { section: Section; care?: Tick; read?: Tick }) {
  const t = TEXT[section];
  return (
    <>
      <Tile href={t.care[0] as Href} title="Subject Care" note={t.care[1]} testID={`v3-${section === 'mcq' ? 'mcq' : 'w'}-care`}
        done={care.done} progress={care.done ? null : care.progress} />
      <Tile href={t.read[0] as Href} title="Reading mode" note={t.read[1]} testID={`v3-${section === 'mcq' ? 'mcq' : 'w'}-read`}
        done={read.done} progress={read.done ? null : read.progress} doneLabel="Every question memorized" progressLabel="Some questions memorized" />
    </>
  );
}
