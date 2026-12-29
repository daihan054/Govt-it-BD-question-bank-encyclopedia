import { useRouter } from 'expo-router';
import { useEffect, useMemo, useRef, useState } from 'react';
import type { ScrollViewInstance } from 'react-native';
import type { Question } from '@/data/types';
import { leftTitle, practiceAsExam, scopeResults, shuffle } from '@/lib/exam';
import { ask } from '@/state/dialog';
import type { Scope } from '@/state/types';
import { useProgress } from '@/state/store';
import { statNow, type Stat } from './McqCard';
import { startExam } from './startExam';
import { coverOf, useCovered } from './ticks';

export const PRACTICE_SIZE = 20;

export type Shown = { chosen?: number; stat: Stat };

/* the practice page's logic without its markup: 20 questions a page, an option pick shows the answer at once,
   the scope's history (left exam, delete) and "Take an exam with these" */
export function usePractice({ title, list, scope, onExam }: {
  title: string; list: Question[] | undefined; scope: Scope | null; onExam?: (list: Question[]) => void;
}) {
  const router = useRouter();
  const results = useProgress(s => s.results);
  const deleteResults = useProgress(s => s.deleteResults);
  const answerPractice = useProgress(s => s.answerPractice);
  const scrollRef = useRef<ScrollViewInstance>(null);
  const [page, setPage] = useState(0);
  const [shown, setShown] = useState<Record<string, Shown>>({});

  useEffect(() => { setPage(0); setShown({}); }, [list]);

  const scoped = useMemo(() => (scope ? scopeResults(results, scope) : []), [results, scope]);
  const cov = useCovered();
  const cover = useMemo(() => (scope ? coverOf(cov, scope.topic, scope.sub) : null), [scope, cov]);

  const all = list ?? [];
  const pages = Math.max(1, Math.ceil(all.length / PRACTICE_SIZE));
  const part = all.slice(page * PRACTICE_SIZE, (page + 1) * PRACTICE_SIZE);

  const goPage = (p: number) => {
    setPage(p);
    setShown({});
    scrollRef.current?.scrollTo({ y: 0, animated: false });
  };

  const onLeft = () => {
    if (!cover || !scope || !list) return;
    const left = new Set(cover.left);
    startExam({ id: 'custom', title: leftTitle(title), questions: shuffle(list.filter(q => left.has(q.id))), scope }, router);
  };

  const onDelete = async () => {
    const files = scoped.map(r => r.file);
    const yes = await ask({
      title: 'Delete exam history?', message: `Delete ${files.length} exam${files.length === 1 ? '' : 's'} of "${title}" from Exam History? This cannot be undone.`,
      ok: 'Delete', danger: true,
    });
    if (!yes) return;
    deleteResults(files).then(() => setShown({}), () => {});
  };

  const onAsExam = () => {
    if (!list) return;
    if (onExam) onExam(list);
    else startExam(practiceAsExam(title, list, scope), router);
  };

  const pick = (q: Question, i: number) => {
    if (shown[q.id]) return;
    setShown(s => ({ ...s, [q.id]: { chosen: i, stat: statNow(q.id) } }));
    answerPractice(q.id, i === q.answer ? 'correct' : 'wrong');
  };

  const reveal = (q: Question) => setShown(s => ({ ...s, [q.id]: { stat: statNow(q.id) } }));

  return { scrollRef, page, pages, part, shown, scoped, cover, goPage, onLeft, onDelete, onAsExam, pick, reveal };
}
