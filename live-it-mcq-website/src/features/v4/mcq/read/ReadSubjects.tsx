import { View } from 'react-native';
import { useIndex } from '@/data/queries';
import { mcqTopicCounts, type Count } from '@/data/select';
import { GENERAL, tn } from '@/lib/bn';
import { v4McqRead } from '@/lib/v4paths';
import { useSource } from '@/features/mcq/data';
import { leafTick } from '@/features/v3/mcq/readTicks';
import { useReadSection, useReadTallies } from '@/features/v3/mcq/sectionTicks';
import { ErrorState, ListRow, Section, SkeletonRows, SourceChip, StatusBadge, T } from '../../kit';
import { PageHeader } from '../../shell/PageHeader';
import { RCOPY } from './copy';
import { Rows } from './Rows';

/* /v4/mcq/read: every subject with its memorized badge (✓ / %), and the Reading mode section badge in the header */
export function ReadSubjects() {
  const index = useIndex();
  const src = useSource();
  const read = useReadTallies();
  const section = useReadSection();
  const head = (
    <PageHeader title={RCOPY.subjects} chip={<SourceChip kind="mcq" />}
      actions={<StatusBadge {...section} testID="read-section" />} />
  );
  if (index.isError && !index.data) return <>{head}<ErrorState onRetry={() => { void index.refetch(); }} /></>;
  if (!index.data) return <>{head}<SkeletonRows rows={10} /></>;
  const list = mcqTopicCounts(index.data, src);
  const group = (title: string, rows: Count[]) => (rows.length ? (
    <Section title={title}>
      <Rows>
        {rows.map(({ key, n }) => (
          <ListRow key={key} href={v4McqRead(key)} title={tn(key)} meta={RCOPY.questions(n)} testID="subject-row"
            status={read ? leafTick(read.get(key)) : { done: false, progress: null }} />
        ))}
      </Rows>
    </Section>
  ) : null);
  return (
    <>
      {head}
      <T v="body" tone="sub" className="mb-4">{RCOPY.intro}</T>
      <View>
        {group(RCOPY.it, list.filter(t => !GENERAL.includes(t.key)))}
        {group(RCOPY.general, list.filter(t => GENERAL.includes(t.key)))}
      </View>
    </>
  );
}
