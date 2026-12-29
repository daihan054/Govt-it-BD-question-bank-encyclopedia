import type { Href } from 'expo-router';
import { useState } from 'react';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { Grid } from '@/components/Grid';
import { Page } from '@/components/Page';
import { Tile } from '@/components/Tile';
import { Txt } from '@/components/Txt';
import { V3_WEAK_W, V3_WEXAM, v3WCare, v3WJobs, v3WRead } from '@/lib/v3paths';
import { wRunning } from '@/state/session';
import { H1, P } from '@/features/mcq/Blocks';

/* /v3/written: Subject Care, reading mode and job solutions */
export function V3WrittenHub() {
  const [running] = useState(() => !!wRunning());
  return (
    <Page>
      {running && (
        <Card className="flex-row flex-wrap items-center justify-between gap-2.5" testID="v3w-running">
          <Txt b>A written exam is in progress</Txt>
          <Button variant="primary" href={V3_WEXAM as Href}>Go back</Button>
        </Card>
      )}
      <H1>Written</H1>
      <P>Study the written questions subtopic by subtopic, take exams on them, or read them with their model answers.</P>
      <Grid testID="v3w-hub">
        <Tile href={v3WCare() as Href} title="Subject Care" note="Subject › subtopic › take a written exam" testID="v3w-care-tile" />
        <Tile href={v3WRead() as Href} title="Reading mode" note="Read the questions with their model answers" testID="v3w-read-tile" />
        <Tile href={v3WJobs as Href} title="Job Solutions" note="Written questions of each past exam" testID="v3w-jobs-tile" />
        <Tile href={V3_WEAK_W as Href} title="Weakness Analyzer" note="Your weakest subtopics from Subject Care exams" testID="v3w-weak-tile" />
      </Grid>
    </Page>
  );
}
