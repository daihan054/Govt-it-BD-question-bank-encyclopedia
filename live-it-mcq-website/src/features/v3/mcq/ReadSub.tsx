import { useMemo, useRef, useState } from 'react';
import { View, type ScrollViewInstance } from 'react-native';
import { Button } from '@/components/Button';
import { Details } from '@/components/Details';
import { Markdown } from '@/components/Markdown';
import { MemoButton } from '@/components/MemoButton';
import { Page } from '@/components/Page';
import { Pill } from '@/components/Pill';
import { AnswerBlock, LETTERS } from '@/components/QuestionCard';
import { Row } from '@/components/Row';
import { SkeletonCard, SkeletonText } from '@/components/Skeleton';
import { Muted, Txt } from '@/components/Txt';
import { useExplanations, useImageSizes, useTopicMcq } from '@/data/queries';
import { isShown, type QuestionSource } from '@/data/select';
import type { ImageSizes, Question } from '@/data/types';
import { scopeTitle } from '@/lib/exam';
import { progressStore, useMemorized } from '@/state/store';
import { useSource } from '@/features/mcq/data';
import { sizesFor } from '@/features/mcq/imageSizes';
import { McqCard } from '@/features/mcq/McqCard';
import { H1, P } from '@/features/mcq/Blocks';

const SIZE = 20;

/* a practice question's tag as the bank has it; one tag can name two sets ("A], [B") */
export const practiceTags = (tag: string): string[] => tag.split('], [').map(t => t.trim()).filter(Boolean);

function ExplText({ topic, id }: { topic: string; id: string }) {
  const all = useExplanations(topic);
  const sizes = useImageSizes().data;
  if (all.isPending) return <SkeletonText lines={3} />;
  const text = all.data?.[id];
  return text ? <Markdown text={text} imageSizes={sizesFor(sizes, text)} /> : <Muted>No explanation.</Muted>;
}

function ReadAnswer({ q, src, memo, testID }: { q: Question; src: QuestionSource; memo: boolean; testID: string }) {
  const has = q.answer !== null && q.answer !== undefined;
  const practice = src === 'both' && q.source === 'practice' && !!q.tag;
  const pills = [
    ...(practice ? practiceTags(q.tag).map((t, i) => <Pill key={'p' + i} tone="warn" testID="practice-tag">{t}</Pill>) : []),
    ...(q.exams || []).map((e, i) => <Pill key={'e' + i} testID="exam-tag">{e}</Pill>),
  ];
  return (
    <>
      <AnswerBlock letter={has ? LETTERS[q.answer as number] : undefined} text={has ? q.options[q.answer as number] : undefined} answerText={q.answerText}>
        {pills.length ? <>{pills}</> : undefined}
      </AnswerBlock>
      {q.hasExpl ? (
        <Details summary="Explanation" boxed testID="expl-details">
          <ExplText topic={q.topic} id={q.id} />
        </Details>
      ) : null}
      <View className="mt-3">
        <MemoButton on={memo} onPress={() => { void progressStore.getState().toggleMemo(q.id, !memo); }} testID={testID} />
      </View>
    </>
  );
}

/* a memorized card: a green border with a thicker left edge over the card's own, so a scroll shows what is done */
const MemoEdge = ({ testID }: { testID: string }) => (
  <View pointerEvents="none" testID={testID} className="absolute -inset-px rounded-xl border border-l-4 border-ok" />
);

function MemoFilter({ left, onAll, onLeft }: { left: boolean; onAll: () => void; onLeft: () => void }) {
  return (
    <Row gap="gap-1.5" className="mb-3" testID="memo-filter">
      <Button size="sm" variant={left ? 'default' : 'primary'} aria-pressed={!left} onPress={onAll} testID="memo-all">All</Button>
      <Button size="sm" variant={left ? 'primary' : 'default'} aria-pressed={left} onPress={onLeft} testID="memo-left">Not memorized yet</Button>
    </Row>
  );
}

/* /v3/mcq/read/<topic>/<sub>: the subtopic's MCQs with the answer shown and the explanation folded; no exam, no answering.
   Each card ends with the "memorized" switch. The "Not memorized yet" filter keeps the questions left when it is pressed:
   marking one then turns it green in place, so the page never jumps; pressing a filter again refreshes the list. */
export function ReadSub({ topic, sub }: { topic: string; sub: string }) {
  const src = useSource();
  const query = useTopicMcq(topic);
  const sizes: ImageSizes | undefined = useImageSizes().data;
  const memo = useMemorized();
  const list = useMemo(() => {
    const data = query.data ?? (query.isError ? [] : undefined);
    return data?.filter(q => isShown(q.source, src) && (!sub || q.sub === sub));
  }, [query.data, query.isError, src, sub]);
  const number = useMemo(() => new Map((list || []).map((q, i) => [q.id, i + 1])), [list]);
  const scrollRef = useRef<ScrollViewInstance>(null);
  const [page, setPage] = useState(0);
  const [only, setOnly] = useState<Set<string> | null>(null);
  const [seen, setSeen] = useState(list);
  if (seen !== list) { setSeen(list); setPage(0); setOnly(null); }
  const shown = useMemo(() => (list && only ? list.filter(q => only.has(q.id)) : list), [list, only]);
  const title = scopeTitle(topic, sub);

  if (!list || !shown) return <Page><H1>{title}</H1><SkeletonCard /><SkeletonCard /></Page>;
  const pages = Math.max(1, Math.ceil(shown.length / SIZE));
  const part = shown.slice(page * SIZE, (page + 1) * SIZE);
  const goPage = (p: number) => {
    setPage(p);
    scrollRef.current?.scrollTo({ y: 0, animated: false });
  };
  const filter = (next: Set<string> | null) => {
    setOnly(next);
    goPage(0);
  };
  const got = list.reduce((a, q) => a + (memo.has(q.id) ? 1 : 0), 0);
  const all = list.length > 0 && got === list.length;
  return (
    <Page scrollRef={scrollRef}>
      <H1>{title}</H1>
      <P testID="read-count">{list.length} question{list.length === 1 ? '' : 's'} · reading mode: answers shown, explanations folded</P>
      {list.length > 0 && (
        <>
          <P testID="memo-count">{got} / {list.length} memorized{all ? ' · all memorized ✓' : ''}</P>
          <MemoFilter left={!!only} onAll={() => filter(null)}
            onLeft={() => filter(new Set(list.filter(q => !memo.has(q.id)).map(q => q.id)))} />
        </>
      )}
      {part.length ? part.map((q, k) => {
        const on = memo.has(q.id);
        return (
          <McqCard key={q.id} q={q} n={number.get(q.id) ?? page * SIZE + k + 1} sizes={sizes} testID={`q${k}`} reveal locked
            after={<ReadAnswer q={q} src={src} memo={on} testID={`memo-${k}`} />}>
            {on ? <MemoEdge testID={`memo-edge-${k}`} /> : null}
          </McqCard>
        );
      }) : <P testID="memo-none">{only ? 'Nothing left here: every question is memorized ✓' : 'No questions here.'}</P>}
      {pages > 1 && (
        <Row between>
          <Button testID="prev" disabled={!page} onPress={() => goPage(page - 1)} className={!page ? 'opacity-60' : undefined}>← Previous</Button>
          <Txt testID="pageno">{page + 1} / {pages}</Txt>
          <Button testID="next" disabled={page + 1 >= pages} onPress={() => goPage(page + 1)} className={page + 1 >= pages ? 'opacity-60' : undefined}>Next →</Button>
        </Row>
      )}
    </Page>
  );
}
