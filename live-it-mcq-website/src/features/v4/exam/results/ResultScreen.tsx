import { memo } from 'react';
import { View } from 'react-native';
import { cn } from '@/components/cn';
import { Grid } from '@/components/Grid';
import type { ImageSizes } from '@/components/markdownRender';
import { tn } from '@/lib/bn';
import { fmtTime } from '@/lib/dates';
import { useProgress } from '@/state/store';
import type { ResultAnswer, Result } from '@/state/types';
import { useExplain, ExplainProvider } from '@/features/mcq/explain';
import { sizesFor } from '@/features/mcq/imageSizes';
import { statNow, type CardQuestion } from '@/features/mcq/McqCard';
import { RESULT_FILTERS, useResultByFile, useResultView, type ResultFilter } from '@/features/mcq/useResultView';
import { Btn, Card, EmptyState, McqQuestion, Meter, Section, Segmented, SkeletonPage, T, Tag, useDesktop } from '../../kit';
import { RatingChange } from '../../rating';
import { PageHeader } from '../../shell/PageHeader';
import type { ScreenProps } from '../../shell/types';
import { C } from './copy';
import { FlashBanner } from './FlashBanner';
import { RetryCard4 } from './RetryCard4';

/* /v4/result/<file>: the MCQ result (useResultView, as /result/<file>); a missing result goes to Exam History */
export function ResultScreen({ params }: ScreenProps) {
  const res = useResultByFile(params.file);
  if (!res) return <SkeletonPage />;
  return <ExplainProvider><ResultView res={res} /></ExplainProvider>;
}

/* a score tile: the four share one row equally on desktop, 2 x 2 on a phone */
function Stat({ value, label, testID }: { value: string | number; label: string; testID: string }) {
  const desk = useDesktop();
  return (
    <View className={cn('flex-1 rounded-lg border border-line bg-soft px-3 py-2', desk ? 'min-w-0' : 'min-w-[44%]')} testID={testID}>
      <T v="title" b>{String(value)}</T>
      <T v="caption" tone="sub">{label}</T>
    </View>
  );
}

function ResultView({ res }: { res: Result }) {
  const { cut, sizes, byId, filter, setFilter, pct, list, limit, topics } = useResultView(res);
  const desk = useDesktop();
  const reached = pct >= cut;
  const meters = topics.map(([t, v]) => (
    <Meter key={t} label={tn(t)} value={v.ok / v.n} valueText={`${v.ok}/${v.n}`} testID="res-topic" />
  ));

  return (
    <>
      <PageHeader title={res.exam_title} />
      <T tone="sub" className="-mt-2 mb-4" testID="res-date">
        {new Date(res.submitted_at).toLocaleString()}{res.auto_submitted ? C.result.auto : ''}
      </T>

      <RatingChange file={res.file} />

      <Card className="mb-6 gap-4" testID="res-hero">
        <View className="flex-row flex-wrap items-end justify-between gap-3">
          <View>
            <T v="caption" tone="sub">{C.result.score}</T>
            <T v="display" b testID="res-score">{`${res.score}/${res.max_score}`}</T>
          </View>
          <View className="items-end gap-1">
            <T v="title" b tone={reached ? 'ok' : 'no'} testID="res-pct">{`${pct}%`}</T>
            <Tag label={reached ? C.result.reachedTag : C.result.belowTag} tone={reached ? 'ok' : 'no'} testID="target-badge" />
          </View>
        </View>
        <T testID="target"><T b>{reached ? C.result.reached : C.result.below}</T>{C.result.target(pct, cut)}</T>
        <View className={desk ? 'flex-row gap-3' : 'flex-row flex-wrap gap-2'} testID="res-stats">
          <Stat value={res.correct} label={C.result.correct} testID="stat-correct" />
          <Stat value={res.wrong} label={C.result.wrong} testID="stat-wrong" />
          <Stat value={res.skipped} label={C.result.skipped} testID="stat-skipped" />
          <Stat value={fmtTime(res.time_used_sec)} label={C.result.time} testID="stat-time" />
        </View>
      </Card>

      <FlashBanner res={res} />

      <RetryCard4 res={res} byId={byId} />

      <Section title={C.result.topics} testID="res-topics">
        {desk ? <Card><Grid min={400} gap={24} fit>{meters}</Grid></Card> : <Card className="gap-4">{meters}</Card>}
      </Section>

      <Section testID="res-review">
        <Segmented<ResultFilter> label={C.result.filter} value={filter} onChange={setFilter} testID="rf"
          options={RESULT_FILTERS.map(([f, label]) => ({ value: f, label, testID: `rf-${f}` }))} />
        {list.length ? list.slice(0, limit).map(({ a, q }, i) => (
          <ReviewCard key={a.id + '-' + a.n} a={a} q={q} sizes={sizes} testID={`q${i}`} />
        )) : <EmptyState title={C.result.nothing} testID="res-empty" />}
      </Section>
    </>
  );
}

const ReviewCard = memo(function ReviewCard({ a, q, sizes, testID }: { a: ResultAnswer; q: CardQuestion; sizes?: ImageSizes; testID: string }) {
  const starred = useProgress(s => s.bookmarks.includes(q.id));
  const toggle = useProgress(s => s.toggleBookmark);
  return (
    <McqQuestion n={a.n} question={q.q} options={q.options} mode="review" answer={q.answer} chosen={a.chosen}
      topicLabel={q.topic ? tn(q.topic) : undefined} conflict={!!q.conflict} starred={starred} onToggleStar={() => toggle(q.id)}
      imageSizes={sizesFor(sizes, q.q, ...q.options)} after={<ReviewAnswer q={q} />} testID={testID} />
  );
});

/* the v3 McqAnswer extras on a review card: your record on this question, its exam tags, the explanation button */
function ReviewAnswer({ q }: { q: CardQuestion }) {
  const { open, busy } = useExplain();
  const stat = statNow(q.id);
  const exams = q.exams || [];
  if (!stat.seen && !exams.length && !q.hasExpl) return null;
  return (
    <View className="gap-2" testID="expl">
      {stat.seen || exams.length ? (
        <View className="flex-row flex-wrap gap-1.5">
          {stat.seen ? <Tag label={C.result.seen(stat.seen, stat.correct, stat.last)} tone={stat.last === 'correct' ? 'ok' : 'warn'} /> : null}
          {exams.map((e, i) => <Tag key={i} label={e} />)}
        </View>
      ) : null}
      {q.hasExpl ? (
        <Btn variant="secondary" testID="expl-btn" disabled={busy === q.id} onPress={() => open(q.id, q.topic || '')}>{C.result.explain}</Btn>
      ) : null}
    </View>
  );
}
