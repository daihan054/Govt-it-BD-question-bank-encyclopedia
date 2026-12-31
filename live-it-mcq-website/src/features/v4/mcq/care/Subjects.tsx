import { View } from 'react-native';
import { Grid } from '@/components/Grid';
import { useIndex } from '@/data/queries';
import { findMcqTopic, mcqTopicCounts, type Count } from '@/data/select';
import { GENERAL, tn } from '@/lib/bn';
import { V4_MCQ_CUSTOM, V4_WEAK_MCQ, v4McqCare, v4McqJobs, v4McqRead } from '@/lib/v4paths';
import { useSource } from '@/features/mcq/data';
import { progressOf, topicDone, useCovered } from '@/features/mcq/ticks';
import { useCareSection, useMcqSectionTicks } from '@/features/v3/mcq/sectionTicks';
import { ErrorState, ListGroup, ListRow, Meter, Section, SkeletonRows, SourceChip, T, useDesktop } from '../../kit';
import { PageHeader } from '../../shell/PageHeader';
import type { ScreenProps } from '../../shell/types';
import { CARE } from './copy';
import { CX } from '../../custom/copy';
import { FlashEntry } from './FlashEntry';

/* /v4/mcq: the MCQ tab root, laid out like the Written hub. Flashcards first, then the sections as one list; Subject Care gets its ✓ when
   every subject is fully covered in exams, Reading mode when every question is memorized, each with a % badge while
   partly done. */
export function McqHub4(_: ScreenProps) {
  const ticks = useMcqSectionTicks();
  const C = CARE.hubList;
  const desk = useDesktop();
  const rows = [
    <FlashEntry key="flash" />,
    <ListRow key="care" href={v4McqCare()} title={C.care} meta={C.careNote} status={ticks.care} icon="grid" testID="hub-care" />,
    <ListRow key="read" href={v4McqRead()} title={C.read} meta={C.readNote} status={ticks.read} icon="library" testID="hub-read" />,
    <ListRow key="jobs" href={v4McqJobs()} title={C.jobs} meta={C.jobsNote} icon="jobs" testID="hub-jobs" />,
    <ListRow key="custom" href={V4_MCQ_CUSTOM} title={CX.nav} meta={CX.hubNote.mcq} icon="plus" testID="hub-custom" />,
    <ListRow key="weak" href={V4_WEAK_MCQ} title={C.weak} meta={C.weakNote} icon="weak" testID="hub-weak" />,
  ];
  return (
    <>
      <PageHeader title={CARE.hub} chip={<SourceChip kind="mcq" />} />
      <T v="body" tone="sub" className="mb-4">{C.intro}</T>
      <Section title={C.sections}>
        <View testID="v4-mcq-hub">
          {desk ? <Grid min={400}>{rows.map(r => <ListGroup key={r.key}>{r}</ListGroup>)}</Grid> : <ListGroup>{rows}</ListGroup>}
        </View>
      </Section>
    </>
  );
}

/* /v4/mcq/care: the subjects grouped IT / General, each with its question count and its Subject Care status (topicDone ✓
   or progressOf %), under the section's "x / y subjects complete" meter. Desktop: two or three
   columns, as the window allows */
function CareSubjects() {
  const query = useIndex();
  const index = query.data;
  const src = useSource();
  const cov = useCovered();
  const section = useCareSection();
  const desk = useDesktop();
  const top = (
    <>
      <PageHeader title={CARE.subjects} chip={<SourceChip kind="mcq" />} />
      <T tone="sub" className="mb-3">{CARE.subjectsNote}</T>
      {section && section.subjects > 0 ? (
        <Meter className="mb-5" testID="care-progress" tone={section.done ? 'ok' : 'blue'} value={section.complete / section.subjects}
          label={CARE.complete(section.complete, section.subjects) + (section.done ? CARE.allDone : '')} />
      ) : null}
    </>
  );
  if (query.isError) return <>{top}<ErrorState onRetry={() => { void query.refetch(); }} /></>;
  if (!index) return <>{top}<SkeletonRows rows={10} /></>;
  const list = mcqTopicCounts(index, src);
  const row = ({ key, n }: Count) => (
    <ListRow key={key} href={v4McqCare(key)} title={tn(key)} meta={CARE.plural(n)} testID="subject-tile"
      status={{ done: topicDone(findMcqTopic(index, key), src, cov), progress: progressOf(cov, key, '') }} />
  );
  const group = (title: string, rows: Count[], id: string) => (rows.length ? (
    <Section title={title} testID={id}>
      {desk ? (
        <Grid min={330}>{rows.map(r => <ListGroup key={r.key}>{row(r)}</ListGroup>)}</Grid>
      ) : <ListGroup>{rows.map(row)}</ListGroup>}
    </Section>
  ) : null);
  return (
    <>
      {top}
      {group(CARE.it, list.filter(t => !GENERAL.includes(t.key)), 'care-it')}
      {group(CARE.general, list.filter(t => GENERAL.includes(t.key)), 'care-general')}
    </>
  );
}

export const CareSubjects4 = (_: ScreenProps) => <CareSubjects />;
