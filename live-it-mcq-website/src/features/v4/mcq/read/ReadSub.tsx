import { View } from 'react-native';
import { Markdown } from '@/components/Markdown';
import { useExplanations, useImageSizes } from '@/data/queries';
import type { ImageSizes, Question } from '@/data/types';
import { tn } from '@/lib/bn';
import { useProgress } from '@/state/store';
import { sizesFor } from '@/features/mcq/imageSizes';
import { READ_SIZE, readTags, useReadList } from '@/features/v3/mcq/useReadList';
import {
  Card, Disclosure, EmptyState, ErrorState, McqQuestion, MemoToggle, Meter, Pager, Segmented, SkeletonCard, SkeletonText, SourceChip, T, Tag,
} from '../../kit';
import { PageHeader } from '../../shell/PageHeader';
import { PageScroll, type ScrollRef } from '../../shell/PageScroll';
import type { ScreenProps } from '../../shell/types';
import { RCOPY } from './copy';

function ExplText({ topic, id }: { topic: string; id: string }) {
  const all = useExplanations(topic);
  const sizes = useImageSizes().data;
  if (all.isPending) return <SkeletonText lines={3} />;
  if (all.isError && !all.data) return <ErrorState onRetry={() => { void all.refetch(); }} testID="expl-error" />;
  const text = all.data?.[id];
  return text ? <Markdown text={text} imageSizes={sizesFor(sizes, text)} /> : <T tone="sub">{RCOPY.noExpl}</T>;
}

/* one reading card: the options with the right one marked, the tags, the explanation fold, and the Memorized switch in
   the footer; a memorized card gets a green edge */
function ReadCard({ q, n, k, sizes, on }: { q: Question; n: number; k: number; sizes?: ImageSizes; on: boolean }) {
  const starred = useProgress(s => s.bookmarks.includes(q.id));
  const toggle = useProgress(s => s.toggleBookmark);
  const tags = readTags(q);
  const after = (
    <>
      {tags.practice.length || tags.exams.length ? (
        <View className="flex-row flex-wrap gap-1.5">
          {tags.practice.map((t, i) => <Tag key={'p' + i} label={t} tone="warn" testID="practice-tag" />)}
          {tags.exams.map((e, i) => <Tag key={'e' + i} label={e} testID="exam-tag" />)}
        </View>
      ) : null}
      {q.hasExpl ? (
        <Disclosure title={RCOPY.explanation} className="mt-3" testID="expl-details">
          <View className="v4-read"><ExplText topic={q.topic} id={q.id} /></View>
        </Disclosure>
      ) : null}
    </>
  );
  return (
    <View className="relative">
      <McqQuestion n={n} question={q.q} options={q.options} mode="read" answer={q.answer} answerText={q.answerText}
        topicLabel={q.topic ? tn(q.topic) : undefined} conflict={!!q.conflict} starred={starred} onToggleStar={() => toggle(q.id)}
        imageSizes={sizesFor(sizes, q.q, ...q.options)} after={after} footer={<MemoToggle id={q.id} testID={`memo-${k}`} />} testID={`q${k}`} />
      {on ? <View pointerEvents="none" testID={`memo-edge-${k}`} className="absolute inset-x-0 bottom-3 top-0 rounded-xl border border-l-4 border-ok" /> : null}
    </View>
  );
}

/* /v4/mcq/read/<topic>/<sub>: the subtopic's MCQs with the answers shown, 20 a page; the memorized meter and the
   "Not memorized yet" filter (it keeps the questions left when it is pressed, so marking one never moves the page) */
export function ReadSub({ params }: ScreenProps) {
  const { sizes, memo, list, shown, number, title, scrollRef, page, pages, part, only, goPage, showAll, showLeft, got, allDone, failed, retry } =
    useReadList(params.topic ?? '', params.sub ?? '');
  const ref = scrollRef as unknown as ScrollRef;
  const head = <PageHeader title={title} chip={<SourceChip kind="mcq" />} />;
  if (failed && !list?.length) return <PageScroll scrollRef={ref}>{head}<ErrorState onRetry={retry} /></PageScroll>;
  if (!list || !shown) return <PageScroll scrollRef={ref}>{head}<SkeletonCard /><SkeletonCard /></PageScroll>;
  return (
    <PageScroll scrollRef={ref}>
      {head}
      <T tone="sub" className="mb-3" testID="read-count">{RCOPY.readCount(list.length)}</T>
      {list.length > 0 && (
        <Card className="mb-4 gap-3" tone={allDone ? 'ok' : 'card'} testID="memo-card">
          <Meter value={got / list.length} tone={allDone ? 'ok' : 'blue'} label={RCOPY.memoCount(got, list.length, allDone)}
            testID="memo-count" />
          <Segmented label={RCOPY.filter} testID="memo-filter" value={only ? 'left' : 'all'} onChange={v => (v === 'left' ? showLeft() : showAll())}
            options={[{ value: 'all', label: RCOPY.filterAll, testID: 'memo-all' }, { value: 'left', label: RCOPY.filterLeft, testID: 'memo-left' }]} />
        </Card>
      )}
      {part.length ? part.map((q, k) => (
        <ReadCard key={q.id} q={q} k={k} n={number.get(q.id) ?? page * READ_SIZE + k + 1} sizes={sizes} on={memo.has(q.id)} />
      )) : <EmptyState title={only ? RCOPY.noneLeft : RCOPY.none} testID="memo-none" />}
      <Pager page={page + 1} pages={pages} onPage={p => goPage(p - 1)} />
    </PageScroll>
  );
}
