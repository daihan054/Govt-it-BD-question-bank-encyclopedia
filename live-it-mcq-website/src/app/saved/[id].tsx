import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useRef } from 'react';
import { Page } from '@/components/Page';
import { SkeletonCard } from '@/components/Skeleton';
import { useIndex } from '@/data/queries';
import { useSyncStatus } from '@/state/useSync';
import { useIdMaps, useQuestionsByIds, useSavedExams } from '@/features/mcq/data';
import { startExam } from '@/features/mcq/startExam';

/* #/saved/<id>: a hand-reviewed saved exam */
export default function SavedExamScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const index = useIndex().data;
  const mode = useSyncStatus(s => s.mode);
  const exams = useSavedExams();
  const exam = exams.find(e => e.id === id);
  const maps = useIdMaps();
  const qs = useQuestionsByIds(exam?.ids, maps?.mcq ?? null);
  const started = useRef(false);

  useEffect(() => {
    if (started.current || !index || !mode) return;
    if (!exam) { started.current = true; router.replace('/'); return; }
    if (!qs) return;
    started.current = true;
    startExam({ id: exam.id, title: exam.title, minutes: exam.minutes, questions: qs }, router, true);
  }, [index, mode, exam, qs, router]);

  return <Page><SkeletonCard /></Page>;
}
