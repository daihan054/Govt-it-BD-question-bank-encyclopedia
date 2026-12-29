import { useRef, useState } from 'react';
import type { ScrollViewInstance } from 'react-native';
import type { WrittenQuestion } from '@/data/types';
import type { AiSummary, Grade } from '@/state/types';
import { progressStore, useProgress } from '@/state/store';
import { modelAnswer, useWrittenProg } from './data';

export const WRITTEN_PAGE = 20;
const SIZE = WRITTEN_PAGE;

export type WAiMark = { grade: Grade; summary: AiSummary };

/* the state and actions of a topic's written question list (20 a page): which answer blocks are open, the loaded model
   answers, this visit's grades and AI marks; grading closes the block and opens the next one, on the next page when it
   was the last. list stays undefined while it loads. */
export function useWrittenList(list: WrittenQuestion[] | undefined) {
  const [page, setPage] = useState(0);
  const [open, setOpen] = useState<Set<string>>(() => new Set());
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState<Set<string>>(() => new Set());
  const [graded, setGraded] = useState<Record<string, Grade>>({});
  const [ai, setAi] = useState<Record<string, WAiMark>>({});
  const scroll = useRef<ScrollViewInstance>(null);
  const cards = useRef<Record<string, unknown>>({});
  const prog = useWrittenProg();
  const marked = useProgress(s => s.bookmarks);
  const drafts = useProgress(s => s.drafts);

  const all = list ?? [];
  const pages = Math.max(1, Math.ceil(all.length / SIZE));
  const part = all.slice(page * SIZE, (page + 1) * SIZE);

  const setOne = (id: string, on: boolean) => setOpen(s => {
    const next = new Set(s);
    if (on) next.add(id);
    else next.delete(id);
    return next;
  });
  const goPage = (p: number, openFirst = false) => {
    setPage(p);
    setOpen(openFirst ? new Set([all[p * SIZE].id]) : new Set());
    scroll.current?.scrollTo({ y: 0, animated: false });
  };
  const reveal = async (q: WrittenQuestion) => {
    setBusy(s => new Set(s).add(q.id));
    const text = await modelAnswer(q);
    setAnswers(a => ({ ...a, [q.id]: text }));
    setBusy(s => { const next = new Set(s); next.delete(q.id); return next; });
  };
  const scrollTo = (id: string) => setTimeout(() => {
    const el = cards.current[id] as unknown as HTMLElement | null;
    if (el && typeof el.scrollIntoView === 'function') el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 30);
  const hide = (q: WrittenQuestion) => {
    setAnswers(a => { const rest = { ...a }; delete rest[q.id]; return rest; });
    scrollTo(q.id);
  };
  const next = (k: number) => {
    const at = page * SIZE + k;
    setOne(all[at].id, false);
    if (k + 1 < part.length) {
      const id = part[k + 1].id;
      setOne(id, true);
      scrollTo(id);
    } else if (page + 1 < pages) goPage(page + 1, true);
  };
  const grade = (q: WrittenQuestion, k: number, g: Grade) => {
    const summary = ai[q.id]?.summary;
    if (summary) progressStore.getState().gradeWritten(q.id, g, undefined, summary);
    else progressStore.getState().gradeWritten(q.id, g);
    setGraded(s => ({ ...s, [q.id]: g }));
    next(k);
  };
  const aiResult = (q: WrittenQuestion, mark: WAiMark) => {
    setAi(s => ({ ...s, [q.id]: mark }));
    if (answers[q.id] === undefined) reveal(q);
  };
  const toggleBookmark = (id: string) => progressStore.getState().toggleBookmark(id);
  const saveDraft = (id: string, text: string) => progressStore.getState().saveDraft(id, text);

  return {
    page, pages, part, offset: page * SIZE, open, setOne, answers, busy, graded, ai, scroll, cards, prog, marked,
    drafts: drafts || {}, goPage, reveal, hide, grade, aiResult, toggleBookmark, saveDraft,
  };
}
