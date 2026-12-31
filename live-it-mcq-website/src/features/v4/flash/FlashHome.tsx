import type { ReactNode } from 'react';
import { View } from 'react-native';
import { cn } from '@/components/cn';
import { useDeck } from '@/features/flash/useDeck';
import { V4_MCQ_CUSTOM } from '@/lib/v4paths';
import { Btn, EmptyState, ErrorState, Skeleton, SkeletonRows, SourceChip, useDesktop } from '../kit';
import { PageHeader } from '../shell/PageHeader';
import type { ScreenProps } from '../shell/types';
import { FH } from './home/copy';
import { Forecast } from './home/Forecast';
import { Hero, Stats } from './home/Hero';
import { HiddenList } from './home/HiddenList';
import { How } from './home/How';
import { TopicRows } from './home/TopicRows';

/* /v4/flashcards (key flash.home, root flash-home): the cards due today with Start review (or "All caught up" and the
   next due day), Due / Learning / Mastered / Total, the 7-day forecast, the subjects, the hidden cards and how it works.
   No cards at all: an invitation to take an exam. One column on phones, two from 1024 px. */

function Columns({ left, right, className }: { left: ReactNode; right: ReactNode; className?: string }) {
  const desk = useDesktop();
  if (!desk) return <View className={className}>{left}{right}</View>;
  return (
    <View className={cn('flex-row items-stretch gap-6', className)}>
      <View className="min-w-0 flex-[3] gap-3">{left}</View>
      <View className="min-w-0 flex-[2]">{right}</View>
    </View>
  );
}

function Loading() {
  return (
    <View className="gap-3" aria-busy accessibilityLabel={FH.loading} testID="flash-loading">
      <Skeleton height={168} radius={12} />
      <Skeleton height={64} radius={12} />
      <SkeletonRows rows={4} />
    </View>
  );
}

export function FlashHome(_: ScreenProps) {
  const deck = useDeck();
  const desk = useDesktop();
  const { cards, counts } = deck;
  let body: ReactNode;
  if (!cards) body = deck.failed ? <ErrorState title={FH.error} onRetry={deck.retry} testID="flash-error" /> : <Loading />;
  else if (!cards.length) {
    body = (
      <View className="gap-6">
        <EmptyState icon="mcq" title={FH.empty.title} note={FH.empty.note} testID="flash-empty"
          action={<Btn variant="primary" icon="plus" href={V4_MCQ_CUSTOM} testID="flash-empty-start" className="mt-2 self-center">{FH.empty.start}</Btn>} />
        <How />
      </View>
    );
  } else {
    body = (
      <>
        <Columns className={desk ? 'mb-6' : 'mb-6 gap-3'}
          left={<><Hero counts={counts} cards={cards} today={deck.today} /><Stats counts={counts} /></>}
          right={<Forecast week={deck.week} today={deck.today} />} />
        <Columns
          left={<><TopicRows topics={deck.topics} /><HiddenList cards={cards} restore={deck.restore} /></>}
          right={<How className="mb-6" />} />
      </>
    );
  }
  return (
    <View testID="flash-home">
      <PageHeader title={FH.title} chip={<SourceChip kind="mcq" />} />
      {body}
    </View>
  );
}
