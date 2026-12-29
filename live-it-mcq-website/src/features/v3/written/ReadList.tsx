import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { useWindowDimensions, View, type ScrollViewInstance } from 'react-native';
import { Button } from '@/components/Button';
import { cn } from '@/components/cn';
import { Details } from '@/components/Details';
import { MemoButton } from '@/components/MemoButton';
import { Page } from '@/components/Page';
import { Pill } from '@/components/Pill';
import { Row } from '@/components/Row';
import { SkeletonCard } from '@/components/Skeleton';
import { Star } from '@/components/Star';
import { B, Muted, RowProvider, Txt } from '@/components/Txt';
import type { TextById, WrittenQuestion } from '@/data/types';
import { tn } from '@/lib/bn';
import { tallyDone, tallyOf } from '@/lib/tree';
import { progressStore, useMemorized, useProgress, useSettings } from '@/state/store';
import { H1, P } from '@/features/mcq/Blocks';
import { NO_ANSWER } from '@/features/written/data';
import { AskedPill, Expl, qCount, QHead } from '@/features/written/ui';
import { WMarkdown } from '@/features/written/WMarkdown';
import { wShown } from './data';
import { wSource } from '@/lib/settings';

const SIZE = 20;
const WIDE = 760;

/* the exams a question came from; a practice question carries its practice tag as the bank has it */
function Tags({ q, wide }: { q: WrittenQuestion; wide: boolean }) {
  const practice = q.source === 'practice';
  const exams = practice ? [] : q.exams || [];
  if (!practice && !exams.length) return null;
  return (
    <View testID="wr-tags" className={cn('flex-row flex-wrap gap-1.5', wide ? 'w-[260px] shrink-0 content-start pt-0.5' : 'mt-2')}>
      <RowProvider value>
        {practice ? <Pill tone="warn" testID="wr-practice">{'Practice · ' + (q.tag || 'practice set')}</Pill> : null}
        {exams.map((e, i) => <Pill key={i} testID="wr-exam">{'📝 ' + e}</Pill>)}
      </RowProvider>
    </View>
  );
}

/* a question card; a memorized one gets a green edge, so a scroll shows what is done */
function MemoBox({ on, children, testID }: { on: boolean; children: ReactNode; testID: string }) {
  return (
    <View testID={testID} className={cn('mb-3 mt-3 rounded-xl border bg-card p-4', on ? 'border-l-4 border-ok' : 'border-line')}>
      {children}
    </View>
  );
}

/* Reading mode of a list of written questions, no exam: each question with the exams it came from on its right (below it
   on a phone), its model answer in a collapsed block and, under it, the "memorized" switch. The question-source setting
   decides which questions show. Under the title: how many are memorized and a filter to "Not memorized yet"; the filter
   takes the questions left when it is chosen and keeps them while they get marked, so the page never jumps.
   answers stays undefined while they load. */
export function ReadList({ title, list, answers, top, topicPill }: {
  title: string; list: WrittenQuestion[] | undefined; answers: TextById | undefined; top?: ReactNode; topicPill?: boolean;
}) {
  const src = wSource(useSettings());
  const shown = useMemo(() => list?.filter(q => wShown(q, src)), [list, src]);
  const marked = useProgress(s => s.bookmarks);
  const wide = useWindowDimensions().width >= WIDE;
  const memo = useMemorized();
  const [page, setPage] = useState(0);
  const [left, setLeft] = useState<Set<string> | null>(null);
  const scroll = useRef<ScrollViewInstance>(null);
  useEffect(() => { scroll.current?.scrollTo({ y: 0, animated: false }); }, [page]);
  useEffect(() => { setPage(0); setLeft(null); }, [src]);
  const num = useMemo(() => new Map(shown?.map((q, i) => [q.id, i + 1])), [shown]);
  const view = useMemo(() => (shown && left ? shown.filter(q => left.has(q.id)) : shown), [shown, left]);
  const tally = useMemo(() => tallyOf(shown?.map(q => q.id) ?? [], memo), [shown, memo]);
  const all = tallyDone(tally);
  const n = shown?.length ?? 0;
  const pages = Math.max(1, Math.ceil((view?.length ?? 0) / SIZE));
  const part = view ? view.slice(page * SIZE, page * SIZE + SIZE) : [];
  const filter = (onlyLeft: boolean) => {
    setLeft(onlyLeft && shown ? new Set(shown.filter(q => !memo.has(q.id)).map(q => q.id)) : null);
    setPage(0);
  };

  return (
    <Page scrollRef={scroll}>
      <H1>{title}</H1>
      <P>{shown ? `${qCount(n)} · reading mode: open "Answer" under a question to see its model answer` : ' '}</P>
      {n ? (
        <Row between className="my-1.5 items-center" testID="memo-bar">
          <Txt b={all} tone={all ? 'text-ok' : 'text-mut'} testID="memo-count">
            {`${tally.done} / ${tally.total} memorized${all ? ' · all memorized ✓' : ''}`}
          </Txt>
          <Row>
            <Button size="sm" variant={left ? 'default' : 'primary'} onPress={() => filter(false)} testID="memo-all" aria-pressed={!left}>All</Button>
            <Button size="sm" variant={left ? 'primary' : 'default'} onPress={() => filter(true)} testID="memo-left" aria-pressed={!!left}>Not memorized yet</Button>
          </Row>
        </Row>
      ) : null}
      {top}
      {shown ? part.map((q, k) => (
        <MemoBox key={q.id} testID={`wr-q${k}`} on={memo.has(q.id)}>
          <View className={wide ? 'flex-row items-start gap-4' : undefined}>
            <View className={wide ? 'min-w-0 flex-1' : undefined}>
              <QHead>
                <Row className="shrink content-center">
                  <B>Question {num.get(q.id) ?? page * SIZE + k + 1}</B>
                  {topicPill ? <Pill>{tn(q.topic)}</Pill> : null}
                  {q.sub ? <Pill>{q.sub}</Pill> : null}
                  <AskedPill asked={q.asked} />
                </Row>
                <Star on={marked.includes(q.id)} onPress={() => progressStore.getState().toggleBookmark(q.id)} />
              </QHead>
              <WMarkdown text={q.q} />
            </View>
            <Tags q={q} wide={wide} />
          </View>
          <Details boxed summary="Answer" testID={`wr-ans${k}`}>
            {answers
              ? <Expl top="mt-1" testID={`wr-model${k}`}><WMarkdown text={answers[q.id] ?? NO_ANSWER} variant="expl" /></Expl>
              : <Muted className="mt-1 block">Loading…</Muted>}
          </Details>
          <View className="mt-3">
            <MemoButton on={memo.has(q.id)} onPress={() => progressStore.getState().toggleMemo(q.id)} testID={`wr-memo${k}`} />
          </View>
        </MemoBox>
      )) : <><SkeletonCard options={0} /><SkeletonCard options={0} /></>}
      {shown && !n ? <Muted className="mt-3 block" testID="wr-empty">No questions here.</Muted> : null}
      {n && view && !view.length ? <Muted className="mt-3 block" testID="memo-none">Nothing left here: every question is memorized.</Muted> : null}
      {pages > 1 && (
        <Row between className="mt-1">
          <Button testID="prev" disabled={!page} onPress={() => setPage(page - 1)} className={!page ? 'opacity-60' : undefined}>← Previous</Button>
          <Txt testID="pageno">{page + 1} / {pages}</Txt>
          <Button testID="next" disabled={page + 1 >= pages} onPress={() => setPage(page + 1)} className={page + 1 >= pages ? 'opacity-60' : undefined}>Next →</Button>
        </Row>
      )}
    </Page>
  );
}
