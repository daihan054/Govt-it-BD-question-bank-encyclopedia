import { useState } from 'react';
import { View } from 'react-native';
import { V4_W_CUSTOM, V4_WEAK_W, V4_WEXAM, v4WCare, v4WJobs, v4WRead } from '@/lib/v4paths';
import { wRunning } from '@/state/session';
import { useWSectionTicks } from '@/features/v3/written/sectionTicks';
import { Btn, Card, ListGroup, ListRow, Section, SourceChip, T } from '../../kit';
import { PageHeader } from '../../shell/PageHeader';
import { WCOPY } from './copy';
import { CX } from '../../custom/copy';

const C = WCOPY.hub;

/* /v4/written: the written tab root. A running written exam first, then the four sections; Subject Care gets its ✓ when
   every subject is got right, Reading mode when every subject is memorized, each with a % badge while partly done. */
export function WrittenHub() {
  const [running] = useState(() => !!wRunning());
  const ticks = useWSectionTicks();
  return (
    <>
      <PageHeader title={C.title} chip={<SourceChip kind="written" />} />
      {running ? (
        <Card tone="warn" className="mb-4 flex-row flex-wrap items-center justify-between gap-3" testID="v3w-running">
          <T v="body" b>{C.running}</T>
          <Btn variant="primary" href={V4_WEXAM} testID="v3w-running-go">{C.goBack}</Btn>
        </Card>
      ) : null}
      <T v="body" tone="sub" className="mb-4">{C.intro}</T>
      <Section title={C.sections}>
        <View testID="v3w-hub">
          <ListGroup>
            <ListRow href={v4WCare()} title={C.care} meta={C.careNote} status={ticks.care} icon="grid" testID="v3w-care-tile" />
            <ListRow href={v4WRead()} title={C.read} meta={C.readNote} status={ticks.read} icon="library" testID="v3w-read-tile" />
            <ListRow href={v4WJobs()} title={C.jobs} meta={C.jobsNote} icon="jobs" testID="v3w-jobs-tile" />
            <ListRow href={V4_W_CUSTOM} title={CX.nav} meta={CX.hubNote.written} icon="plus" testID="hub-custom" />
            <ListRow href={V4_WEAK_W} title={C.weak} meta={C.weakNote} icon="weak" testID="v3w-weak-tile" />
          </ListGroup>
        </View>
      </Section>
    </>
  );
}
