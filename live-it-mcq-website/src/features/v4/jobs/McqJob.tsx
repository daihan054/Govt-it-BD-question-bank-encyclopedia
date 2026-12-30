import { useMemo } from 'react';
import { View } from 'react-native';
import { useImageSizes } from '@/data/queries';
import type { Question } from '@/data/types';
import { useIdMaps, useQuestionsByIds, useSource } from '@/features/mcq/data';
import { ExplainProvider } from '@/features/mcq/explain';
import { sizesFor } from '@/features/mcq/imageSizes';
import { useJobList } from '@/features/mcq/jobs';
import { McqAnswer } from '@/features/mcq/McqCard';
import { PRACTICE_SIZE, usePractice } from '@/features/mcq/usePractice';
import { timeText } from '@/features/v3/CountDialog';
import { useCountExamCore } from '@/features/v3/mcq/useCountExamCore';
import { tn } from '@/lib/bn';
import { gradable } from '@/lib/settings';
import { useProgress } from '@/state/store';
import { Btn, CountSheet, McqQuestion, Pager, SkeletonCard, SourceChip, StickyActionBar, T, useDesktop } from '../kit';
import { PageHeader } from '../shell/PageHeader';
import { PageScroll } from '../shell/PageScroll';
import type { ScreenProps } from '../shell/types';
import { JCOPY } from './copy';
import { SourceEmpty } from './JobsList';

/* /v4/mcq/job/<name>: one exam's MCQs as a practice page (no subtopic scope); "Take an exam with these" (top right on
   desktop, the sticky bottom bar on a phone, as on Subject Care) asks how many first. An old name of the exam (aka) opens
   the same page. */
export function McqJob({ params }: ScreenProps) {
  const name = params.name ?? '';
  const all = useJobList('mcq');
  const job = useMemo(() => (all ? all.find(j => j.name === name || !!j.aka?.includes(name)) ?? { name, ids: [], w: [] } : null), [all, name]);
  const maps = useIdMaps();
  const list = useQuestionsByIds(job ? job.ids : null, maps?.mcq ?? null);
  const title = job ? job.name : name;
  const exam = useCountExamCore({ title });
  return (
    <ExplainProvider>
      <Practice key={title} title={title} list={list} onExam={exam.open} />
      <CountSheet visible={exam.visible} total={exam.total} timeLabel={n => timeText(n, exam.per, 's')} note={exam.note}
        onClose={exam.close} onConfirm={exam.confirm} />
    </ExplainProvider>
  );
}

function Practice({ title, list, onExam }: { title: string; list: Question[] | undefined; onExam: (list: Question[]) => void }) {
  const sizes = useImageSizes().data;
  const marks = useProgress(s => s.bookmarks);
  const toggleStar = useProgress(s => s.toggleBookmark);
  const { scrollRef, page, pages, part, shown, goPage, onAsExam, pick, reveal } = usePractice({ title, list, scope: null, onExam });
  const src = useSource();
  const desk = useDesktop();
  const canExam = !!list && list.some(gradable);
  const asExam = <Btn variant="primary" size={desk ? 'md' : 'lg'} full={!desk} testID="asExam" onPress={onAsExam}>{JCOPY.asExam}</Btn>;

  return (
    <PageScroll scrollRef={scrollRef}>
        <PageHeader title={title} chip={<SourceChip kind="mcq" />} actions={desk && canExam ? asExam : undefined} />
        {!list ? <><SkeletonCard /><SkeletonCard /></> : (
          <>
            <T tone="sub" testID="job-intro">{JCOPY.mcqIntro(list.length)}</T>
            <View className="h-3" />
            {part.length ? part.map((q, k) => {
              const s = shown[q.id];
              const can = gradable(q);
              return (
                <McqQuestion key={q.id} testID={`q${k}`} n={page * PRACTICE_SIZE + k + 1} question={q.q} options={q.options} mode="practice"
                  selected={s?.chosen} chosen={s?.chosen} answer={q.answer} reveal={!!s && can}
                  onSelect={can && !s ? i => pick(q, i) : undefined}
                  topicLabel={q.topic ? tn(q.topic) : undefined} conflict={!!q.conflict}
                  starred={marks.includes(q.id)} onToggleStar={() => toggleStar(q.id)}
                  imageSizes={sizesFor(sizes, q.q, ...q.options)}
                  after={s ? <McqAnswer q={q} stat={s.stat} />
                    : !can ? <View className="flex-row"><Btn testID="showAns" onPress={() => reveal(q)}>{JCOPY.showAnswer}</Btn></View> : undefined} />
              );
            }) : src !== 'both' ? <SourceEmpty kind="mcq" src={src} /> : <T tone="sub" testID="job-empty">{JCOPY.noQuestions}</T>}
            {part.some(q => !gradable(q)) ? <T tone="sub" className="mt-1">{JCOPY.ungradable}</T> : null}
            <Pager page={page + 1} pages={pages} onPage={p => goPage(p - 1)} />
            {canExam && !desk ? <StickyActionBar>{asExam}</StickyActionBar> : null}
          </>
        )}
    </PageScroll>
  );
}
