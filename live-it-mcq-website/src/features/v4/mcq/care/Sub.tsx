import { useMemo, useState, type ReactNode } from 'react';
import { View } from 'react-native';
import { Markdown } from '@/components/Markdown';
import { useImageSizes, usePool, useTopicMcq } from '@/data/queries';
import { isShown } from '@/data/select';
import type { Question } from '@/data/types';
import { tn } from '@/lib/bn';
import { leftButton, leftNote, scopeTitle } from '@/lib/exam';
import { gradable } from '@/lib/settings';
import { useProgress } from '@/state/store';
import { useSource } from '@/features/mcq/data';
import { ExplainProvider, useExplain } from '@/features/mcq/explain';
import { sizesFor } from '@/features/mcq/imageSizes';
import type { Stat } from '@/features/mcq/McqCard';
import { PRACTICE_SIZE, usePractice } from '@/features/mcq/usePractice';
import { coverOf, useCovered } from '@/features/mcq/ticks';
import { timeText } from '@/features/v3/CountDialog';
import { useCountExamCore } from '@/features/v3/mcq/useCountExamCore';
import {
  Btn, Card, CountSheet, ErrorState, IconBtn, McqQuestion, Meter, Pager, Sheet, SkeletonCard, SourceChip, StickyActionBar, T, Tag, useDesktop,
} from '../../kit';
import { PageHeader } from '../../shell/PageHeader';
import { PageScroll } from '../../shell/PageScroll';
import type { ScreenProps } from '../../shell/types';
import { CARE } from './copy';

/* the answer part of a practice card once shown: the answer line when it is not an option, the user's stat and the
   explanation (the exam tags sit under the question from the start) (the shared modal of ExplainProvider) */
function PracticeAnswer({ q, stat }: { q: Question; stat: Stat }) {
  const { open, busy } = useExplain();
  const has = q.answer !== null && q.answer !== undefined && q.answer >= 0 && q.answer < q.options.length;
  return (
    <View className="gap-2" testID="answer">
      {!has && q.answerText ? (
        <View className="rounded-lg border-l-[3px] border-ok bg-okbg px-3 py-2">
          <T v="label" b tone="ok">{CARE.answer}</T>
          <Markdown text={q.answerText} variant="expl" />
        </View>
      ) : null}
      {stat.seen ? (
        <View className="flex-row flex-wrap gap-1.5">
          <Tag tone={stat.last === 'correct' ? 'ok' : 'warn'} label={CARE.stat(stat.seen, stat.correct, stat.last === 'correct')} testID="stat" />
        </View>
      ) : null}
      {q.hasExpl ? (
        <View className="flex-row">
          <Btn variant="ghost" icon="info" disabled={busy === q.id} onPress={() => open(q.id, q.topic || '')} testID="expl">{CARE.explanation}</Btn>
        </View>
      ) : null}
    </View>
  );
}

/* a practice question's source tags ('NPU PreliAna 324'; a tag can hold several, joined by '], [') */
const practiceTags = (q: Question): string[] | undefined =>
  q.source === 'practice' && q.tag ? q.tag.split('], [').map(t => t.trim()).filter(Boolean) : undefined;

function Star({ id, children }: { id: string; children: (on: boolean, toggle: () => void) => ReactNode }) {
  const on = useProgress(s => s.bookmarks.includes(id));
  const toggle = useProgress(s => s.toggleBookmark);
  return <>{children(on, () => toggle(id))}</>;
}

function SubBody({ topic, sub }: { topic: string; sub: string }) {
  const src = useSource();
  const query = useTopicMcq(topic);
  const sizes = useImageSizes().data;
  const list = useMemo(() => query.data?.filter(q => isShown(q.source, src) && (!sub || q.sub === sub)), [query.data, src, sub]);
  const scope = useMemo(() => ({ topic, sub }), [topic, sub]);
  const cov = useCovered();
  /* with exam results the coverage card sits above the questions: wait for pool.json so the list does not jump down */
  const poolFailed = usePool().isError;
  const hasResults = useProgress(s => s.results.length > 0);
  const waitCover = hasResults && !cov.pool && !poolFailed;
  const left = useMemo(() => coverOf(cov, topic, sub)?.left ?? null, [cov, topic, sub]);
  const title = scopeTitle(topic, sub);
  const exam = useCountExamCore({ title, scope, left });
  const p = usePractice({ title, list, scope, onExam: exam.open });
  const [more, setMore] = useState(false);
  const desk = useDesktop();
  const canExam = !!list && list.some(gradable);
  const asExam = <Btn variant="primary" size={desk ? 'md' : 'lg'} full={!desk} onPress={p.onAsExam} testID="asExam">{CARE.asExam}</Btn>;
  const head = (
    <PageHeader title={title} chip={<SourceChip kind="mcq" />}
      actions={(desk && canExam) || p.scoped.length ? (
        <>
          {desk && canExam ? asExam : null}
          {p.scoped.length ? <IconBtn icon="more" label={CARE.more} onPress={() => setMore(true)} testID="care-more" /> : null}
        </>
      ) : undefined} />
  );

  let body;
  if (query.isError) body = <ErrorState onRetry={() => { void query.refetch(); }} />;
  else if (!list || waitCover) body = <><SkeletonCard /><SkeletonCard /></>;
  else {
    const c = p.cover;
    const split = { wrong: c?.wrong ?? 0, untouched: c ? c.left.length - (c.wrong ?? 0) : 0 };
    const showCover = !!(p.scoped.length || c?.done || c?.wrong);
    const full = !c || !c.left.length;
    body = (
      <>
        <T tone="sub" className="mb-3" testID="practice-count">{CARE.practiceNote(list.length)}</T>
        {showCover && c ? (
          <Card tone={full ? 'ok' : 'card'} className="mb-4 gap-3" testID="scopehist">
            <Meter testID="cover-meter" tone={full ? 'ok' : 'blue'} value={c.total ? c.done / c.total : 0}
              label={c.left.length ? CARE.coverPart(c.done, c.total) : CARE.coverFull(c.total)} />
            {c.left.length > 0 ? (
              <>
                <T testID="leftNote">{leftNote(split)}</T>
                <Btn variant="primary" onPress={p.onLeft} testID="leftExam">{leftButton(split)}</Btn>
              </>
            ) : null}
            {p.scoped.length ? <T tone="sub" testID="taken">{CARE.taken(p.scoped.length)}</T> : null}
          </Card>
        ) : null}
        {p.part.length ? p.part.map((q, k) => {
          const s = p.shown[q.id];
          const can = gradable(q);
          return (
            <Star key={q.id} id={q.id}>
              {(on, toggle) => (
                <McqQuestion n={p.page * PRACTICE_SIZE + k + 1} question={q.q} options={q.options} mode="practice" testID={`q${k}`}
                  answer={q.answer} reveal={!!s && can} selected={s?.chosen} chosen={s?.chosen}
                  onSelect={can && !s ? i => p.pick(q, i) : undefined} topicLabel={q.topic ? tn(q.topic) : undefined} exams={q.exams} practice={practiceTags(q)} conflict={!!q.conflict}
                  starred={on} onToggleStar={toggle} imageSizes={sizesFor(sizes, q.q, ...q.options)}
                  after={s ? <PracticeAnswer q={q} stat={s.stat} />
                    : !can ? <View className="flex-row"><Btn onPress={() => p.reveal(q)} testID="showAns">{CARE.showAnswer}</Btn></View> : undefined} />
              )}
            </Star>
          );
        }) : <T tone="sub" testID="none">{CARE.none}</T>}
        {p.part.some(q => !gradable(q)) ? <T v="caption" tone="sub" className="mb-2">{CARE.noOpts}</T> : null}
        <Pager page={p.page + 1} pages={p.pages} onPage={n => p.goPage(n - 1)} />
        {canExam && !desk ? <StickyActionBar>{asExam}</StickyActionBar> : null}
      </>
    );
  }
  return (
    <PageScroll width="read" scrollRef={p.scrollRef as never}>
      {head}
      {body}
      <CountSheet visible={exam.visible} total={exam.total} note={exam.note} timeLabel={n => timeText(n, exam.per, 's')}
        onClose={exam.close} onConfirm={exam.confirm} />
      <Sheet visible={more} onClose={() => setMore(false)} title={title} testID="care-more-sheet">
        <View className="gap-3">
          <T>{CARE.taken(p.scoped.length)}</T>
          <Btn variant="danger" icon="trash" onPress={() => { setMore(false); void p.onDelete(); }} testID="delScope">{CARE.del}</Btn>
        </View>
      </Sheet>
    </PageScroll>
  );
}

/* /v4/mcq/care/<topic>/<sub> ('' = all): practice (tap an option to see the answer), the coverage card with the retake of
   the wrong and untouched, "Take an exam with these" (count sheet; top right on desktop, sticky at the bottom on a phone),
   and the exam-history delete in the ⋯ menu */
export function CareSub4({ params }: ScreenProps) {
  const topic = params.topic ?? '', sub = params.sub ?? '';
  return (
    <ExplainProvider>
      <SubBody key={topic + '\u0000' + sub} topic={topic} sub={sub} />
    </ExplainProvider>
  );
}
