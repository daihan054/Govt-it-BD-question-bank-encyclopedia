import { useMemo, useRef, useState } from 'react';
import type { ScrollViewInstance } from 'react-native';
import { useImageSizes, useTopicMcq } from '@/data/queries';
import { isShown, type QuestionSource } from '@/data/select';
import type { ImageSizes, Question } from '@/data/types';
import { scopeTitle } from '@/lib/exam';
import { useMemorized } from '@/state/store';
import { useSource } from '@/features/mcq/data';

export const READ_SIZE = 20;

/* the tags a reading card shows: a practice question's set tag (one tag can name two sets, "A], [B") when the source
   setting shows both kinds, then the exams it was asked in */
export function readTags(q: Question, src: QuestionSource): { practice: string[]; exams: string[] } {
  const practice = src === 'both' && q.source === 'practice' && !!q.tag;
  return { practice: practice ? q.tag.split('], [').map(t => t.trim()).filter(Boolean) : [], exams: q.exams || [] };
}

/* reading mode's logic without its markup: the subtopic's MCQs, 20 a page, the memorized count and the
   "Not memorized yet" filter, which keeps the questions left at the moment it is pressed */
export function useReadList(topic: string, sub: string) {
  const src = useSource();
  const query = useTopicMcq(topic);
  const sizes: ImageSizes | undefined = useImageSizes().data;
  const memo = useMemorized();
  const list = useMemo(() => {
    const data = query.data ?? (query.isError ? [] : undefined);
    return data?.filter(q => isShown(q.source, src) && (!sub || q.sub === sub));
  }, [query.data, query.isError, src, sub]);
  const number = useMemo(() => new Map((list || []).map((q, i) => [q.id, i + 1])), [list]);
  const scrollRef = useRef<ScrollViewInstance>(null);
  const [page, setPage] = useState(0);
  const [only, setOnly] = useState<Set<string> | null>(null);
  const [seen, setSeen] = useState(list);
  if (seen !== list) { setSeen(list); setPage(0); setOnly(null); }
  const shown = useMemo(() => (list && only ? list.filter(q => only.has(q.id)) : list), [list, only]);
  const title = scopeTitle(topic, sub);

  const pages = Math.max(1, Math.ceil((shown?.length ?? 0) / READ_SIZE));
  const part = (shown ?? []).slice(page * READ_SIZE, (page + 1) * READ_SIZE);
  const goPage = (p: number) => {
    setPage(p);
    scrollRef.current?.scrollTo({ y: 0, animated: false });
  };
  const filter = (next: Set<string> | null) => {
    setOnly(next);
    goPage(0);
  };
  const showAll = () => filter(null);
  const showLeft = () => filter(new Set((list ?? []).filter(q => !memo.has(q.id)).map(q => q.id)));
  const got = (list ?? []).reduce((a, q) => a + (memo.has(q.id) ? 1 : 0), 0);
  const allDone = !!list && list.length > 0 && got === list.length;

  const failed = query.isError;
  const retry = () => { void query.refetch(); };

  return { src, sizes, memo, list, shown, number, title, scrollRef, page, pages, part, only, goPage, showAll, showLeft, got, allDone, failed, retry };
}
