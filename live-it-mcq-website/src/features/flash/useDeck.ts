import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useIds } from '@/data/queries';
import { isShown } from '@/data/select';
import { useIdMaps, useSource } from '@/features/mcq/data';
import {
  buildDeck, dayOf, deckCounts, dueQueue, forecast, hidden, restored, reviewed,
  type DeckCard, type DeckCounts,
} from '@/lib/flashcards';
import { useProgress } from '@/state/store';

export interface TopicRow {
  topic: string;
  due: number;
  total: number;
}

export interface Deck {
  /* null while ids.json loads (the source setting and the bank decide which cards show) */
  cards: DeckCard[] | null;
  counts: DeckCounts;
  /* cards due on each of the next 7 days, index 0 = today (overdue included) */
  week: number[];
  /* subjects with cards, most due first */
  topics: TopicRow[];
  today: number;
  /* ids.json could not load */
  failed: boolean;
  retry(): void;
  /* the due cards in review order, of one subject or all */
  queue(topic?: string | null): DeckCard[];
  answer(card: DeckCard, right: boolean): Promise<boolean>;
  hide(card: DeckCard): Promise<boolean>;
  restore(card: DeckCard): Promise<boolean>;
}

/* the Asia/Dhaka day number, moving on at midnight while the page stays open (and when a hidden tab comes back) */
function useToday(): number {
  const [today, setToday] = useState(() => dayOf(Date.now()));
  useEffect(() => {
    const check = () => setToday(dayOf(Date.now()));
    const next = (today + 1) * 86_400_000 - 21_600_000 - Date.now();
    const t = setTimeout(check, Math.max(1000, Math.min(next + 1000, 2 ** 31 - 1)));
    const doc = typeof document !== 'undefined' ? document : null;
    doc?.addEventListener('visibilitychange', check);
    return () => {
      clearTimeout(t);
      doc?.removeEventListener('visibilitychange', check);
    };
  }, [today]);
  return today;
}

const ZERO: DeckCounts = { total: 0, due: 0, fresh: 0, learning: 0, mastered: 0, hidden: 0 };

/* The Flashcards deck of this browser's progress: every MCQ answered wrong in an exam that the bank still has and the
   question source setting shows. Shared by the Flashcards pages, the home card, the side navigation badge and the
   result page. */
export function useDeck(): Deck {
  const results = useProgress(s => s.results);
  const saved = useProgress(s => s.cards);
  const save = useProgress(s => s.saveCard);
  const maps = useIdMaps();
  const ids = useIds();
  const src = useSource();
  const today = useToday();
  const cards = useMemo(() => {
    if (!maps) return null;
    const out: DeckCard[] = [];
    for (const c of buildDeck(results, saved, today)) {
      const info = maps.mcq.get(c.id);
      if (info && isShown(info.source, src)) out.push(info.topic ? { ...c, topic: info.topic } : c);
    }
    return out;
  }, [results, saved, today, maps, src]);
  const counts = useMemo(() => (cards ? deckCounts(cards) : ZERO), [cards]);
  const week = useMemo(() => (cards ? forecast(cards, today) : new Array(7).fill(0)), [cards, today]);
  const topics = useMemo(() => {
    const m = new Map<string, TopicRow>();
    for (const c of cards || []) {
      if (c.status === 'hidden' || c.status === 'mastered') continue;
      const r = m.get(c.topic) || { topic: c.topic, due: 0, total: 0 };
      r.total++;
      if (c.status === 'new' || c.status === 'due') r.due++;
      m.set(c.topic, r);
    }
    return [...m.values()].sort((a, b) => b.due - a.due || b.total - a.total || a.topic.localeCompare(b.topic));
  }, [cards]);
  /* answers use the card's current box, not the copy a review session kept from its start */
  const live = useRef(new Map<string, DeckCard>());
  live.current = new Map((cards || []).map(c => [c.id, c]));
  const queue = useCallback((topic?: string | null) => (cards ? dueQueue(cards, topic) : []), [cards]);
  const answer = useCallback(
    (card: DeckCard, right: boolean) => save(card.id, reviewed(live.current.get(card.id) || card, right, dayOf(Date.now()), Date.now())),
    [save],
  );
  const hide = useCallback((card: DeckCard) => save(card.id, hidden(dayOf(Date.now()), Date.now())), [save]);
  const restore = useCallback((card: DeckCard) => save(card.id, restored(dayOf(Date.now()), Date.now())), [save]);
  return {
    cards, counts, week, topics, today,
    failed: !maps && ids.isError,
    retry: () => { void ids.refetch(); },
    queue, answer, hide, restore,
  };
}
