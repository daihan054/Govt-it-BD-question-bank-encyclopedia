import { useMemo } from 'react';
import type { Tally } from '@/lib/tree';
import { rollUp, tallyBy, wOkSet, type Tick, type TreeTick } from '@/lib/wcover';
import { useMemorized, useSettings } from '@/state/store';
import { useWrittenIds, useWrittenProg } from '@/features/written/data';
import { useAllWrittenWhen, wShown } from './data';
import { wSource } from '@/lib/settings';

/* The written trees' ticks, worked out from ids.json (id -> subject) and the progress store alone, so the hub (and the
   home page later) can show them without loading any question file:
   Subject Care: a subject is done when every question's latest grade is "Got it", the section when every subject is.
   Reading mode: a subject is done when every question the question-source setting shows is memorized, the section when
   every such subject is. Under a source filter the shown questions need the question files, so the hub loads them only
   once something is memorized. */

export interface WCareTree {
  ok: Map<string, Tally>; /* per subject: got right / all */
  graded: Map<string, Tally>; /* per subject: graded at all / all */
  tick: TreeTick;
}

export interface WReadTree {
  topics: Map<string, Tally>; /* per subject: memorized / shown */
  tick: TreeTick;
}

export function useWCareTree(): WCareTree | undefined {
  const topicOf = useWrittenIds();
  const prog = useWrittenProg();
  return useMemo(() => {
    if (!topicOf) return undefined;
    const ok = tallyBy(topicOf, wOkSet(prog));
    const graded = tallyBy(topicOf, new Set(prog.keys()));
    return { ok, graded, tick: rollUp(ok.values(), [...graded.values()].some(t => t.done > 0)) };
  }, [topicOf, prog]);
}

/* load: fetch the question files under a source filter even when nothing is memorized yet (the subject list needs them) */
export function useWReadTree(load = true): WReadTree | undefined {
  const topicOf = useWrittenIds();
  const src = wSource(useSettings());
  const memo = useMemorized();
  const filtered = src !== 'both';
  const all = useAllWrittenWhen(filtered && (load || memo.size > 0)).data;
  return useMemo(() => {
    const pairs = filtered
      ? all?.filter(q => wShown(q, src)).map(q => [q.id, q.topic] as const)
      : topicOf;
    if (!pairs) return undefined;
    const topics = tallyBy(pairs, memo);
    return { topics, tick: rollUp(topics.values()) };
  }, [filtered, all, src, topicOf, memo]);
}

const NONE: Tick = { done: false, progress: null };

const pick = (t: TreeTick | undefined): Tick => (t ? { done: t.done, progress: t.progress } : NONE);

/* the Written hub tiles' ticks: Subject Care and Reading mode */
export function useWSectionTicks(): { care: Tick; read: Tick } {
  const care = useWCareTree()?.tick;
  const read = useWReadTree(false)?.tick;
  return useMemo(() => ({ care: pick(care), read: pick(read) }), [care, read]);
}
