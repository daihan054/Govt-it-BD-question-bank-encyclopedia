import { Band } from '@/components/Band';
import { Grid } from '@/components/Grid';
import { Page } from '@/components/Page';
import { SkeletonTiles } from '@/components/Skeleton';
import { Tile } from '@/components/Tile';
import { useIndex } from '@/data/queries';
import { findMcqTopic, mcqTopicCounts, type Count } from '@/data/select';
import { GENERAL, tn } from '@/lib/bn';
import { useSource } from '@/features/mcq/data';
import { progressOf, topicDone, useCovered } from '@/features/mcq/ticks';

export default function Subjects() {
  const index = useIndex().data;
  const src = useSource();
  const cov = useCovered();
  if (!index) return <Page><SkeletonTiles count={12} /></Page>;
  const list = mcqTopicCounts(index, src);
  const group = (title: string, rows: Count[]) => (
    <>
      <Band>{title}</Band>
      <Grid>
        {rows.map(({ key, n }) => (
          <Tile key={key} href={`/topic/${key}`} title={tn(key)} note={`${n} question${n === 1 ? '' : 's'}`}
            done={topicDone(findMcqTopic(index, key), src, cov)} progress={progressOf(cov, key, '')} />
        ))}
      </Grid>
    </>
  );
  return (
    <Page>
      {group('IT Subjects', list.filter(t => !GENERAL.includes(t.key)))}
      {group('General', list.filter(t => GENERAL.includes(t.key)))}
    </Page>
  );
}
