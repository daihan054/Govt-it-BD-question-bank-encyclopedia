import { View } from 'react-native';
import { useIndex } from '@/data/queries';
import { findMcqTopic, mcqTopicCounts, type Count } from '@/data/select';
import { GENERAL, tn } from '@/lib/bn';
import { v4McqCare } from '@/lib/v4paths';
import { useSource } from '@/features/mcq/data';
import { progressOf, topicDone, useCovered } from '@/features/mcq/ticks';
import { useCareSection } from '@/features/v3/mcq/sectionTicks';
import { ErrorState, ListGroup, ListRow, Meter, Section, SkeletonRows, SourceChip, T, useDesktop } from '../../kit';
import { PageHeader } from '../../shell/PageHeader';
import type { ScreenProps } from '../../shell/types';
import { CARE } from './copy';
import { McqModes } from './Modes';

/* /v4/mcq (hub, lands on Subject Care) and /v4/mcq/care: the subjects grouped IT / General, each with its question
   count and its Subject Care status (topicDone ✓ or progressOf %), under the section's "x / y subjects complete" meter */
function CareSubjects({ hub }: { hub: boolean }) {
  const query = useIndex();
  const index = query.data;
  const src = useSource();
  const cov = useCovered();
  const section = useCareSection();
  const desk = useDesktop();
  const head = <PageHeader title={hub ? CARE.hub : CARE.subjects} chip={<SourceChip kind="mcq" />} />;
  const top = (
    <>
      {head}
      <View className="mb-4"><McqModes value="care" /></View>
      {hub ? null : <T tone="sub" className="mb-3">{CARE.subjectsNote}</T>}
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
        <View className="flex-row flex-wrap gap-3">
          {rows.map(r => <View key={r.key} className="w-[calc(33.333%-8px)]"><ListGroup>{row(r)}</ListGroup></View>)}
        </View>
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

export const McqHub4 = (_: ScreenProps) => <CareSubjects hub />;
export const CareSubjects4 = (_: ScreenProps) => <CareSubjects hub={false} />;
