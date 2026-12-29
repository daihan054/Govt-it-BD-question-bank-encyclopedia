import { useMemo } from 'react';
import { wSource } from '@/lib/settings';
import type { Tally } from '@/lib/tree';
import { tallyBy, tickOf, wDone, wProgress, wSubCovers, type Tick, type WCoverage } from '@/lib/wcover';
import { useMemorized, useSettings } from '@/state/store';
import { useWrittenProg } from '@/features/written/data';
import { useWrittenSubject, wShown } from './data';
import type { WKind } from './useWSubjectRows';

const NO_PROG = new Map();

/* one subtopic tile: its coverage (total, got right), on reading mode its memorized tally, and its ✓ / % tick */
export type WTopicRow = { sub: string; cover: WCoverage; memo: Tally | undefined; tick: Tick };

/* the subtopic rows of /written/care/<topic> and /written/read/<topic>, biggest first. A care row's ✓ is every
   question got right, a reading row's ✓ every shown question memorized. list and rows stay undefined/null while loading. */
export function useWTopicRows(topic: string, kind: WKind) {
  const all = useWrittenSubject(topic);
  const prog = useWrittenProg();
  const src = wSource(useSettings());
  const list = useMemo(() => (kind === 'read' ? all?.filter(q => wShown(q, src)) : all), [all, kind, src]);
  const subs = useMemo(() => (list ? wSubCovers(topic, list, kind === 'care' ? prog : NO_PROG) : null), [topic, list, kind, prog]);
  const memo = useMemorized();
  const read = useMemo(() => (kind === 'read' && list ? tallyBy(list.map(q => [q.id, q.sub] as const), memo) : null), [kind, list, memo]);
  const rows = useMemo((): WTopicRow[] | null => (subs ? subs.map(({ sub, cover }) => {
    const m = read?.get(sub);
    const tick: Tick = m ? tickOf(m) : { done: kind === 'care' && wDone(cover), progress: kind === 'care' ? wProgress(cover) : null };
    return { sub, cover, memo: m, tick };
  }) : null), [subs, read, kind]);
  return { list, rows };
}
