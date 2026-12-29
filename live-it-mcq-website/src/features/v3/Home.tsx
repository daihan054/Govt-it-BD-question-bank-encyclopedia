import { useState } from 'react';
import type { Href } from 'expo-router';
import { Band } from '@/components/Band';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { Grid } from '@/components/Grid';
import { Page } from '@/components/Page';
import { Row } from '@/components/Row';
import { Tile } from '@/components/Tile';
import { Heading, Muted, Txt } from '@/components/Txt';
import { V3_WEAK_MCQ, V3_WEAK_W, V3_WEXAM, v3McqCare, v3McqJobs, v3McqRead, v3WCare, v3WJobs, v3WRead } from '@/lib/v3paths';
import { running, wRunning } from '@/state/session';
import { useProgress } from '@/state/store';
import { useCourseTab } from '@/features/course/gate';
import { studyTiles } from '@/features/content/study';
import { useIndex } from '@/data/queries';

function RunningCard({ text, href, testID }: { text: string; href: string; testID: string }) {
  return (
    <Card className="flex-row flex-wrap items-center justify-between gap-2.5" testID={testID}>
      <Txt b>{text}</Txt>
      <Button variant="primary" href={href as Href}>Go back</Button>
    </Card>
  );
}

/* /v3: the running-exam cards as on the classic home, then the few things v3 keeps */
export function V3Home() {
  const [exam] = useState(() => !!running());
  const [wexam] = useState(() => !!wRunning());
  const results = useProgress(s => s.results.length + s.writtenResults.length);
  const course = useCourseTab();
  const study = studyTiles(useIndex().data);
  return (
    <Page>
      {wexam && <RunningCard text="A written exam is in progress" href={V3_WEXAM} testID="v3-wrunning" />}
      {exam && <RunningCard text="An exam is in progress" href="/exam" testID="v3-running" />}
      <Card>
        <Heading>Live IT Written & MCQ Test</Heading>
        <Muted>Study a subject subtopic by subtopic, take an exam on it, and retake the wrong and untouched ones until it shows a green ✓.</Muted>
      </Card>
      <Band>MCQ</Band>
      <Grid testID="v3-mcq">
        <Tile href={v3McqCare() as Href} title="Subject Care" note="Subject › subtopic › take an exam" testID="v3-mcq-care" />
        <Tile href={v3McqRead() as Href} title="Reading mode" note="Read the MCQs with answers and explanations" testID="v3-mcq-read" />
        <Tile href={v3McqJobs as Href} title="Job Solutions" note="MCQs of each past exam" testID="v3-mcq-jobs" />
        <Tile href={V3_WEAK_MCQ as Href} title="Weakness Analyzer" note="Your weakest MCQ subtopics" testID="v3-mcq-weak" />
      </Grid>
      <Band>Written</Band>
      <Grid testID="v3-written">
        <Tile href={v3WCare() as Href} title="Subject Care" note="Subject › subtopic › take a written exam" testID="v3-w-care" />
        <Tile href={v3WRead() as Href} title="Reading mode" note="Read the written answers" testID="v3-w-read" />
        <Tile href={v3WJobs as Href} title="Job Solutions" note="Written questions of each past exam" testID="v3-w-jobs" />
        <Tile href={V3_WEAK_W as Href} title="Weakness Analyzer" note="Your weakest written subtopics" testID="v3-w-weak" />
      </Grid>
      {study.length > 0 && (
        <>
          <Band>Study material</Band>
          <Grid testID="v3-study">
            {study.map(t => <Tile key={t.key} href={t.href as Href} title={t.title} note={t.note} testID={`v3-${t.key}`} />)}
          </Grid>
        </>
      )}
      <Band>More</Band>
      <Grid>
        <Tile href="/results" title="Exam History" note={`${results} exam${results === 1 ? '' : 's'}`} testID="v3-history" />
        <Tile href="/search" title="Search" note="Search every question" testID="v3-search" />
        {course.show && <Tile href="/course" title="Video course" note="Classes, requests and access" testID="v3-course" />}
      </Grid>
      <Row className="mt-1"><Muted>Settings (⚙): MCQ settings and Written settings.</Muted></Row>
    </Page>
  );
}
