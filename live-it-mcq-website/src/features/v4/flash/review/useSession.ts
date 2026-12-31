import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { Question } from '@/data/types';
import { useDeck } from '@/features/flash/useDeck';
import { useIdMaps, useTopicsMcq } from '@/features/mcq/data';
import { dayOf, minuteOf, requeue, reviewed, SESSION_SIZE, type DeckCard } from '@/lib/flashcards';
import { gradable } from '@/lib/settings';
import { useProgress } from '@/state/store';

interface Snap {
  ids: string[];
  cards: Map<string, DeckCard>;
}

export interface Shown {
  picked: number;
  right: boolean;
  /* the box the review moved the card into */
  box: number;
}

export interface Tally {
  right: number;
  wrong: number;
  hidden: number;
}

interface Undo {
  card: DeckCard;
  back: boolean;
}

const ZERO: Tally = { right: 0, wrong: 0, hidden: 0 };

/* One review session of the due cards (of one subject, or all): the due queue is taken once when the deck has loaded
   (the first SESSION_SIZE), so a card answered wrong (due again at once) is not added twice; it comes back AGAIN_GAP
   cards later through requeue. Every answer and hide is saved at once. A card whose question did not load, or has no
   gradable answer, is left out. */
export function useSession(topic: string | null) {
  const deck = useDeck();
  const maps = useIdMaps();
  const saveCard = useProgress(s => s.saveCard);
  const [snap, setSnap] = useState<Snap | null>(null);
  const [queue, setQueue] = useState<string[]>([]);
  const [shown, setShown] = useState<Shown | null>(null);
  const [tally, setTally] = useState<Tally>(ZERO);
  const [undo, setUndo] = useState<Undo | null>(null);
  const [round, setRound] = useState(0);
  /* the showing an answer was saved for: one answer per showing, even on a fast double tap */
  const showing = useRef(0);
  const saved = useRef(-1);

  const start = useCallback(() => {
    const due = deck.queue(topic).slice(0, SESSION_SIZE);
    setSnap({ ids: due.map(c => c.id), cards: new Map(due.map(c => [c.id, c])) });
    setQueue(due.map(c => c.id));
    setShown(null);
    setTally(ZERO);
    setUndo(null);
    setRound(r => r + 1);
    showing.current++;
  }, [deck, topic]);

  const loaded = !!deck.cards;
  useEffect(() => {
    if (!snap && loaded) start();
  }, [snap, loaded, start]);

  const topics = useMemo(() => {
    if (!snap || !maps) return null;
    const t = new Set<string>();
    for (const id of snap.ids) { const x = maps.mcq.get(id); if (x) t.add(x.topic); }
    return [...t].sort();
  }, [snap, maps]);
  const query = useTopicsMcq(topics);
  const byId = useMemo(() => {
    const m = new Map<string, Question>();
    for (const q of query.data || []) if (snap?.cards.has(q.id) && gradable(q)) m.set(q.id, q);
    return m;
  }, [query.data, snap]);

  const ready = !!snap && (snap.ids.length === 0 || topics?.length === 0 || !!query.data);
  const total = ready && snap ? snap.ids.filter(id => byId.has(id)).length : 0;
  const live = useMemo(() => queue.filter(id => byId.has(id)), [queue, byId]);
  const id = live[0] ?? null;
  const q = id ? byId.get(id) ?? null : null;
  const cardOf = useCallback((x: string): DeckCard | null => deck.cards?.find(c => c.id === x) ?? snap?.cards.get(x) ?? null, [deck.cards, snap]);
  const card = id ? cardOf(id) : null;

  const pick = useCallback((i: number) => {
    if (!id || !q || !card || shown || saved.current === showing.current) return;
    if (i < 0 || i >= q.options.length) return;
    saved.current = showing.current;
    const right = i === q.answer;
    const now = Date.now();
    const state = reviewed(card, right, dayOf(now), now);
    void deck.answer(card, right);
    setShown({ picked: i, right, box: state[0] });
    setTally(t => (right ? { ...t, right: t.right + 1 } : { ...t, wrong: t.wrong + 1 }));
  }, [id, q, card, shown, deck]);

  const next = useCallback(() => {
    if (!id || !shown) return;
    setQueue(requeue(live, id, shown.right));
    setShown(null);
    setUndo(null);
    showing.current++;
  }, [id, shown, live]);

  const hide = useCallback(() => {
    if (!id || !card) return;
    void deck.hide(card);
    setUndo({ card, back: !shown || !shown.right });
    setQueue(requeue(live, id, true));
    setShown(null);
    setTally(t => ({ ...t, hidden: t.hidden + 1 }));
    showing.current++;
  }, [id, card, shown, deck, live]);

  /* back to the state the card had before it was hidden (not box 0: the hide is taken back, not a restore) */
  const unhide = useCallback(() => {
    if (!undo) return;
    const c = undo.card;
    void saveCard(c.id, [c.box, c.due, minuteOf(Date.now())]);
    if (undo.back) {
      setQueue(qs => [c.id, ...qs.filter(x => x !== c.id)]);
      setShown(null);
      showing.current++;
    }
    setTally(t => ({ ...t, hidden: Math.max(0, t.hidden - 1) }));
    setUndo(null);
  }, [undo, saveCard]);

  const more = deck.cards && ready && !live.length ? deck.queue(topic).length : 0;

  return {
    deck, ready, failed: deck.failed || query.isError,
    retry: () => { if (deck.failed) deck.retry(); else void query.refetch(); },
    total, left: live.length, round,
    q, card, shown, tally, undo: !!undo,
    done: ready && total > 0 && live.length === 0,
    none: ready && total === 0,
    more,
    pick, next, hide, unhide, start,
  };
}

export type Session = ReturnType<typeof useSession>;
