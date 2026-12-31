import { useMemo } from 'react';
import { View } from 'react-native';
import { v4FlashReview } from '@/lib/v4paths';
import type { Result } from '@/state/types';
import { useDeck } from '@/features/flash/useDeck';
import { Btn, Card, T, useDesktop } from '../../kit';

const plural = (n: number) => `${n} wrong answer${n === 1 ? '' : 's'}`;
const FLASH = {
  added: (n: number) => `${plural(n)} added to Flashcards`,
  inDeck: (n: number) => `${plural(n)} ${n === 1 ? 'is' : 'are'} in Flashcards`,
  note: 'Revise them on a spaced schedule until you get them right.',
  review: 'Review now',
};

/* the result page note that this exam's wrong answers (the ones the question source shows) are Flashcards now; "added"
   when this exam is the only mistake on each of them and none was reviewed yet */
export function FlashBanner({ res }: { res: Result }) {
  const { cards } = useDeck();
  const desk = useDesktop();
  const info = useMemo(() => {
    if (!cards) return null;
    const mine = new Map<string, number>();
    for (const a of res.answers || []) if (a && a.status === 'wrong') mine.set(a.id, (mine.get(a.id) || 0) + 1);
    if (!mine.size) return null;
    let n = 0, fresh = true;
    for (const c of cards) {
      const k = mine.get(c.id);
      if (!k) continue;
      n++;
      if (c.reviewed || c.wrongs > k) fresh = false;
    }
    return n ? { n, fresh } : null;
  }, [cards, res.answers]);
  if (!info) return null;
  return (
    <Card tone="soft" className={desk ? 'mb-6 flex-row items-center justify-between gap-4' : 'mb-6 gap-3'} testID="result-flash">
      <View className={desk ? 'min-w-0 flex-1 gap-1' : 'gap-1'}>
        <T b>{info.fresh ? FLASH.added(info.n) : FLASH.inDeck(info.n)}</T>
        <T v="caption" tone="sub">{FLASH.note}</T>
      </View>
      <View className={desk ? '' : 'flex-row'}>
        <Btn variant="primary" icon="chevron" href={v4FlashReview()} testID="result-flash-review">{FLASH.review}</Btn>
      </View>
    </Card>
  );
}
