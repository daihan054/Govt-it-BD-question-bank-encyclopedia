import { useMemo, useState, type ReactElement } from 'react';
import { View } from 'react-native';
import { Grid } from '@/components/Grid';
import { tn } from '@/lib/bn';
import { fmtTime } from '@/lib/dates';
import { v4WCare, V4_WRITTEN } from '@/lib/v4paths';
import { wDone, wLeftNote, wNextLabel, wNextPick, wScopeOf, wSubName } from '@/lib/wcover';
import { GRADES } from '@/lib/written';
import type { WrittenResult } from '@/state/types';
import { useScopeCover, useStartScoped } from '@/features/written/cover';
import { useWResult } from '@/features/written/useWResult';
import { ResultAnalysis } from '@/features/v3/written/exam/PaperAnalysis';
import { Btn, Card, Disclosure, ListGroup, ListRow, Meter, Section, Segmented, SkeletonPage, T, Tag, useDesktop } from '../kit';
import { RatingChange } from '../rating';
import { PageHeader } from '../shell/PageHeader';
import type { ScreenProps } from '../shell/types';
import { WX } from './copy';
import { nextSize, nextSizes } from './marks';

/* topics: rows in one card on phones, two columns on desktop when there is room (one topic alone keeps the full width) */
function TopicRows({ children }: { children: ReactElement[] }) {
  const desk = useDesktop();
  if (!desk) return <ListGroup>{children}</ListGroup>;
  return <Grid min={400} fit>{children.map((c, i) => <ListGroup key={i}>{c}</ListGroup>)}</Grid>;
}

/* the answers: stacked on phones, two columns on desktop when there is room */
function AnswerCards({ children }: { children: ReactElement[] }) {
  const desk = useDesktop();
  if (!desk) return <>{children}</>;
  return <Grid min={400} fit>{children.map((c, i) => <View key={i}>{c}</View>)}</Grid>;
}

/* /v4/wresult/<file>: a saved written result (the same numbers as v3), the next exam on the subtopic, the analysis */
export function WResult4({ params }: ScreenProps) {
  const view = useWResult(params.file ?? '');
  if (!view) return <SkeletonPage />;
  const { res, cut, pct, count, topics } = view;
  const R = WX.result;
  const tiles: [string, string | number][] = [
    [R.score, `${pct}%`], [R.good, count('ok')], [R.partial, count('part')], [R.missed, count('no')], [R.time, fmtTime(res.time_used_sec)],
  ];
  return (
    <>
      <PageHeader title={res.exam_title} />
      <RatingChange file={res.file} />
      <Card className="mb-6 gap-3" testID="v4x-hero">
        <T tone="sub">{new Date(res.submitted_at).toLocaleString()}</T>
        <View className="flex-row flex-wrap items-baseline gap-3">
          <T v="display" b testID="wtot">{`${res.score}/${res.max_score}`}</T>
          <T tone="sub">{R.marks}</T>
        </View>
        <Meter value={res.max_score ? res.score / res.max_score : 0} label={R.score} valueText={`${pct}%`} tone={pct >= cut ? 'ok' : 'no'} />
        <View className="flex-row flex-wrap gap-2" testID="v4x-tiles">
          {tiles.map(([label, value]) => (
            <View key={label} className="min-w-[92px] flex-1 items-center rounded-lg border border-line bg-soft px-2 py-2">
              <T v="titleS" b>{String(value)}</T>
              <T v="caption" tone="sub">{label}</T>
            </View>
          ))}
        </View>
        <T testID="v4x-target"><T b>{pct >= cut ? R.reached : R.below}</T>{` — ${R.target(cut)}`}</T>
      </Card>
      <Retry4 res={res} />
      <View className="mb-6"><ResultAnalysis answers={res.answers} testID="wres-analysis" /></View>
      <Section title={R.byTopic} testID="wres-topics">
        <TopicRows>
          {topics.map(([t, v]) => (
            <ListRow key={t} title={tn(t)} href={v4WCare(t)} meta={`${v.got}/${v.max}`}
              status={{ done: v.max > 0 && v.got >= v.max, progress: v.max ? v.got / v.max : 0 }} />
          ))}
        </TopicRows>
      </Section>
      <Section title={R.byQuestion} testID="wres-qs">
        <AnswerCards>
          {res.answers.map(a => (
            <Card key={a.n} className="gap-2" testID={`v4x-q-${a.n}`}>
              <T className="[overflow-wrap:anywhere]">{`${a.n}. ${(a.q || '').split('\n')[0].slice(0, 70)}`}</T>
              <View className="flex-row flex-wrap items-center gap-2">
                <T b>{`${a.got}/${a.marks}`}</T>
                <Tag label={GRADES[a.grade]} tone={a.grade === 'ok' ? 'ok' : a.grade === 'part' ? 'warn' : 'no'} />
                {a.ai ? <Tag label="AI" tone="blue" testID={`wres-aipill-${a.n}`} /> : null}
              </View>
              {a.ai ? (
                <Disclosure title={R.aiFeedback(a.n, a.ai.got, a.ai.of)} testID={`wres-ai-${a.n}`}>
                  {a.ai.note ? <T className="whitespace-pre-wrap [overflow-wrap:anywhere]">{a.ai.note}</T> : null}
                  {a.ai.miss && a.ai.miss.length ? (
                    <View className="mt-1">
                      <T b>{WX.mark.missing}</T>
                      {a.ai.miss.map((m, k) => <T key={k} className="[overflow-wrap:anywhere]">{`• ${m}`}</T>)}
                    </View>
                  ) : null}
                  <T v="label" tone="sub" className="mt-1">{WX.mark.estimate}</T>
                </Disclosure>
              ) : null}
            </Card>
          ))}
        </AnswerCards>
      </Section>
      <View className="mb-3"><Btn href={V4_WRITTEN} testID="v4x-home">{R.home}</Btn></View>
    </>
  );
}

/* the next exam on the weak and unread rest of the result's subtopic (v3 WrittenRetryCard, with a segmented size picker) */
function Retry4({ res }: { res: WrittenResult }) {
  const scope = useMemo(() => wScopeOf(res.exam_id), [res.exam_id]);
  const { list, cover } = useScopeCover(scope);
  const [size, setSize] = useState(() => Math.max(1, res.answers.length || 5));
  const start = useStartScoped();
  if (!scope || !cover || !list || !cover.total) return null;
  const R = WX.result.retry;
  const name = wSubName(scope.sub);
  const back = <Btn href={scope.sub === null ? v4WCare(scope.topic) : v4WCare(scope.topic, scope.sub)} testID="wretry-scope">{R.open(name)}</Btn>;
  if (wDone(cover)) {
    return (
      <Card tone="ok" className="mb-6 gap-3" testID="wretrycard">
        <T b tone="ok">{R.done(cover.total, name)}</T>
        {back}
      </Card>
    );
  }
  const n = nextSize(size, cover.left.length);
  const pick = wNextPick(cover, n);
  const sizes = nextSizes(size, cover.left.length);
  return (
    <Card className="mb-6 gap-3" testID="wretrycard">
      <Meter value={cover.total ? cover.done / cover.total : 0} label={R.meter(name, cover.done, cover.total)} valueText={`${cover.done}/${cover.total}`} tone="ok" />
      <T testID="wleftnote">{wLeftNote(cover)}</T>
      <Segmented label={R.size} value={String(n)} onChange={v => setSize(Number(v))} testID="v4x-wsize"
        options={sizes.map(k => ({ value: String(k), label: String(k), testID: `wsize-${k}` }))} />
      <View className="flex-row flex-wrap gap-2">
        <Btn variant="primary" testID="wretry" onPress={() => start(scope, pick.ids, list, true)}>{wNextLabel(pick)}</Btn>
        {back}
      </View>
    </Card>
  );
}
