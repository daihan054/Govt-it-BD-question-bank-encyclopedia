import { useIndex } from '@/data/queries';
import { tn } from '@/lib/bn';
import { v4WCare } from '@/lib/v4paths';
import { useWSubjectRows, type WSubjectRow } from '@/features/v3/written/useWSubjectRows';
import { qCount } from '@/features/written/ui';
import { EmptyState, ErrorState, ListRow, Meter, Section, SkeletonRows, SourceChip, T } from '../../kit';
import { PageHeader } from '../../shell/PageHeader';
import { WCOPY } from './copy';
import { RowGrid } from './Rows';

const C = WCOPY.subjects;

/* /v4/written/care: the subject rows, IT subjects then General. A row gets its ✓ when every question of the subject
   (so every subtopic) is got right and a % badge once started; above them, how many subjects are complete. */
export function CareSubjects() {
  const index = useIndex();
  const { rows, tree } = useWSubjectRows('care');
  const row = ({ key, n, tally, tick }: WSubjectRow) => (
    <ListRow key={key} href={v4WCare(key)} title={tn(key)} meta={qCount(n) + (tally.done ? WCOPY.got(tally.done) : '')}
      status={tick} testID={`v3w-topic-${key}`} />
  );
  const block = (title: string, list: WSubjectRow[], id: string) => (list.length ? (
    <Section title={title} testID={id}>
      <RowGrid>{list.map(row)}</RowGrid>
    </Section>
  ) : null);
  return (
    <>
      <PageHeader title={C.title} chip={<SourceChip kind="written" />} />
      <T v="body" tone="sub" className="mb-3">{C.intro}</T>
      {tree && tree.of ? (
        <Meter className="mb-5" value={tree.complete / tree.of} tone={tree.done ? 'ok' : 'blue'} testID="care-progress"
          label={C.progress(tree.complete, tree.of, tree.done)} />
      ) : null}
      {index.isError ? <ErrorState onRetry={() => index.refetch()} /> : !rows ? <SkeletonRows rows={10} /> : (
        <>
          {block(C.it, rows.it, 'wc-it')}
          {block(C.general, rows.general, 'wc-general')}
          {!rows.it.length && !rows.general.length ? <EmptyState title={C.empty} testID="wc-empty" /> : null}
        </>
      )}
    </>
  );
}
