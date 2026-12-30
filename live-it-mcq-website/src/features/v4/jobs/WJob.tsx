import { useMemo } from 'react';
import { View } from 'react-native';
import type { TextById, WrittenQuestion } from '@/data/types';
import { useJobList } from '@/features/mcq/jobs';
import { NO_ANSWER, useAnswersOf, useWrittenByIds } from '@/features/written/data';
import { qCount } from '@/features/written/ui';
import { WMarkdown } from '@/features/written/WMarkdown';
import { useWSource } from '@/features/v3/written/data';
import { useWReadList } from '@/features/v3/written/useWReadList';
import { tn } from '@/lib/bn';
import { Card, COPY, Disclosure, IconBtn, MemoToggle, Pager, Segmented, SkeletonCard, SourceChip, T, Tag } from '../kit';
import { PageHeader } from '../shell/PageHeader';
import { PageScroll } from '../shell/PageScroll';
import type { ScreenProps } from '../shell/types';
import { JCOPY } from './copy';
import { SourceEmpty } from './JobsList';

const NONE: string[] = [];

/* /v4/written/job/<name>: one exam's written questions in reading mode (answers from every subject they belong to), with
   the memorized tally, the "Not memorized yet" filter and a Memorized switch on every question */
export function WJob({ params }: ScreenProps) {
  const name = params.name ?? '';
  const all = useJobList('written');
  const job = useMemo(() => (all ? all.find(j => j.name === name || !!j.aka?.includes(name)) ?? null : undefined), [all, name]);
  const list = useWrittenByIds(job === undefined ? undefined : job ? job.w : NONE);
  const answers = useAnswersOf(list && list.length ? list.map(q => q.topic) : undefined);
  const ready = !!list && (!list.length || answers.isSuccess || answers.isError);
  return <ReadList key={name} title={job ? job.name : name} list={list} answers={ready ? answers.data ?? {} : undefined} />;
}

function ReadList({ title, list, answers }: { title: string; list: WrittenQuestion[] | undefined; answers: TextById | undefined }) {
  const { shown, view, part, n, num, page, pages, setPage, left, filter, tally, all, memo, marked, scroll, offset, toggleBookmark } = useWReadList(list);
  const src = useWSource();

  return (
    <PageScroll scrollRef={scroll}>
      <PageHeader title={title} chip={<SourceChip kind="written" />} />
      <T tone="sub" testID="job-intro">{shown ? JCOPY.wIntro(qCount(n)) : ' '}</T>
      {n ? (
        <View className="my-3 flex-row flex-wrap items-center justify-between gap-2" testID="memo-bar">
          <T b={all} tone={all ? 'ok' : 'sub'} testID="memo-count">{JCOPY.memoCount(tally.done, tally.total, all)}</T>
          <Segmented label={JCOPY.memoFilter} value={left ? 'left' : 'all'} onChange={v => filter(v === 'left')} testID="memo-filter"
            options={[{ value: 'all', label: JCOPY.memoAll, testID: 'memo-all' }, { value: 'left', label: JCOPY.memoLeft, testID: 'memo-left' }]} />
        </View>
      ) : <View className="h-3" />}
      {shown ? part.map((q, k) => {
        const on = memo.has(q.id);
        const practice = q.source === 'practice';
        const exams = practice ? [] : q.exams || [];
        return (
          <Card key={q.id} testID={`wr-q${k}`} className={on ? 'mb-3 border-l-4 border-ok' : 'mb-3'}>
            <View className="mb-1 flex-row items-start justify-between gap-2">
              <View className="flex-1 flex-row flex-wrap items-center gap-2">
                <T v="label" b tone="sub">{COPY.question(num.get(q.id) ?? offset + k + 1)}</T>
                <Tag label={tn(q.topic)} />
                {q.sub ? <Tag label={q.sub} /> : null}
                {q.asked > 1 ? <Tag label={JCOPY.asked(q.asked)} tone="ok" /> : null}
              </View>
              <IconBtn icon="star" label={marked.includes(q.id) ? COPY.star.on : COPY.star.off} onPress={() => toggleBookmark(q.id)}
                selected={marked.includes(q.id)} tone={marked.includes(q.id) ? 'warn' : 'sub'} testID={`wr-star${k}`} />
            </View>
            <View className="v4-read"><WMarkdown text={q.q} /></View>
            {practice || exams.length ? (
              <View testID="wr-tags" className="mt-2 flex-row flex-wrap gap-1.5">
                {practice ? <Tag label={JCOPY.practice(q.tag)} tone="warn" testID="wr-practice" /> : null}
                {exams.map((e, i) => <Tag key={i} label={'📝 ' + e} testID="wr-exam" />)}
              </View>
            ) : null}
            <Disclosure title={JCOPY.answer} className="mt-3" testID={`wr-ans${k}`}>
              <View className="v4-read" testID={`wr-model${k}`}>
                {answers ? <WMarkdown text={answers[q.id] ?? NO_ANSWER} variant="expl" /> : <T tone="sub">{JCOPY.loading}</T>}
              </View>
            </Disclosure>
            <View className="mt-3 flex-row justify-end border-t border-line pt-3">
              <MemoToggle id={q.id} testID={`wr-memo${k}`} />
            </View>
          </Card>
        );
      }) : <><SkeletonCard /><SkeletonCard /></>}
      {shown && !n ? src !== 'both' ? <SourceEmpty kind="written" src={src} /> : <T tone="sub" className="mt-3" testID="wr-empty">{JCOPY.noQuestions}</T> : null}
      {n && view && !view.length ? <T tone="sub" className="mt-3" testID="memo-none">{JCOPY.memoNone}</T> : null}
      <Pager page={page + 1} pages={pages} onPage={p => setPage(p - 1)} />
    </PageScroll>
  );
}
