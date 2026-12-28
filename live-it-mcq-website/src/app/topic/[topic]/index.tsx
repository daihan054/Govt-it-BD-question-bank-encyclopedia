import { useLocalSearchParams } from 'expo-router';
import { Grid } from '@/components/Grid';
import { Page } from '@/components/Page';
import { SkeletonTiles } from '@/components/Skeleton';
import { Tile } from '@/components/Tile';

import { useIndex } from '@/data/queries';
import { examSubs, findMcqTopic, mcqCount, mcqSubCounts } from '@/data/select';
import { tn } from '@/lib/bn';
import { coverNote } from '@/lib/exam';
import { useSource } from '@/features/mcq/data';
import { ALL_SEGMENT, subHref } from '@/features/mcq/routes';
import { coverOf, progressOf, subTick, topicDone, useCovered } from '@/features/mcq/ticks';
import { H1, P } from '@/features/mcq/Blocks';

export default function TopicScreen() {
  const { topic } = useLocalSearchParams<{ topic: string }>();
  const index = useIndex().data;
  const src = useSource();
  const cov = useCovered();
  if (!index) return <Page><H1>{tn(topic)}</H1><SkeletonTiles count={8} /></Page>;
  const t = findMcqTopic(index, topic);
  const need = t ? examSubs(t, src) : [];
  const done = need.filter(s => subTick(cov, topic, s)).length;
  return (
    <Page>
      <H1>{tn(topic)}</H1>
      {need.length > 0 && (
        <P testID="topic-progress">{done}/{need.length} subtopics fully covered in exams{done === need.length ? ': whole chapter done ✓' : ''}</P>
      )}
      <Grid className="mt-3">
        <Tile href={`/topic/${topic}/${ALL_SEGMENT}`} title="All questions" note={`${t ? mcqCount(t, src) : 0} questions${coverNote(coverOf(cov, topic, ''))}`} done={topicDone(t, src, cov)} progress={progressOf(cov, topic, '')} testID="tile-all" />
        {(t ? mcqSubCounts(t, src) : []).map(({ key, n }) => (
          <Tile key={key} href={subHref(topic, key)} title={key} note={`${n} question${n === 1 ? '' : 's'}${coverNote(coverOf(cov, topic, key))}`} done={subTick(cov, topic, key)} progress={progressOf(cov, topic, key)} />
        ))}
      </Grid>
    </Page>
  );
}
