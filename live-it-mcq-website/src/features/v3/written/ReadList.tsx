import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { useWindowDimensions, View, type ScrollViewInstance } from 'react-native';
import { Button } from '@/components/Button';
import { cn } from '@/components/cn';
import { Details } from '@/components/Details';
import { Page } from '@/components/Page';
import { Pill } from '@/components/Pill';
import { Row } from '@/components/Row';
import { SkeletonCard } from '@/components/Skeleton';
import { Star } from '@/components/Star';
import { B, Muted, RowProvider, Txt } from '@/components/Txt';
import type { TextById, WrittenQuestion } from '@/data/types';
import { tn } from '@/lib/bn';
import { progressStore, useProgress, useSettings } from '@/state/store';
import { H1, P } from '@/features/mcq/Blocks';
import { NO_ANSWER } from '@/features/written/data';
import { AskedPill, Expl, qCount, QBox, QHead } from '@/features/written/ui';
import { WMarkdown } from '@/features/written/WMarkdown';
import { wShown } from './data';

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

/* Reading mode of a list of written questions, no exam: each question with the exams it came from on its right (below it
   on a phone) and its model answer in a collapsed block. The question-source setting decides which questions show.
   answers stays undefined while they load. */
export function ReadList({ title, list, answers, top, topicPill }: {
  title: string; list: WrittenQuestion[] | undefined; answers: TextById | undefined; top?: ReactNode; topicPill?: boolean;
}) {
  const src = useSettings().questionSource;
  const shown = useMemo(() => list?.filter(q => wShown(q, src)), [list, src]);
  const marked = useProgress(s => s.bookmarks);
  const wide = useWindowDimensions().width >= WIDE;
  const [page, setPage] = useState(0);
  const scroll = useRef<ScrollViewInstance>(null);
  useEffect(() => { scroll.current?.scrollTo({ y: 0, animated: false }); }, [page]);
  useEffect(() => { setPage(0); }, [src]);
  const n = shown?.length ?? 0;
  const pages = Math.max(1, Math.ceil(n / SIZE));
  const part = shown ? shown.slice(page * SIZE, page * SIZE + SIZE) : [];

  return (
    <Page scrollRef={scroll}>
      <H1>{title}</H1>
      <P>{shown ? `${qCount(n)} · reading mode: open "Answer" under a question to see its model answer` : ' '}</P>
      {top}
      {shown ? part.map((q, k) => (
        <QBox key={q.id} testID={`wr-q${k}`} className="mt-3">
          <View className={wide ? 'flex-row items-start gap-4' : undefined}>
            <View className={wide ? 'min-w-0 flex-1' : undefined}>
              <QHead>
                <Row className="shrink content-center">
                  <B>Question {page * SIZE + k + 1}</B>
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
        </QBox>
      )) : <><SkeletonCard options={0} /><SkeletonCard options={0} /></>}
      {shown && !n ? <Muted className="mt-3 block" testID="wr-empty">No questions here.</Muted> : null}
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
