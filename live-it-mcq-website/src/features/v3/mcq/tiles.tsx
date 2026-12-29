import type { Href } from 'expo-router';
import { useMemo } from 'react';
import { Band } from '@/components/Band';
import { Grid } from '@/components/Grid';
import { Page } from '@/components/Page';
import { SkeletonTiles } from '@/components/Skeleton';
import { Tile } from '@/components/Tile';
import { useIndex, useTopicMcq } from '@/data/queries';
import { examSubs, findMcqTopic, mcqCount, mcqSubCounts, mcqTopicCounts, type Count } from '@/data/select';
import { GENERAL, tn } from '@/lib/bn';
import { coverNote } from '@/lib/exam';
import { v3McqCare, v3McqRead } from '@/lib/v3paths';
import { useMemorized } from '@/state/store';
import { useSource } from '@/features/mcq/data';
import { coverOf, progressOf, subTick, topicDone, useCovered, type Covered } from '@/features/mcq/ticks';
import { H1, P } from '@/features/mcq/Blocks';
import { leafTick, subTallies, type Tick } from './readTicks';
import { useCareSection, useReadTallies } from './sectionTicks';

/* v3 MCQ subject and subtopic tiles. care: Subject Care, a ✓ when every question is last answered correctly in exams;
   read: reading mode, a ✓ when every shown question is memorized. Both show a % badge while started. */
export type McqKind = 'care' | 'read';

const hrefOf = (kind: McqKind) => (kind === 'care' ? v3McqCare : v3McqRead);
const plural = (n: number) => `${n} question${n === 1 ? '' : 's'}`;
const READ_DONE = 'Every question memorized';
const READ_PART = 'In progress: some questions not memorized yet';
const NONE: Tick = { done: false, progress: null };

export function McqSubjects({ kind }: { kind: McqKind }) {
  const index = useIndex().data;
  const src = useSource();
  const cov = useCovered();
  const section = useCareSection();
  const read = useReadTallies();
  const care = kind === 'care';
  const head = (
    <>
      <H1>{care ? 'MCQ · Subject Care' : 'MCQ · Reading mode'}</H1>
      <P>{care ? 'Pick a subject, then a subtopic, and take exams on it until it shows a green ✓.'
        : 'Pick a subject, then a subtopic, read its MCQs with answers and explanations, and mark each one memorized.'}</P>
    </>
  );
  if (!index) return <Page>{head}<SkeletonTiles count={12} /></Page>;
  const list = mcqTopicCounts(index, src);
  const to = hrefOf(kind);
  const tick = (key: string): Tick => (care
    ? { done: topicDone(findMcqTopic(index, key), src, cov), progress: progressOf(cov, key, '') }
    : read ? leafTick(read.get(key)) : NONE);
  const group = (title: string, rows: Count[]) => (
    <>
      <Band>{title}</Band>
      <Grid>
        {rows.map(({ key, n }) => {
          const t = tick(key);
          return (
            <Tile key={key} href={to(key) as Href} title={tn(key)} note={plural(n)} testID="subject-tile" done={t.done} progress={t.progress}
              {...(care ? {} : { doneLabel: READ_DONE, progressLabel: READ_PART })} />
          );
        })}
      </Grid>
    </>
  );
  return (
    <Page>
      {head}
      {care && section && section.subjects > 0 && (
        <P testID="care-progress">{section.complete} / {section.subjects} subjects complete{section.done ? ': all of Subject Care done ✓' : ''}</P>
      )}
      {group('IT Subjects', list.filter(t => !GENERAL.includes(t.key)))}
      {group('General', list.filter(t => GENERAL.includes(t.key)))}
    </Page>
  );
}

const subNote = (care: boolean, cov: Covered, topic: string, sub: string, n: number) =>
  plural(n) + (care ? coverNote(coverOf(cov, topic, sub)) : '');

/* reading mode: subtopic -> memorized / shown, and the subject under ''; null until the topic's questions load */
function useTopicRead(topic: string, on: boolean) {
  const src = useSource();
  const memo = useMemorized();
  const data = useTopicMcq(on ? topic : undefined).data;
  return useMemo(() => (data ? subTallies(data, src, memo) : null), [data, src, memo]);
}

export function McqTopic({ kind, topic }: { kind: McqKind; topic: string }) {
  const index = useIndex().data;
  const src = useSource();
  const cov = useCovered();
  const care = kind === 'care';
  const read = useTopicRead(topic, !care);
  if (!index) return <Page><H1>{tn(topic)}</H1><SkeletonTiles count={8} /></Page>;
  const t = findMcqTopic(index, topic);
  const need = t ? examSubs(t, src) : [];
  const done = need.filter(s => subTick(cov, topic, s)).length;
  const to = hrefOf(kind);
  const subs = t ? mcqSubCounts(t, src) : [];
  const tick = (sub: string): Tick => (care
    ? { done: sub ? subTick(cov, topic, sub) : topicDone(t, src, cov), progress: progressOf(cov, topic, sub) }
    : read ? leafTick(read.get(sub)) : NONE);
  const labels = care ? {} : { doneLabel: READ_DONE, progressLabel: READ_PART };
  const memoSubs = read ? subs.filter(s => leafTick(read.get(s.key)).done).length : 0;
  const all = read?.get('');
  return (
    <Page>
      <H1>{tn(topic)}</H1>
      {care && need.length > 0 && (
        <P testID="topic-progress">{done}/{need.length} subtopics fully covered in exams{done === need.length ? ': whole chapter done ✓' : ''}</P>
      )}
      {!care && (
        <P testID="topic-progress">
          {read && all && all.total > 0
            ? `${memoSubs}/${subs.length} subtopics memorized · ${all.done}/${all.total} questions${all.done >= all.total ? ': whole subject memorized ✓' : ''}`
            : 'Pick a subtopic to read its MCQs.'}
        </P>
      )}
      <Grid className="mt-3">
        <Tile href={to(topic, '') as Href} title="All questions" note={subNote(care, cov, topic, '', t ? mcqCount(t, src) : 0)}
          {...tick('')} {...labels} testID="tile-all" />
        {subs.map(({ key, n }) => (
          <Tile key={key} href={to(topic, key) as Href} title={key} note={subNote(care, cov, topic, key, n)} testID="sub-tile"
            {...tick(key)} {...labels} />
        ))}
      </Grid>
    </Page>
  );
}
