import { useMemo } from 'react';
import type { Tally } from '@/lib/tree';
import { tallyBy, tickOf, wDone, wProgress, wSubCovers, type Tick, type WCoverage } from '@/lib/wcover';
import { useMemorized } from '@/state/store';
import { useWrittenProg } from '@/features/written/data';
import { shownWritten, useWrittenSubjectLoad, useWSource } from './data';
import type { WKind } from './useWSubjectRows';

const NO_PROG = new Map();

/* one subtopic tile: its coverage (total, got right), on reading mode its memorized tally, and its ✓ / % tick */
export type WTopicRow = { sub: string; cover: WCoverage; memo: Tally | undefined; tick: Tick };

/* the subtopic rows of /written/care/<topic> and /written/read/<topic>, biggest first, over the questions the written
   question-source setting shows. A care row's ✓ is every shown question got right, a reading row's ✓ every shown
   question memorized. list and rows stay undefined/null while loading or failed (error, retry). */
export function useWTopicRows(topic: string, kind: WKind) {
  const { list: all, error, retry } = useWrittenSubjectLoad(topic);
  const prog = useWrittenProg();
  const src = useWSource();
  const list = useMemo(() => shownWritten(all, src), [all, src]);
  const subs = useMemo(() => (list ? wSubCovers(topic, list, kind === 'care' ? prog : NO_PROG) : null), [topic, list, kind, prog]);
  const memo = useMemorized();
  const read = useMemo(() => (kind === 'read' && list ? tallyBy(list.map(q => [q.id, q.sub] as const), memo) : null), [kind, list, memo]);
  const rows = useMemo((): WTopicRow[] | null => (subs ? subs.map(({ sub, cover }) => {
    const m = read?.get(sub);
    const tick: Tick = m ? tickOf(m) : { done: kind === 'care' && wDone(cover), progress: kind === 'care' ? wProgress(cover) : null };
    return { sub, cover, memo: m, tick };
  }) : null), [subs, read, kind]);
  return { list, rows, error, retry };
}
