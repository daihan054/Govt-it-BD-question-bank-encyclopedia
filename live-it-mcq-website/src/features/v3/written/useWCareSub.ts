import { useMemo, useState } from 'react';
import type { WrittenQuestion } from '@/data/types';
import { wMinPerQ } from '@/lib/settings';
import { wDone, wStarted, writtenCoverage, wSubName, type WCoverage, type WScope } from '@/lib/wcover';
import { useSettings } from '@/state/store';
import { useStartScoped } from '@/features/written/cover';
import { useFrozen, useWrittenProg } from '@/features/written/data';
import { shownWritten, useWrittenSubLoad, useWSource } from './data';

/* the questions of an exam of n from a subtopic: all of them in order, or unread first, then weak, then the got-right ones */
export function pickForExam(list: WrittenQuestion[], cover: WCoverage, n: number): string[] {
  const ids = list.map(q => q.id);
  if (n >= ids.length) return ids;
  const left = new Set(cover.left);
  return [...cover.left, ...ids.filter(id => !left.has(id))].slice(0, Math.max(1, n));
}

/* a Subject Care subtopic: its frozen list of the questions the written question-source setting shows, how much of it
   is got right, and the "Take an exam with these" count dialog state; confirm(n) starts the scoped exam (unread first,
   then weak) from that list only. error (with retry) when the questions failed to load. */
export function useWCareSub(topic: string, sub: string) {
  const src = useWSource();
  const load = useWrittenSubLoad(topic, sub);
  const fresh = shownWritten(load.list, src);
  const list = useFrozen(topic + '\u0000' + sub + '\u0000' + src, !!fresh, () => fresh as WrittenQuestion[]);
  const prog = useWrittenProg();
  const scope = useMemo<WScope>(() => ({ topic, sub }), [topic, sub]);
  const cover = useMemo(() => (list ? writtenCoverage(scope, list, prog) : undefined), [scope, list, prog]);
  const per = wMinPerQ(useSettings());
  const [open, setOpen] = useState(false);
  const start = useStartScoped();
  const name = wSubName(sub);

  const done = wDone(cover);
  const started = wStarted(cover);

  const confirm = (n: number) => {
    setOpen(false);
    if (!list || !cover) return;
    const ids = pickForExam(list, cover, n);
    const again = n < cover.total && started && !done && ids.every(id => cover.left.includes(id));
    start(scope, ids, list, again);
  };

  return { list, cover, name, per, done, started, open, setOpen, confirm, error: !list && load.error, retry: load.retry };
}
