import { useMemo } from 'react';
import { useIndex } from '@/data/queries';
import { mcqSubCounts, mcqTopicCounts, writtenSubCounts, writtenTopicCounts, type QuestionSource } from '@/data/select';
import type { DataIndex, McqSub } from '@/data/types';
import { GENERAL, tn } from '@/lib/bn';
import type { CustomKind } from '@/lib/customExam';
import { wSubName } from '@/lib/wcover';
import { useSource } from '@/features/mcq/data';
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

/* written: every question (the written source setting hides none, as on the care pages); sub keys are
   WrittenQuestion.sub ('' = Others), the keys wSubFromParam gives back */
function writtenSubjects(index: DataIndex): CustomSubject[] {
  const byTopic = new Map(index.written.topics.map(t => [t.topic, t]));
  const out: CustomSubject[] = [];
  for (const { key, n } of writtenTopicCounts(index)) {
    const t = byTopic.get(key);
    if (!t) continue;
    const subs = writtenSubCounts(t).map(s => ({ key: s.key, label: wSubName(s.key), n: s.n }));
    out.push({ topic: key, name: tn(key), n, general: GENERAL.includes(key), subs });
  }
  return grouped(out);
}

/* The subjects the picker lists for a kind, from index.json (useIndex), counting only questions of the current source
   (MCQ: useSource / isShown; written: every question) and only exam-pool MCQs (McqSub.e). null while index.json loads.
   Subjects with n = 0 are left out; order as Subject Care lists them (IT, then General). */
export function useCustomSubjects(kind: CustomKind): CustomSubject[] | null {
  const index = useIndex().data;
  const src = useSource();
  return useMemo(() => {
    if (!index) return null;
    return kind === 'mcq' ? mcqSubjects(index, src) : writtenSubjects(index);
  }, [index, src, kind]);
}
