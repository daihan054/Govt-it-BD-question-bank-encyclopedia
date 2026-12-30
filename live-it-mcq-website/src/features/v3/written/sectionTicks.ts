import { useMemo } from 'react';
import type { Tally } from '@/lib/tree';
import { rollUp, tallyBy, wOkSet, type Tick, type TreeTick } from '@/lib/wcover';
import { useMemorized } from '@/state/store';
import { useWrittenIds, useWrittenProg } from '@/features/written/data';
import { useAllWrittenWhen, useWSource, wShown } from './data';

/* The written trees' ticks, worked out from ids.json (id -> subject) and the progress store, over the questions the
   written question-source setting shows:
   Subject Care: a subject is done when every shown question's latest grade is "Got it", the section when every subject is.
   Reading mode: a subject is done when every shown question is memorized, the section when every such subject is.
   Under a source filter the shown questions need the question files, so the hub loads them only once something is
   graded (care) or memorized (read). */

export interface WCareTree {
  ok: Map<string, Tally>; /* per subject: got right / shown */
  graded: Map<string, Tally>; /* per subject: graded at all / shown */
  tick: TreeTick;
}

export interface WReadTree {
  topics: Map<string, Tally>; /* per subject: memorized / shown */
  tick: TreeTick;
}

/* id -> subject of every question the setting shows; load: fetch the question files under a filter (else undefined) */
export function useWShownPairs(load = true): (readonly [string, string])[] | Map<string, string> | undefined {
  const topicOf = useWrittenIds();
  const src = useWSource();
  const filtered = src !== 'both';
  const all = useAllWrittenWhen(filtered && load).data;
  return useMemo(() => {
    if (!filtered) return topicOf;
    return all?.filter(q => wShown(q, src)).map(q => [q.id, q.topic] as const);
  }, [filtered, topicOf, all, src]);
}

export function useWCareTree(load = true): WCareTree | undefined {
  const prog = useWrittenProg();
  const pairs = useWShownPairs(load || prog.size > 0);
  return useMemo(() => {
    if (!pairs) return undefined;
    const ok = tallyBy(pairs, wOkSet(prog));
    const graded = tallyBy(pairs, new Set(prog.keys()));
    return { ok, graded, tick: rollUp(ok.values(), [...graded.values()].some(t => t.done > 0)) };
  }, [pairs, prog]);
}

export function useWReadTree(load = true): WReadTree | undefined {
  const memo = useMemorized();
  const pairs = useWShownPairs(load || memo.size > 0);
  return useMemo(() => {
    if (!pairs) return undefined;
    const topics = tallyBy(pairs, memo);
    return { topics, tick: rollUp(topics.values()) };
  }, [pairs, memo]);
}

const NONE: Tick = { done: false, progress: null };

const pick = (t: TreeTick | undefined): Tick => (t ? { done: t.done, progress: t.progress } : NONE);

/* the Written hub tiles' ticks: Subject Care and Reading mode */
export function useWSectionTicks(): { care: Tick; read: Tick } {
  const care = useWCareTree(false)?.tick;
  const read = useWReadTree(false)?.tick;
  return useMemo(() => ({ care: pick(care), read: pick(read) }), [care, read]);
}
