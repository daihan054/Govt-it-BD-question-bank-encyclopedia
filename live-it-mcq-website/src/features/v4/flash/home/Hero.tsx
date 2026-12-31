import { View } from 'react-native';
import { cn } from '@/components/cn';
import { SESSION_SIZE, type DeckCard, type DeckCounts } from '@/lib/flashcards';
import { V4_MCQ_CUSTOM, v4FlashReview } from '@/lib/v4paths';
import { Btn, Card, Icon, T, useDesktop } from '../../kit';
import { FH } from './copy';
import { dateOf, nextDue } from './model';

/* the number on a small stack of cards; the two cards behind it are decoration */
function Stack({ n, desk }: { n: number; desk: boolean }) {
  const w = desk ? 112 : 96;
  const h = desk ? 84 : 72;
  const back = 'absolute inset-0 rounded-xl border border-line bg-card';
  return (
    <View style={{ minWidth: w + 8, height: h + 8 }} className="items-center justify-center">
      <View aria-hidden className={cn(back, 'bg-soft')} style={{ transform: [{ rotate: '-8deg' }], margin: 4 }} />
      <View aria-hidden className={cn(back, 'bg-soft')} style={{ transform: [{ rotate: '5deg' }], margin: 4 }} />
      <View style={{ minWidth: w, height: h }} className="items-center justify-center rounded-xl border-2 border-blue bg-card px-3">
        <T v="display" b tone="blue" testID="flash-due" className={cn('tabular-nums', desk && 'text-[40px] leading-[48px]')}>{String(n)}</T>
      </View>
    </View>
  );
}

/* the top card: the cards due today and Start review, or "All caught up" with the day the next card is due */
export function Hero({ counts, cards, today }: { counts: DeckCounts; cards: DeckCard[]; today: number }) {
  const desk = useDesktop();
  if (counts.due > 0) {
    return (
      <Card className="gap-4" role="region" aria-label={FH.hero} testID="flash-hero">
        <View className="flex-row flex-wrap items-center gap-x-5 gap-y-3">
          <Stack n={counts.due} desk={desk} />
          <View className="min-w-[160px] flex-1 gap-1">
            <T v="caption" b tone="sub" className="uppercase tracking-wide">{FH.dueToday}</T>
            <T v="titleS" b>{FH.dueLine(counts.due)}</T>
            {counts.due > SESSION_SIZE ? <T v="label" tone="sub">{FH.session}</T> : null}
          </View>
        </View>
        <Btn variant="primary" size="lg" icon="chevron" href={v4FlashReview()} full={!desk} testID="flash-start">{FH.start}</Btn>
      </Card>
    );
  }
  const next = nextDue(cards, today);
  return (
    <Card className="gap-4" role="region" aria-label={FH.caughtUp} testID="flash-caught-up">
      <View className="flex-row items-center gap-4">
        <View className="h-14 w-14 items-center justify-center rounded-full bg-okbg" aria-hidden>
          <Icon name="check" size={30} tone="ok" strokeWidth={2.5} />
        </View>
        <View className="min-w-0 flex-1 gap-1">
          <T v="title" b>{FH.caughtUp}</T>
          <T v="label" tone="sub">{next ? FH.caughtNote : FH.noNext}</T>
        </View>
      </View>
      {next ? (
        <View className="flex-row items-center gap-2 rounded-lg bg-soft px-3 py-2.5" testID="flash-next">
          <Icon name="clock" size={18} tone="blue" />
          <T v="label" b className="min-w-0 flex-1">{FH.next(next.days, dateOf(next.day))}</T>
        </View>
      ) : null}
      <Btn href={V4_MCQ_CUSTOM} icon="plus" full={!desk} testID="flash-more">{FH.more}</Btn>
    </Card>
  );
}

const STATS = ['due', 'learning', 'mastered', 'total'] as const;

/* Due / Learning / Mastered / Total */
export function Stats({ counts }: { counts: DeckCounts }) {
  return (
    <View className="flex-row gap-2" role="list" aria-label={FH.statsLabel} testID="flash-stats">
      {STATS.map(key => (
        <View key={key} role="listitem" testID={`flash-stat-${key}`} className="min-w-0 flex-1 gap-0.5 rounded-xl border border-line bg-card px-2 py-2.5 lg:px-3">
          <T v="caption" tone="sub" numberOfLines={1}>{FH.stats[key]}</T>
          <T v="title" b tone={key === 'due' && counts.due ? 'blue' : key === 'mastered' && counts.mastered ? 'ok' : 'ink'} className="tabular-nums">
            {String(counts[key])}
          </T>
        </View>
      ))}
    </View>
  );
}
