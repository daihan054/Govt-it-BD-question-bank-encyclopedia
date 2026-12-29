import type { Href } from 'expo-router';
import { Grid } from '@/components/Grid';
import { Page } from '@/components/Page';
import { Tile } from '@/components/Tile';
import { V3_WEAK_MCQ, v3McqCare, v3McqJobs, v3McqRead } from '@/lib/v3paths';
import { H1, P } from '@/features/mcq/Blocks';
import { useMcqSectionTicks } from './sectionTicks';

/* /v3/mcq: the three ways into the MCQs */
export function McqHub() {
  const { care, read } = useMcqSectionTicks();
  return (
    <Page>
      <H1>MCQ</H1>
      <P>Take exams subtopic by subtopic, read the questions with their answers, or go through past job exams.</P>
      <Grid className="mt-3" testID="v3-mcq-hub">
        <Tile href={v3McqCare() as Href} title="Subject Care" note="Subject › subtopic › take an exam until it shows a green ✓" testID="hub-care"
          done={care.done} progress={care.progress} doneLabel="Every subject fully covered in exams" />
        <Tile href={v3McqRead() as Href} title="Reading mode" note="Read the MCQs with answers, mark each one memorized until it shows a green ✓" testID="hub-read"
          done={read.done} progress={read.progress} doneLabel="Every question memorized" progressLabel="In progress: some questions not memorized yet" />
        <Tile href={v3McqJobs as Href} title="Job Solutions" note="The MCQs of each past exam" testID="hub-jobs" />
        <Tile href={V3_WEAK_MCQ as Href} title="Weakness Analyzer" note="Your weakest subtopics from Subject Care exams" testID="hub-weak" />
      </Grid>
    </Page>
  );
}
