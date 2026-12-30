import { View } from 'react-native';
import { tn } from '@/lib/bn';
import { v4WCare, v4WRead } from '@/lib/v4paths';
import { wSubName } from '@/lib/wcover';
import { useWTopicRows } from '@/features/v3/written/useWTopicRows';
import { qCount } from '@/features/written/ui';
import { Btn, EmptyState, ErrorState, ListRow, Meter, SkeletonRows, SourceChip, T } from '../../kit';
import { PageHeader } from '../../shell/PageHeader';
import type { ScreenProps } from '../../shell/types';
import { WCOPY } from './copy';
import { RowGrid } from './Rows';

const C = WCOPY.subject;

/* /v4/written/care/<topic>: the subtopic rows, biggest first; a row's ✓ is every question got right, with a % badge
   while partly done. The header meter counts the subtopics that are complete. */
export function CareSubject({ params }: ScreenProps) {
  const topic = params.topic ?? '';
  const { list, rows, error, retry } = useWTopicRows(topic, 'care');
  const done = rows ? rows.filter(r => r.tick.done).length : 0;
  return (
    <>
      <PageHeader title={`${tn(topic)} — Written`} chip={<SourceChip kind="written" />}
        actions={<Btn href={v4WRead(topic)} icon="library" testID="v3w-other">{C.other}</Btn>} />
      <T v="body" tone="sub" className="mb-3">{list ? C.intro(qCount(list.length)) : ' '}</T>
      {rows && rows.length ? (
        <Meter className="mb-5" value={done / rows.length} tone={done === rows.length ? 'ok' : 'blue'} testID="wc-subs-progress"
          label={C.progress(done, rows.length)} />
      ) : null}
      {error ? <ErrorState onRetry={retry} /> : rows ? (
        rows.length ? (
          <RowGrid testID="v3w-subs">
            {rows.map(({ sub, cover, tick }, i) => (
              <ListRow key={sub} href={v4WCare(topic, sub)} title={wSubName(sub)} status={tick} testID={`v3w-sub-${i}`}
                meta={qCount(cover.total) + (cover.done ? WCOPY.got(cover.done) : '')} />
            ))}
          </RowGrid>
        ) : <View><EmptyState title={C.empty} testID="wc-empty" /></View>
      ) : <SkeletonRows rows={8} />}
    </>
  );
}
