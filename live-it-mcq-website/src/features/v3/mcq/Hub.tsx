import type { Href } from 'expo-router';
import { Grid } from '@/components/Grid';
import { Page } from '@/components/Page';
import { Tile } from '@/components/Tile';
import { v3McqCare, v3McqJobs, v3McqRead } from '@/lib/v3paths';
import { H1, P } from '@/features/mcq/Blocks';

/* /v3/mcq: the three ways into the MCQs */
export function McqHub() {
  return (
    <Page>
      <H1>MCQ</H1>
      <P>Take exams subtopic by subtopic, read the questions with their answers, or go through past job exams.</P>
      <Grid className="mt-3" testID="v3-mcq-hub">
        <Tile href={v3McqCare() as Href} title="Subject Care" note="Subject › subtopic › take an exam until it shows a green ✓" testID="hub-care" />
        <Tile href={v3McqRead() as Href} title="Reading mode" note="Read the MCQs with answers and explanations" testID="hub-read" />
        <Tile href={v3McqJobs as Href} title="Job Solutions" note="The MCQs of each past exam" testID="hub-jobs" />
      </Grid>
    </Page>
  );
}
