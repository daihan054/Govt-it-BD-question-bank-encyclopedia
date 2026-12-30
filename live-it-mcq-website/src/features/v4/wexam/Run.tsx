import { useRouter, type Href } from 'expo-router';
import { useMemo, useState, type ReactNode } from 'react';
import { Platform, ScrollView, View } from 'react-native';
import { cn } from '@/components/cn';
import type { WrittenQuestion as WQ } from '@/data/types';
import { fmtTime } from '@/lib/dates';
import { homePath } from '@/lib/uiMode';
import type { RunningWritten } from '@/state/types';
import { usePaperClock } from '@/features/v3/written/exam/usePaperClock';
import { useWExamGuard, useWExamRun, type WExamRun } from '@/features/v3/written/exam/useWExamRun';
import { useMarkCards } from '@/features/v3/written/exam/useMarkCards';
import { PaperAnalysis } from '@/features/v3/written/exam/PaperAnalysis';
import { Btn, Card, Meter, SkeletonCard, T, WrittenQuestion } from '../kit';
import { BAR, ELEV, gutter, useLayout, widthClass } from '../kit/tokens';
import { CancelBtn, ExamFrame, NavGrid, NavSheet } from '../shell/ExamFrame';
import { PageHeader } from '../shell/PageHeader';
import { ExamRatingChip } from '../rating';
import type { ScreenProps } from '../shell/types';
import { WX } from './copy';
import { MarkCard4 } from './MarkCard4';
import { Consent4, GateNote4, Photos, Privacy4, Steps } from './Parts';

const jumpTo = (i: number) => {
  if (Platform.OS !== 'web') return;
  document.querySelector(`[data-testid="v3x-q-${i}"]`)?.scrollIntoView({ block: 'start', behavior: 'smooth' });
};

/* /v4/written/exam: the running written exam (paper with the timer, then photos, then marking), on the same hooks as v3 */
export function WExamRun4(_: ScreenProps) {
  const S = useWExamGuard();
  if (!S) return <View className="flex-1" testID="v4-exam" />;
  return <Runner S={S} />;
}

function Runner({ S }: { S: RunningWritten }) {
  const w = useWExamRun(S);
  if (!w.qs) return <View className="flex-1 p-4" testID="v4-exam"><SkeletonCard /><SkeletonCard /></View>;
  if (w.run.phase === 'paper') return <PaperPhase S={S} w={w} qs={w.qs} />;
  if (w.run.phase === 'upload') return <UploadPhase S={S} w={w} qs={w.qs} />;
  return <MarkPhase S={S} w={w} qs={w.qs} />;
}

type PhaseProps = { S: RunningWritten; w: WExamRun; qs: WQ[] };

function PaperPhase({ S, w, qs }: PhaseProps) {
  const { slot, memOnly, submit, cancel } = w;
  const secs = usePaperClock(S, () => submit(true));
  const [nav, setNav] = useState(false);
  const [open, setOpen] = useState<Record<string, boolean>>({});
  const desk = useLayout() === 'desktop';
  const shotsOf = (id: string) => (slot.shots[id] || []).length;
  const answered = qs.filter(q => shotsOf(q.id) > 0).length;
  /* the shape the rating engine will see in the saved answers; stable, so the chip skips the timer ticks */
  const rated = useMemo(() => ({ questions: qs.length, topics: new Set(qs.map(q => q.topic)).size, ids: qs.map(q => q.id) }), [qs]);
  const grid = { total: qs.length, answered: (i: number) => shotsOf(qs[i].id) > 0, onJump: jumpTo };
  return (
    <ExamFrame title={S.title} timer={{ text: fmtTime(Math.max(0, secs)), low: secs < 300 }} onCancel={cancel} answered={answered} total={qs.length}
      onOpenNav={() => setNav(true)} onSubmit={() => submit(false)} side={desk ? <NavGrid {...grid} /> : undefined}>
      <View testID="v3x-paper">
        <PageHeader title={S.title} />
        <ExamRatingChip {...rated} written />
        <Steps at={0} />
        <T tone="sub" className="mb-1">{WX.paperInfo(qs.length * S.marks, S.minutes, S.marks)}</T>
        <T tone="sub" className="mb-3">{WX.paperHelp}</T>
        <Privacy4 memOnly={memOnly} />
        {qs.map((q, i) => {
          const n = shotsOf(q.id);
          const shown = open[q.id] ?? n > 0;
          return (
            <WrittenQuestion key={q.id} n={i + 1} question={q.q} testID={`v3x-q-${i}`} tags={<T v="label" tone="sub">{WX.marks(S.marks)}</T>}>
              <View className="mt-3">
                <Btn variant={n ? 'primary' : 'secondary'} onPress={() => setOpen(o => ({ ...o, [q.id]: !shown }))} testID={`v3x-photo-${i}`}
                  aria-expanded={shown}>
                  {WX.sheet(n)}
                </Btn>
              </View>
              {shown ? <Photos slot={slot} q={q.id} i={i} hint={i === 0 || !n} /> : null}
            </WrittenQuestion>
          );
        })}
      </View>
      {!desk ? <NavSheet visible={nav} onClose={() => setNav(false)} {...grid} /> : null}
    </ExamFrame>
  );
}

/* the frame of the photo and marking steps: the clock has stopped, so the bar shows the time used, not a timer */
function StepFrame({ title, used, onCancel, cancelDisabled, bar, children }: {
  title: string; used: number; onCancel: () => void; cancelDisabled?: boolean; bar: ReactNode; children: ReactNode;
}) {
  const layout = useLayout();
  return (
    <View className="flex-1" testID="v4-exam">
      <View testID="exam-head" role="banner" style={{ height: BAR.examTop }}
        className={cn('z-10 flex-row items-center gap-2 border-b border-line bg-raised pl-1 pr-3', ELEV.e2)}>
        <CancelBtn onPress={onCancel} disabled={cancelDisabled} />
        <T v="titleS" b numberOfLines={1} className="flex-1">{title}</T>
        <T v="label" tone="sub" testID="v3x-head-used">{WX.used(fmtTime(used))}</T>
      </View>
      <ScrollView className="flex-1" keyboardShouldPersistTaps="handled">
        <View className={cn('mx-auto w-full pb-6 pt-4', widthClass('read'), gutter(layout))} role="main" nativeID="v4-main">{children}</View>
      </ScrollView>
      <View testID="v4-exam-bottom" style={{ minHeight: BAR.examBottom }}
        className="flex-row flex-wrap items-center justify-end gap-3 border-t border-line bg-raised px-4 py-2 shadow-[0_-2px_10px_rgba(20,30,60,0.08)] dark:shadow-none">
        {bar}
      </View>
    </View>
  );
}

function UploadPhase({ S, w, qs }: PhaseProps) {
  const { slot, memOnly, used, gate, ai, finish, cancel } = w;
  const withPhotos = qs.filter(q => (slot.shots[q.id] || []).length > 0).length;
  /* "let AI mark" only while the AI can (or may, once its settings load) mark */
  const aiNext = withPhotos > 0 && (gate === 'ready' || gate === 'loading');
  return (
    <StepFrame title={S.title} used={used} onCancel={cancel} bar={(
      <>
        <T v="label" tone="sub" className="flex-1" testID="v3x-withphotos">{WX.upload.withPhotos(withPhotos, qs.length)}</T>
        <Btn variant="primary" onPress={finish} disabled={!!slot.busy} testID="v3x-finish">{aiNext ? WX.upload.finishAi : WX.upload.finishSelf}</Btn>
      </>
    )}>
      <PageHeader title={WX.upload.title} />
      <Steps at={1} />
      <Card className="mb-3" testID="v3x-upload">
        <T tone="sub" testID="v3x-used">{WX.upload.used(S.title, fmtTime(used))}</T>
        <T className="mt-2">{WX.upload.help(slot.maxPages)}</T>
        {gate === 'ready' ? <Consent4 ai={ai} /> : null}
        <GateNote4 gate={gate} />
      </Card>
      <Privacy4 memOnly={memOnly} />
      {qs.map((q, i) => (
        <WrittenQuestion key={q.id} n={i + 1} question={q.q} testID={`v3x-q-${i}`} tags={<T v="label" tone="sub">{WX.marks(S.marks)}</T>}>
          <Photos slot={slot} q={q.id} i={i} hint={i === 0} />
        </WrittenQuestion>
      ))}
    </StepFrame>
  );
}

function MarkPhase({ S, w, qs }: PhaseProps) {
  const router = useRouter();
  const { run, ai, slot, memOnly, used, gate, config, queue, setRun, saving, save, cancel } = w;
  const m = useMarkCards({ S, qs, run, ai, gate, queue });
  const { halt, retry, sending } = queue;
  const box = (tone: 'warn' | 'no', id: string, kids: ReactNode) => <Card tone={tone} className="mt-3 gap-2" testID={id}>{kids}</Card>;
  const self = <Btn onPress={queue.markMyself} testID="v3x-self-btn">{WX.mark.myself}</Btn>;
  return (
    <StepFrame title={S.title} used={used} onCancel={cancel} cancelDisabled={saving} bar={(
      <>
        <T b className="flex-1" testID="v3x-total">{WX.mark.total(m.score, qs.length * S.marks)}</T>
        <Btn variant="primary" onPress={save} disabled={saving} testID="v3x-save">{WX.mark.save}</Btn>
      </>
    )}>
      <PageHeader title={WX.mark.title} />
      <Steps at={2} />
      <Card className="mb-3" testID="v3x-mark">
        <T tone="sub">{WX.mark.sub(S.title, fmtTime(used))}</T>
        {m.total > 0 ? (
          <View className="mt-3">
            <Meter value={m.total ? m.marked / m.total : 0} label={WX.mark.title} valueText={WX.mark.progress(m.marked, m.total)} testID="v4x-meter" />
            <T v="label" b className="mt-1" testID="v3x-progress">{WX.mark.progress(m.marked, m.total)}</T>
          </View>
        ) : null}
        {sending ? <T className="mt-3" testID="v3x-sending">{WX.mark.sending(m.order.indexOf(sending) + 1)}</T> : null}
        {retry && ai ? <T tone="warn" className="mt-2" testID="v3x-retry">{ai.retryText(retry, m.secsTo(retry.until))}</T> : null}
        {gate === 'ready' ? <Consent4 ai={ai} /> : null}
        <GateNote4 gate={gate} msg={config?.msg} />
        {halt && halt.kind === 'later' ? box('warn', 'v3x-later', (
          <>
            <T>{halt.msg}</T>
            <T>{WX.mark.keep}</T>
            <View className="flex-row flex-wrap gap-2">
              <Btn variant="primary" onPress={() => router.replace(homePath('v4') as Href)} testID="v3x-later-btn">{WX.mark.later}</Btn>
              {self}
            </View>
          </>
        )) : null}
        {halt && halt.kind === 'cool' ? box('warn', 'v3x-cool', (
          <>
            <T>{halt.msg}</T>
            <View className="flex-row flex-wrap items-center gap-2">
              <Btn variant="primary" onPress={queue.resume} disabled={m.cooling} testID="v3x-continue">{WX.mark.cont}</Btn>
              {m.cooling ? <T tone="sub" testID="v3x-cool-secs">{WX.mark.coolSecs(m.secsTo(halt.until || 0))}</T> : null}
              {self}
            </View>
          </>
        )) : null}
        {halt && halt.kind === 'retry' ? box('no', 'v3x-error', (
          <>
            <T>{halt.msg}</T>
            <View className="flex-row flex-wrap gap-2">
              <Btn variant="primary" onPress={queue.resume} testID="v3x-tryagain">{WX.mark.tryAgain}</Btn>
              {self}
            </View>
          </>
        )) : null}
        {halt && halt.kind === 'self' ? <T tone="warn" className="mt-3" testID="v3x-selfonly">{WX.mark.selfOnly(halt.msg)}</T> : null}
        {m.aiUsable && (m.queued || sending) && !halt ? (
          <View className="mt-3"><Btn onPress={queue.markMyself} testID="v3x-selfall">{WX.mark.selfAll}</Btn></View>
        ) : null}
        {memOnly ? <T tone="sub" className="mt-3">{WX.mark.memOnly}</T> : null}
      </Card>
      {qs.map((q, i) => (
        <MarkCard4 key={q.id} i={i} q={q} S={S} w={w} answer={m.answers ? m.answers[i] : null} aiUsable={m.aiUsable} cooling={m.cooling}
          setRun={setRun} />
      ))}
      <PaperAnalysis rows={m.rows} />
    </StepFrame>
  );
}
