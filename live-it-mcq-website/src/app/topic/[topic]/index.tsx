import { useLocalSearchParams } from 'expo-router';
import { Grid } from '@/components/Grid';
import { Page } from '@/components/Page';
import { SkeletonTiles } from '@/components/Skeleton';
import { Tile } from '@/components/Tile';

import { useIndex } from '@/data/queries';
import { examSubs, findMcqTopic, mcqCount, mcqSubCounts } from '@/data/select';
import { tn } from '@/lib/bn';
import { subKey } from '@/lib/exam';
import { useSource } from '@/features/mcq/data';
import { ALL_SEGMENT, subHref } from '@/features/mcq/routes';
import { topicDone, useExamined } from '@/features/mcq/ticks';
import { H1, P } from '@/features/mcq/Blocks';

export default function TopicScreen() {
  const { topic } = useLocalSearchParams<{ topic: string }>();
  const index = useIndex().data;
  const src = useSource();
  const seen = useExamined();
  if (!index) return <Page><H1>{tn(topic)}</H1><SkeletonTiles count={8} /></Page>;
  const t = findMcqTopic(index, topic);
  const need = t ? examSubs(t, src) : [];
  const done = need.filter(s => seen.has(subKey(topic, s))).length;
  return (
    <Page>
      <H1>{tn(topic)}</H1>
      {need.length > 0 && (
        <P testID="topic-progress">{done}/{need.length} subtopic-এ পরীক্ষা দেওয়া হয়েছে{done === need.length ? ' — পুরো chapter শেষ ✓' : ''}</P>
      )}
      <Grid className="mt-3">
        <Tile href={`/topic/${topic}/${ALL_SEGMENT}`} title="সব প্রশ্ন" note={`${t ? mcqCount(t, src) : 0} টি`} done={topicDone(t, src, seen)} testID="tile-all" />
        {(t ? mcqSubCounts(t, src) : []).map(({ key, n }) => (
          <Tile key={key} href={subHref(topic, key)} title={key} note={`${n} টি`} done={seen.has(subKey(topic, key))} />
        ))}
      </Grid>
    </Page>
  );
}
