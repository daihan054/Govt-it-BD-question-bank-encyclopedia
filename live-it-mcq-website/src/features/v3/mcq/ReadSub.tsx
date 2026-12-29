import { useMemo, useRef, useState } from 'react';
import type { ScrollViewInstance } from 'react-native';
import { Button } from '@/components/Button';
import { Details } from '@/components/Details';
import { Markdown } from '@/components/Markdown';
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

function ReadAnswer({ q, src }: { q: Question; src: QuestionSource }) {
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
    </>
  );
}

/* /v3/mcq/read/<topic>/<sub>: the subtopic's MCQs with the answer shown and the explanation folded; no exam, no answering */
export function ReadSub({ topic, sub }: { topic: string; sub: string }) {
  const src = useSource();
  const query = useTopicMcq(topic);
  const sizes: ImageSizes | undefined = useImageSizes().data;
  const list = useMemo(() => {
    const data = query.data ?? (query.isError ? [] : undefined);
    return data?.filter(q => isShown(q.source, src) && (!sub || q.sub === sub));
  }, [query.data, query.isError, src, sub]);
  const scrollRef = useRef<ScrollViewInstance>(null);
  const [page, setPage] = useState(0);
  const [seen, setSeen] = useState(list);
  if (seen !== list) { setSeen(list); setPage(0); }
  const title = scopeTitle(topic, sub);

  if (!list) return <Page><H1>{title}</H1><SkeletonCard /><SkeletonCard /></Page>;
  const pages = Math.max(1, Math.ceil(list.length / SIZE));
  const part = list.slice(page * SIZE, (page + 1) * SIZE);
  const goPage = (p: number) => {
    setPage(p);
    scrollRef.current?.scrollTo({ y: 0, animated: false });
  };
  return (
    <Page scrollRef={scrollRef}>
      <H1>{title}</H1>
      <P testID="read-count">{list.length} question{list.length === 1 ? '' : 's'} · reading mode: answers shown, explanations folded</P>
      {part.length ? part.map((q, k) => (
        <McqCard key={q.id} q={q} n={page * SIZE + k + 1} sizes={sizes} testID={`q${k}`} reveal locked
          after={<ReadAnswer q={q} src={src} />} />
      )) : <P>No questions here.</P>}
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
