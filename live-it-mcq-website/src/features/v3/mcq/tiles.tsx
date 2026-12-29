import type { Href } from 'expo-router';
import { Band } from '@/components/Band';
import { Grid } from '@/components/Grid';
import { Page } from '@/components/Page';
import { SkeletonTiles } from '@/components/Skeleton';
import { Tile } from '@/components/Tile';
import { useIndex } from '@/data/queries';
import { examSubs, findMcqTopic, mcqCount, mcqSubCounts, mcqTopicCounts, type Count } from '@/data/select';
import { GENERAL, tn } from '@/lib/bn';
import { coverNote } from '@/lib/exam';
import { v3McqCare, v3McqRead } from '@/lib/v3paths';
import { useSource } from '@/features/mcq/data';
import { coverOf, progressOf, subTick, topicDone, useCovered, type Covered } from '@/features/mcq/ticks';
import { H1, P } from '@/features/mcq/Blocks';

/* v3 MCQ subject and subtopic tiles. care: Subject Care, with the classic ✓ and % badges; read: reading mode, no ticks */
export type McqKind = 'care' | 'read';

const hrefOf = (kind: McqKind) => (kind === 'care' ? v3McqCare : v3McqRead);
const plural = (n: number) => `${n} question${n === 1 ? '' : 's'}`;

export function McqSubjects({ kind }: { kind: McqKind }) {
  const index = useIndex().data;
  const src = useSource();
  const cov = useCovered();
  const care = kind === 'care';
  const head = (
    <>
      <H1>{care ? 'MCQ · Subject Care' : 'MCQ · Reading mode'}</H1>
      <P>{care ? 'Pick a subject, then a subtopic, and take exams on it until it shows a green ✓.' : 'Pick a subject, then a subtopic, and read its MCQs with answers and explanations.'}</P>
    </>
  );
  if (!index) return <Page>{head}<SkeletonTiles count={12} /></Page>;
  const list = mcqTopicCounts(index, src);
  const to = hrefOf(kind);
  const group = (title: string, rows: Count[]) => (
    <>
      <Band>{title}</Band>
      <Grid>
        {rows.map(({ key, n }) => (
          <Tile key={key} href={to(key) as Href} title={tn(key)} note={plural(n)} testID="subject-tile"
            done={care ? topicDone(findMcqTopic(index, key), src, cov) : undefined} progress={care ? progressOf(cov, key, '') : null} />
        ))}
      </Grid>
    </>
  );
  return (
    <Page>
      {head}
      {group('IT Subjects', list.filter(t => !GENERAL.includes(t.key)))}
      {group('General', list.filter(t => GENERAL.includes(t.key)))}
    </Page>
  );
}

const subNote = (care: boolean, cov: Covered, topic: string, sub: string, n: number) =>
  plural(n) + (care ? coverNote(coverOf(cov, topic, sub)) : '');

export function McqTopic({ kind, topic }: { kind: McqKind; topic: string }) {
  const index = useIndex().data;
  const src = useSource();
  const cov = useCovered();
  const care = kind === 'care';
  if (!index) return <Page><H1>{tn(topic)}</H1><SkeletonTiles count={8} /></Page>;
  const t = findMcqTopic(index, topic);
  const need = t ? examSubs(t, src) : [];
  const done = need.filter(s => subTick(cov, topic, s)).length;
  const to = hrefOf(kind);
  return (
    <Page>
      <H1>{tn(topic)}</H1>
      {care && need.length > 0 && (
        <P testID="topic-progress">{done}/{need.length} subtopics fully covered in exams{done === need.length ? ': whole chapter done ✓' : ''}</P>
      )}
      {!care && <P>Pick a subtopic to read its MCQs.</P>}
      <Grid className="mt-3">
        <Tile href={to(topic, '') as Href} title="All questions" note={subNote(care, cov, topic, '', t ? mcqCount(t, src) : 0)}
          done={care ? topicDone(t, src, cov) : undefined} progress={care ? progressOf(cov, topic, '') : null} testID="tile-all" />
        {(t ? mcqSubCounts(t, src) : []).map(({ key, n }) => (
          <Tile key={key} href={to(topic, key) as Href} title={key} note={subNote(care, cov, topic, key, n)} testID="sub-tile"
            done={care ? subTick(cov, topic, key) : undefined} progress={care ? progressOf(cov, topic, key) : null} />
        ))}
      </Grid>
    </Page>
  );
}
