import { useMemo, type ReactElement } from 'react';
import { View } from 'react-native';
import { Grid } from '@/components/Grid';
import { useAnswers } from '@/data/queries';
import { tn } from '@/lib/bn';
import { v4WCare, v4WRead } from '@/lib/v4paths';
import { wSubName } from '@/lib/wcover';
import { sumTally, tallyDone } from '@/lib/tree';
import { shownWritten, useWrittenSubLoad, useWSource } from '@/features/v3/written/data';
import { useWSubjectRows, type WSubjectRow } from '@/features/v3/written/useWSubjectRows';
import { useWTopicRows } from '@/features/v3/written/useWTopicRows';
import { Btn, Card, EmptyState, ErrorState, ListGroup, ListRow, Meter, Section, SkeletonRows, SourceChip, T, useDesktop } from '../../kit';
import { PageHeader } from '../../shell/PageHeader';
import type { ScreenProps } from '../../shell/types';
import { C } from './copy';
import { ReadList4 } from './ReadList';

const qCount = (n: number) => `${n} question${n === 1 ? '' : 's'}`;

/* rows on a phone, a card grid on desktop (min: the narrowest column) */
function Rows({ children, testID, min = 300 }: { children: ReactElement[]; testID?: string; min?: number }) {
  const desk = useDesktop();
  if (!desk) return <ListGroup testID={testID}>{children}</ListGroup>;
  return <Grid min={min} testID={testID}>{children.map((c, i) => <ListGroup key={i}>{c}</ListGroup>)}</Grid>;
}

/* /v4/written/read: the subjects (IT subjects, General) with their memorized ✓ / %, and "X / Y subjects memorized" */
export function ReadSubjects(_: ScreenProps) {
  const { rows, tree, error, retry } = useWSubjectRows('read');
  const row = ({ key, n, tally, tick }: WSubjectRow) => (
    <ListRow key={key} href={v4WRead(key)} title={tn(key)} testID={`wr-topic-${key}`} status={tick}
      meta={qCount(n) + (tally.done ? C.memorized(tally.done) : '')} />
  );
  const block = (title: string, list: WSubjectRow[], id: string) => (list.length ? (
    <Section title={title} testID={id}><Rows>{list.map(row)}</Rows></Section>
  ) : null);
  return (
    <>
      <PageHeader title={C.subjectsTitle} chip={<SourceChip kind="written" />} />
      <T v="body" tone="sub" className="mb-4">{C.subjectsIntro}</T>
      {tree && tree.of ? (
        <Card tone={tree.done ? 'ok' : 'card'} className="mb-6 gap-2">
          <Meter value={tree.complete / tree.of} label={C.subjectsMeter} tone="ok" testID="read-meter" />
          <T v="label" b={tree.done} tone={tree.done ? 'ok' : 'sub'} testID="read-progress">{C.subjectsDone(tree.complete, tree.of, tree.done)}</T>
        </Card>
      ) : null}
      {error ? <ErrorState onRetry={retry} /> : rows ? (
        <>
          {block(C.it, rows.it, 'wr-it')}
          {block(C.general, rows.general, 'wr-general')}
          {!rows.it.length && !rows.general.length ? <EmptyState title={C.empty} testID="wr-empty" /> : null}
        </>
      ) : <SkeletonRows rows={8} />}
    </>
  );
}

/* /v4/written/read/<topic>: the subtopics, biggest first, each with its memorized ✓ / %, and the subject's memorized meter */
export function ReadSubject({ params }: ScreenProps) {
  const topic = params.topic ?? '';
  const { list, rows, error, retry } = useWTopicRows(topic, 'read');
  const sum = rows ? sumTally(rows.map(r => r.memo ?? { done: 0, total: 0 })) : null;
  const all = !!sum && tallyDone(sum);
  return (
    <>
      <PageHeader title={tn(topic)} chip={<SourceChip kind="written" />}
        actions={<Btn href={v4WCare(topic)} testID="v3w-other">{C.care}</Btn>} />
      {list ? <T v="body" tone="sub" className="mb-4">{`${qCount(list.length)}. ${C.subjectIntro}`}</T> : null}
      {sum && sum.total ? (
        <Card tone={all ? 'ok' : 'card'} className="mb-6 gap-2">
          <Meter value={sum.done / sum.total} label={C.memorizedMeter} tone="ok" testID="topic-meter" />
          <T v="label" b={all} tone={all ? 'ok' : 'sub'} testID="topic-progress">{C.memorizedOf(sum.done, sum.total) + (all ? C.allMemo : '')}</T>
        </Card>
      ) : null}
      {error ? <ErrorState onRetry={retry} /> : rows ? (
        rows.length ? (
          <Section title={C.subtopics}>
            {/* 350: two columns at every desktop width, so the long subtopic names are not cut */}
            <Rows testID="wr-subs" min={350}>
              {rows.map(({ sub, cover, memo, tick }, i) => (
                <ListRow key={sub} href={v4WRead(topic, sub)} title={wSubName(sub)} testID={`wr-sub-${i}`} status={tick}
                  meta={qCount(cover.total) + (memo && memo.done ? C.memorized(memo.done) : '')} />
              ))}
            </Rows>
          </Section>
        ) : <EmptyState title={C.empty} testID="wr-empty" />
      ) : <SkeletonRows rows={6} />}
    </>
  );
}

/* /v4/written/read/<topic>/<sub>: a subtopic in reading mode, the questions the Written source shows */
export function ReadSub({ params }: ScreenProps) {
  const topic = params.topic ?? '';
  const sub = params.sub ?? '';
  const src = useWSource();
  const { list: all, error, retry } = useWrittenSubLoad(topic, sub);
  const list = useMemo(() => shownWritten(all, src), [all, src]);
  const answers = useAnswers(list && list.length ? topic : undefined);
  const ready = !!list && (!list.length || answers.isSuccess);
  return (
    <ReadList4 key={topic + '\u0000' + sub} title={`${tn(topic)} — ${wSubName(sub)}`} list={list} answers={ready ? answers.data ?? {} : undefined}
      error={error ? retry : undefined} answersError={!ready && answers.isError ? () => { answers.refetch(); } : undefined}
      top={list && list.length ? (
        <View className="mb-4"><Btn href={v4WCare(topic, sub)} icon="clock" testID="v3w-care">{C.careExam}</Btn></View>
      ) : undefined} />
  );
}
