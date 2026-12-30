import { useIndex } from '@/data/queries';
import { examSubs, findMcqTopic, mcqCount, mcqSubCounts } from '@/data/select';
import { tn } from '@/lib/bn';
import { coverNote } from '@/lib/exam';
import { v4McqCare } from '@/lib/v4paths';
import { useSource } from '@/features/mcq/data';
import { coverOf, progressOf, subTick, topicDone, useCovered } from '@/features/mcq/ticks';
import { EmptyState, ErrorState, ListGroup, ListRow, Meter, SkeletonRows, SourceChip } from '../../kit';
import { PageHeader } from '../../shell/PageHeader';
import type { ScreenProps } from '../../shell/types';
import { CARE } from './copy';

/* /v4/mcq/care/<topic>: "All questions" and the subtopics, each with its count, coverNote and ✓ (subTick) or %
   (progressOf), under the "x/y subtopics fully covered" meter */
export function CareTopic4({ params }: ScreenProps) {
  const topic = params.topic ?? '';
  const query = useIndex();
  const index = query.data;
  const src = useSource();
  const cov = useCovered();
  const head = <PageHeader title={tn(topic)} chip={<SourceChip kind="mcq" />} />;
  if (query.isError) return <>{head}<ErrorState onRetry={() => { void query.refetch(); }} /></>;
  if (!index) return <>{head}<SkeletonRows rows={8} /></>;
  const t = findMcqTopic(index, topic);
  if (!t || !mcqCount(t, src)) return <>{head}<EmptyState title={CARE.none} note={t ? CARE.noneOfSource : undefined} testID="care-empty" /></>;
  const need = examSubs(t, src);
  const done = need.filter(s => subTick(cov, topic, s)).length;
  const subs = mcqSubCounts(t, src);
  const meta = (sub: string, n: number) => CARE.plural(n) + coverNote(coverOf(cov, topic, sub));
  return (
    <>
      {head}
      {need.length > 0 ? (
        <Meter className="mb-5" testID="topic-progress" tone={done === need.length ? 'ok' : 'blue'} value={done / need.length}
          label={CARE.subsDone(done, need.length) + (done === need.length ? CARE.chapterDone : '')} />
      ) : null}
      <ListGroup testID="care-subs">
        <ListRow href={v4McqCare(topic, '')} title={CARE.allQuestions} meta={meta('', mcqCount(t, src))} testID="tile-all"
          status={{ done: topicDone(t, src, cov), progress: progressOf(cov, topic, '') }} />
        {subs.map(({ key, n }) => (
          <ListRow key={key} href={v4McqCare(topic, key)} title={key} meta={meta(key, n)} testID="sub-tile"
            status={{ done: subTick(cov, topic, key), progress: progressOf(cov, topic, key) }} />
        ))}
      </ListGroup>
    </>
  );
}
