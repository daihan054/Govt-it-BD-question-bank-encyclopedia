import { useState, type ReactNode } from 'react';
import { View } from 'react-native';
import { cn } from '@/components/cn';
import { isPlainText } from '@/components/Markdown';
import type { TextById, WrittenQuestion } from '@/data/types';
import { tn } from '@/lib/bn';
import { NO_ANSWER } from '@/features/written/data';
import { WMarkdown } from '@/features/written/WMarkdown';
import { useWReadList } from '@/features/v3/written/useWReadList';
import {
  Card, Chip, COPY, Disclosure, EmptyState, ErrorState, IconBtn, MemoToggle, Meter, Pager, Segmented, SkeletonCard, SourceChip, T, Tag, useDesktop,
} from '../../kit';
import { PageHeader } from '../../shell/PageHeader';
import { PageScroll } from '../../shell/PageScroll';
import { C } from './copy';

const TAGS = 3;

/* a text without markdown has no .md around it: keep its lines as readable as the .md paragraphs (v4.css, 860 px) */
const readClass = (text: string) => cn('v4-read', isPlainText(text) && 'max-w-[860px]');

/* the exams a question came from (the first few, "+N more" opens the rest); a practice question carries its practice tag */
function Tags({ q }: { q: WrittenQuestion }) {
  const [all, setAll] = useState(false);
  const practice = q.source === 'practice';
  const exams = practice ? [] : q.exams || [];
  if (!practice && !exams.length) return null;
  const shown = all ? exams : exams.slice(0, TAGS);
  return (
    <View testID="wr-tags" className="mt-2 flex-row flex-wrap items-center gap-1.5">
      {practice ? <View className="max-w-full"><Tag tone="warn" label={C.practice(q.tag)} testID="wr-practice" /></View> : null}
      {shown.map((e, i) => <View key={i} className="max-w-full"><Tag label={e} testID="wr-exam" /></View>)}
      {exams.length > TAGS ? (
        <Chip label={all ? C.less : C.more(exams.length - TAGS)} onPress={() => setAll(!all)} testID="wr-more" />
      ) : null}
    </View>
  );
}

/* one question card: number, subject / subtopic / asked tags, star, the question, its tags, the model answer in a
   disclosure and the Memorized switch in the footer (visible while the answer is closed); a memorized card gets a green edge */
function ReadCard({ q, n, k, answers, answersError, on, starred, onStar, topicTag }: {
  q: WrittenQuestion; n: number; k: number; answers: TextById | undefined; answersError?: () => void; on: boolean; starred: boolean;
  onStar: () => void; topicTag?: boolean;
}) {
  const model = answers?.[q.id] ?? NO_ANSWER;
  return (
    <Card testID={`wr-q${k}`} className={cn('mb-3', on && 'border-l-4 border-l-ok')} {...{ dataSet: { memo: on ? 'on' : 'off' } } as object}>
      <View className="mb-1 flex-row items-start justify-between gap-2">
        <View className="min-w-0 flex-1 flex-row flex-wrap items-center gap-1.5 pt-2">
          <T v="label" b tone="sub">{COPY.question(n)}</T>
          {topicTag ? <View className="max-w-full"><Tag label={tn(q.topic)} /></View> : null}
          {q.sub ? <View className="max-w-full"><Tag label={q.sub} testID="wr-subtag" /></View> : null}
          {q.asked > 1 ? <Tag tone="ok" label={C.asked(q.asked)} testID="wr-asked" /> : null}
        </View>
        <IconBtn icon="star" label={starred ? COPY.star.on : COPY.star.off} onPress={onStar} selected={starred}
          tone={starred ? 'warn' : 'sub'} testID={`wr-star${k}`} />
      </View>
      <View className={readClass(q.q)}><WMarkdown text={q.q} /></View>
      <Tags q={q} />
      <Disclosure title={C.answer} className="mt-3" testID={`wr-ans${k}`}>
        {answers ? (
          <View className={readClass(model)} testID={`wr-model${k}`}><WMarkdown text={model} variant="expl" /></View>
        ) : answersError ? <ErrorState onRetry={answersError} testID={`wr-ans-error${k}`} /> : <T v="body" tone="sub">{C.loading}</T>}
      </Disclosure>
      <View className="mt-3 flex-row items-center justify-end border-t border-line pt-3">
        <MemoToggle id={q.id} testID={`wr-memo${k}`} />
      </View>
    </Card>
  );
}

/* Reading mode of a list of written questions (v3 ReadList through useWReadList): the questions the Written source
   shows, 20 a page, the memorized meter (a green banner when all are memorized), the All / Not memorized yet filter,
   then the cards. The screen scrolls itself so a page change goes back to the top. answers stays undefined while they load;
   error (a retry) replaces the list when the questions failed to load, answersError when the model answers did. */
export function ReadList4({ title, list, answers, top, topicTag, error, answersError }: {
  title: string; list: WrittenQuestion[] | undefined; answers: TextById | undefined; top?: ReactNode; topicTag?: boolean;
  error?: () => void; answersError?: () => void;
}) {
  const { shown, view, part, n, num, page, pages, setPage, left, filter, tally, all, memo, marked, scroll, offset,
    toggleBookmark } = useWReadList(list);
  const desk = useDesktop();

  return (
    <PageScroll width="read" scrollRef={scroll} testID="wr-page">
      <PageHeader title={title} chip={<SourceChip kind="written" />} />
      {shown ? <T v="body" tone="sub" className="mb-3">{C.subIntro}</T> : null}
      {n ? (
        <Card tone={all ? 'ok' : 'card'} className="mb-4 gap-3" testID="memo-bar">
          <Meter value={tally.total ? tally.done / tally.total : 0} label={C.memorizedMeter} tone="ok" testID="memo-meter" />
          <T v="label" b={all} tone={all ? 'ok' : 'sub'} testID="memo-count">
            {C.memorizedOf(tally.done, tally.total) + (all ? C.allMemo : '')}
          </T>
          <Segmented label={C.filter} value={left ? 'left' : 'all'} onChange={v => filter(v === 'left')} full={!desk}
            options={[{ value: 'all', label: C.all, testID: 'memo-all' }, { value: 'left', label: C.left, testID: 'memo-left' }]} />
        </Card>
      ) : null}
      {top}
      {error ? <ErrorState onRetry={error} /> : shown ? part.map((q, k) => (
        <ReadCard key={q.id} q={q} k={k} n={num.get(q.id) ?? offset + k + 1} answers={answers} answersError={answersError} on={memo.has(q.id)}
          starred={marked.includes(q.id)} onStar={() => toggleBookmark(q.id)} topicTag={topicTag} />
      )) : <><SkeletonCard /><SkeletonCard /></>}
      {shown && !n ? <EmptyState title={C.empty} testID="wr-empty" /> : null}
      {n && view && !view.length ? <EmptyState title={C.none} icon="check" testID="memo-none" /> : null}
      <Pager page={page + 1} pages={pages} onPage={p => setPage(p - 1)} />
    </PageScroll>
  );
}
