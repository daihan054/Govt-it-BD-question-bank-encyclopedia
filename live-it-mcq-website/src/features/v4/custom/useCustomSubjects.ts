import { useCallback, useMemo } from 'react';
import { useIndex } from '@/data/queries';
import { mcqSubCounts, mcqTopicCounts, writtenSubCounts, writtenTopicCounts, type QuestionSource } from '@/data/select';
import type { DataIndex, McqSub, WrittenQuestion } from '@/data/types';
import { GENERAL, tn } from '@/lib/bn';
import { countsOf, type CustomKind } from '@/lib/customExam';
import { wSubName } from '@/lib/wcover';
import { useSource } from '@/features/mcq/data';
import { shownWritten, useAllWrittenWhen, useWSource } from '@/features/v3/written/data';
import type { CustomSubject } from './types';

/* the exam pool of a subtopic in the visible source(s) (gradable and not in conflict, McqSub.e): only these can go into an
   MCQ exam, and useMcqPools keeps exactly these, so the counts shown match what Start can draw */
const gradable = (s: McqSub, src: QuestionSource): number =>
  (src === 'practice' ? 0 : s.e[0]) + (src === 'previous' ? 0 : s.e[1]);

/* IT subjects first, then General, each group in Subject Care's order (most questions first, ties in bank order) */
const grouped = (list: CustomSubject[]): CustomSubject[] => [...list.filter(s => !s.general), ...list.filter(s => s.general)];

function mcqSubjects(index: DataIndex, src: QuestionSource): CustomSubject[] {
  const byTopic = new Map(index.mcq.topics.map(t => [t.topic, t]));
  const out: CustomSubject[] = [];
  for (const { key } of mcqTopicCounts(index, src)) {
    const t = byTopic.get(key);
    if (!t) continue;
    const n = t.subs.reduce((a, s) => a + gradable(s, src), 0);
    if (n <= 0) continue;
    const bySub = new Map(t.subs.map(s => [s.sub, s]));
    const subs = mcqSubCounts(t, src)
      .map(({ key: sub }) => ({ key: sub, label: sub || 'Others', n: gradable(bySub.get(sub) as McqSub, src) }))
      .filter(s => s.n > 0);
    out.push({ topic: key, name: tn(key), n, general: GENERAL.includes(key), subs });
  }
  return grouped(out);
}

/* written: 'both' counts from index.json; 'previous' / 'practice' count the loaded written bank cut to the source
   (index.json has no per-source written counts). Sub keys are WrittenQuestion.sub ('' = Others), the keys
   wSubFromParam gives back */
function writtenSubjects(index: DataIndex, src: QuestionSource, all: WrittenQuestion[] | undefined): CustomSubject[] | null {
  const byTopic = new Map(index.written.topics.map(t => [t.topic, t]));
  const counts = src === 'both'
    ? writtenTopicCounts(index).map(({ key, n }) => {
      const t = byTopic.get(key);
      return { topic: key, n, subs: t ? writtenSubCounts(t) : [] };
    })
    : all ? countsOf(index.written.topics, shownWritten(all, src) ?? []) : null;
  if (!counts) return null;
  const out: CustomSubject[] = counts.filter(c => byTopic.has(c.topic)).map(({ topic, n, subs }) => ({
    topic, name: tn(topic), n, general: GENERAL.includes(topic), subs: subs.map(s => ({ key: s.key, label: wSubName(s.key), n: s.n })),
  }));
  return grouped(out);
}

/* The subjects the picker lists for a kind, counting only questions of the current source (MCQ: useSource / isShown
   over index.json, exam-pool MCQs only (McqSub.e); written: useWSource, over the loaded bank unless 'both'). subjects
   is null while loading; error when the written bank fails to load. Subjects with n = 0 are left out; order as Subject
   Care lists them (IT, then General). error also when index.json fails; retry loads what failed again. */
export function useCustomSubjects(kind: CustomKind): { subjects: CustomSubject[] | null; error: boolean; retry: () => void } {
  const indexQuery = useIndex();
  const index = indexQuery.data;
  const src = useSource();
  const wsrc = useWSource();
  const all = useAllWrittenWhen(kind === 'written' && wsrc !== 'both');
  const data = all.data;
  const indexError = indexQuery.isError && !index;
  const allError = kind === 'written' && wsrc !== 'both' && all.isError;
  const { refetch: refetchIndex } = indexQuery;
  const { refetch: refetchAll } = all;
  const retry = useCallback(() => {
    if (indexError) void refetchIndex();
    if (allError) void refetchAll();
  }, [indexError, allError, refetchIndex, refetchAll]);
  const subjects = useMemo(() => {
    if (!index) return null;
    return kind === 'mcq' ? mcqSubjects(index, src) : writtenSubjects(index, wsrc, data);
  }, [index, src, wsrc, data, kind]);
  return { subjects, error: subjects === null && (indexError || allError), retry };
}
