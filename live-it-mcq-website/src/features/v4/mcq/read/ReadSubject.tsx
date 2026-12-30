import { useMemo } from 'react';
import { useIndex, useTopicMcq } from '@/data/queries';
import { findMcqTopic, mcqCount, mcqSubCounts } from '@/data/select';
import { tn } from '@/lib/bn';
import { v4McqRead } from '@/lib/v4paths';
import { useMemorized } from '@/state/store';
import { useSource } from '@/features/mcq/data';
import { leafTick, subTallies, type Tick } from '@/features/v3/mcq/readTicks';
import { Card, EmptyState, ErrorState, ListRow, Meter, SkeletonRows, SourceChip, StatusBadge, T } from '../../kit';
import { PageHeader } from '../../shell/PageHeader';
import type { ScreenProps } from '../../shell/types';
import { RCOPY } from './copy';
import { Rows } from './Rows';

const NONE: Tick = { done: false, progress: null };

/* /v4/mcq/read/<topic>: "All questions" and every subtopic with its memorized badge; the header meter counts the
   memorized subtopics and questions (the subject's ✓ when all are) */
export function ReadSubject({ params }: ScreenProps) {
  const topic = params.topic ?? '';
  const index = useIndex();
  const src = useSource();
  const memo = useMemorized();
  const qs = useTopicMcq(topic);
  const read = useMemo(() => (qs.data ? subTallies(qs.data, src, memo) : null), [qs.data, src, memo]);
  const all = read?.get('');
  const allTick = all ? leafTick(all) : NONE;
  const head = (
    <PageHeader title={tn(topic)} chip={<SourceChip kind="mcq" />}
      actions={<StatusBadge {...allTick} testID="subject-status" />} />
  );
  if (index.isError && !index.data) return <>{head}<ErrorState onRetry={() => { void index.refetch(); }} /></>;
  if (!index.data) return <>{head}<SkeletonRows rows={8} /></>;
  const t = findMcqTopic(index.data, topic);
  if (!t || !mcqCount(t, src)) return <>{head}<EmptyState title={RCOPY.noSubject} note={t ? RCOPY.noneOfSource : undefined} testID="read-empty" /></>;
  const subs = mcqSubCounts(t, src);
  const tick = (sub: string): Tick => (read ? leafTick(read.get(sub)) : NONE);
  const memoSubs = read ? subs.filter(s => leafTick(read.get(s.key)).done).length : 0;
  return (
    <>
      {head}
      {qs.isError ? <ErrorState onRetry={() => { void qs.refetch(); }} testID="read-error" /> : (
        <Card className="mb-4" tone={allTick.done ? 'ok' : 'card'} testID="topic-card">
          {read && all && all.total > 0 ? (
            <>
              <Meter value={all.done / all.total} tone={allTick.done ? 'ok' : 'blue'} testID="topic-progress"
                label={RCOPY.subsMemo(memoSubs, subs.length)} valueText={RCOPY.qsMemo(all.done, all.total)} />
              {allTick.done ? <T v="label" b tone="ok" className="mt-2" testID="topic-done">{RCOPY.subjectDone}</T> : null}
            </>
          ) : <T tone="sub" testID="topic-progress">{RCOPY.pick}</T>}
        </Card>
      )}
      <Rows first={
        <ListRow href={v4McqRead(topic, '')} title={RCOPY.all} meta={RCOPY.questions(mcqCount(t, src))} status={tick('')}
          icon="grid" testID="row-all" />
      }>
        {subs.map(({ key, n }) => (
          <ListRow key={key} href={v4McqRead(topic, key)} title={key} meta={RCOPY.questions(n)} status={tick(key)} testID="sub-row" />
        ))}
      </Rows>
    </>
  );
}
