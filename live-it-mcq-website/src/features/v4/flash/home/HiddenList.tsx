import { useMemo, useState } from 'react';
import { View } from 'react-native';
import { useIdMaps, useQuestionsByIds } from '@/features/mcq/data';
import { tn } from '@/lib/bn';
import type { DeckCard } from '@/lib/flashcards';
import { Btn, Disclosure, T, Tag, toast } from '../../kit';
import { FH } from './copy';
import { preview } from './model';

const PAGE = 30;

/* the open list: each hidden card's subject and the first line of its question (loaded only now), with Restore */
function Body({ cards, restore }: { cards: DeckCard[]; restore: (c: DeckCard) => Promise<boolean> }) {
  const [all, setAll] = useState(false);
  const [busy, setBusy] = useState<string | null>(null);
  const shown = all ? cards : cards.slice(0, PAGE);
  const ids = useMemo(() => shown.map(c => c.id), [shown]);
  const maps = useIdMaps();
  const qs = useQuestionsByIds(ids, maps?.mcq ?? null);
  const text = useMemo(() => new Map((qs || []).map(q => [q.id, preview(q.q, 140, FH.image)])), [qs]);
  const onRestore = async (c: DeckCard) => {
    setBusy(c.id);
    const ok = await restore(c);
    setBusy(null);
    toast(ok ? FH.restored : FH.restoreFailed, ok ? 'ok' : 'no');
  };
  return (
    <View className="gap-2">
      <T v="label" tone="sub">{FH.hiddenNote}</T>
      {shown.map((c, i) => {
        const what = text.get(c.id) || FH.card(i + 1);
        return (
          <View key={c.id} testID={`flash-hidden-${c.id}`} className="flex-row flex-wrap items-center gap-x-3 gap-y-2 rounded-lg border border-line bg-card px-3 py-2">
            <View className="min-w-[180px] flex-1 gap-1">
              <Tag label={tn(c.topic)} />
              <T v="label" numberOfLines={2}>{what}</T>
            </View>
            <Btn icon="history" onPress={() => { void onRestore(c); }} disabled={busy === c.id} testID={`flash-restore-${c.id}`}
              accessibilityLabel={FH.restoreLabel(what)}>{FH.restore}</Btn>
          </View>
        );
      })}
      {!all && cards.length > PAGE ? (
        <Btn variant="ghost" onPress={() => setAll(true)} testID="flash-hidden-all">{FH.showAll(cards.length)}</Btn>
      ) : null}
    </View>
  );
}

/* the cards the user hid with "I know this", closed by default */
export function HiddenList({ cards, restore }: { cards: DeckCard[]; restore: (c: DeckCard) => Promise<boolean> }) {
  const list = useMemo(() => cards.filter(c => c.status === 'hidden'), [cards]);
  if (!list.length) return null;
  return (
    <Disclosure title={FH.hidden(list.length)} testID="flash-hidden" className="mb-6">
      <Body cards={list} restore={restore} />
    </Disclosure>
  );
}
