import { View } from 'react-native';
import { useDeck } from '@/features/flash/useDeck';
import { V4_FLASH, v4FlashReview } from '@/lib/v4paths';
import { Btn, Card, Icon, T, useDesktop } from '../kit';
import { HOME } from './copy';

/* the Flashcards reminder of the home: the MCQs to revise today (new exam mistakes and reviews due) with Review now, or
   "All caught up" with the next review day; nothing while the deck loads or when no exam had a wrong answer */
export function FlashHomeCard({ className = '' }: { className?: string }) {
  const { cards, counts, today } = useDeck();
  const desk = useDesktop();
  if (!cards || !cards.length) return null;
  const due = counts.due;
  const later = cards.filter(c => c.status === 'later').reduce((m, c) => Math.min(m, c.due), Infinity);
  const note = due
    ? HOME.flashSplit(counts.fresh, due - counts.fresh)
    : Number.isFinite(later) ? HOME.flashNext(later - today) : HOME.flashNoneLeft;
  return (
    <Card testID="home-flash" role="region" aria-label={HOME.flash} className={`flex-row flex-wrap items-center gap-x-4 gap-y-3 ${className}`}>
      <View className="h-12 w-12 items-center justify-center rounded-xl bg-soft" aria-hidden>
        <Icon name={due ? 'mcq' : 'check'} size={26} tone={due ? 'blue' : 'ok'} />
      </View>
      <View className="min-w-0 flex-1 gap-0.5" style={{ minWidth: 180 }}>
        <T v="caption" tone="sub">{HOME.flash}</T>
        <T v="titleS" b testID="home-flash-due">{due ? HOME.flashDue(due) : HOME.flashCaught}</T>
        <T v="label" tone="sub" testID="home-flash-note">{note}</T>
      </View>
      {due ? (
        <Btn variant="primary" icon="chevron" href={v4FlashReview()} full={!desk} className={desk ? 'shrink-0 self-center' : ''} testID="home-flash-start">{HOME.flashStart}</Btn>
      ) : (
        <Btn variant="secondary" href={V4_FLASH} full={!desk} className={desk ? 'shrink-0 self-center' : ''} testID="home-flash-open">{HOME.flashOpen}</Btn>
      )}
    </Card>
  );
}
