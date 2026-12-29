import { useEffect, useMemo, useRef, useState } from 'react';
import type { ScrollViewInstance } from 'react-native';
import type { WrittenQuestion } from '@/data/types';
import { wSource } from '@/lib/settings';
import { tallyDone, tallyOf } from '@/lib/tree';
import { progressStore, useMemorized, useProgress, useSettings } from '@/state/store';
import { wShown } from './data';

export const READ_PAGE = 20;
const SIZE = READ_PAGE;

/* Reading mode of a list of written questions: the questions the question-source setting shows, numbered in that
   order, 20 a page, with the memorized tally and the "Not memorized yet" filter. The filter takes the questions left
   when it is chosen and keeps them while they get marked, so the page never jumps; a source change resets it. */
export function useWReadList(list: WrittenQuestion[] | undefined) {
  const src = wSource(useSettings());
  const shown = useMemo(() => list?.filter(q => wShown(q, src)), [list, src]);
  const marked = useProgress(s => s.bookmarks);
  const memo = useMemorized();
  const [page, setPage] = useState(0);
  const [left, setLeft] = useState<Set<string> | null>(null);
  const scroll = useRef<ScrollViewInstance>(null);
  useEffect(() => { scroll.current?.scrollTo({ y: 0, animated: false }); }, [page]);
  useEffect(() => { setPage(0); setLeft(null); }, [src]);
  const num = useMemo(() => new Map(shown?.map((q, i) => [q.id, i + 1])), [shown]);
  const view = useMemo(() => (shown && left ? shown.filter(q => left.has(q.id)) : shown), [shown, left]);
  const tally = useMemo(() => tallyOf(shown?.map(q => q.id) ?? [], memo), [shown, memo]);
  const all = tallyDone(tally);
  const n = shown?.length ?? 0;
  const pages = Math.max(1, Math.ceil((view?.length ?? 0) / SIZE));
  const part = view ? view.slice(page * SIZE, page * SIZE + SIZE) : [];
  const filter = (onlyLeft: boolean) => {
    setLeft(onlyLeft && shown ? new Set(shown.filter(q => !memo.has(q.id)).map(q => q.id)) : null);
    setPage(0);
  };
  const toggleMemo = (id: string) => progressStore.getState().toggleMemo(id);
  const toggleBookmark = (id: string) => progressStore.getState().toggleBookmark(id);

  return {
    shown, view, part, n, num, page, pages, setPage, left, filter, tally, all, memo, marked, scroll,
    offset: page * SIZE, toggleMemo, toggleBookmark,
  };
}
