import { useEffect, useState, type ReactNode } from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { cn } from '@/components/cn';
import { Btn } from '../kit/Btn';
import { COPY } from '../kit/copy';
import { Sheet } from '../kit/Sheet';
import { T } from '../kit/T';
import { BAR, ELEV, gutter, useLayout } from '../kit/tokens';
import type { ScrollRef } from './PageScroll';

/* the running exam's timer: tabular digits, red when low; announced once when it turns low */
export function TimerPill({ text, low, big, testID = 'timer' }: { text: string; low?: boolean; big?: boolean; testID?: string }) {
  const [said, setSaid] = useState('');
  useEffect(() => { setSaid(low ? COPY.exam.lowTime : ''); }, [low]);
  return (
    <View className={cn('flex-none flex-row items-center rounded-full border px-3', big ? 'min-h-[52px]' : 'min-h-[36px]',
      low ? 'border-no bg-nobg' : 'border-line bg-card')} accessibilityLabel={`${COPY.exam.timeLeft} ${text}`}>
      <T v={big ? 'display' : 'body'} b tone={low ? 'no' : 'ink'} testID={testID} style={{ fontVariant: ['tabular-nums'] }}>{text}</T>
      <View aria-live="assertive" style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', opacity: 0 }}><T>{said}</T></View>
    </View>
  );
}

/* the question navigator: 44 px cells, answered ones green, the current one outlined; press to jump */
export function NavGrid({ total, answered, current, onJump, testID = 'qnav' }: {
  total: number; answered: (i: number) => boolean; current?: number; onJump: (i: number) => void; testID?: string;
}) {
  return (
    <View className="flex-row flex-wrap gap-1.5" testID={testID} role="navigation" aria-label={COPY.exam.navigator}>
      {Array.from({ length: total }, (_, i) => {
        const a = answered(i);
        return (
          <Pressable key={i} onPress={() => onJump(i)} role="button" accessibilityLabel={COPY.exam.jump(i + 1)} testID={`${testID}-${i}`}
            {...(current === i ? { 'aria-current': 'true' } as object : {})}
            className={cn('h-11 w-11 items-center justify-center rounded-lg border web:cursor-pointer',
              a ? 'border-ok bg-okbg' : 'border-line bg-card hover:bg-soft', current === i && 'border-2 border-blue')}>
            <T v="label" b={a} tone={a ? 'ok' : 'ink'}>{String(i + 1)}</T>
          </Pressable>
        );
      })}
    </View>
  );
}

/* the navigator in a sheet (phones): a long exam scrolls inside the sheet instead of pushing it off the screen */
export function NavSheet({ visible, onClose, ...grid }: Parameters<typeof NavGrid>[0] & { visible: boolean; onClose: () => void }) {
  return (
    <Sheet visible={visible} onClose={onClose} title={COPY.exam.navigator} testID="v4-navsheet">
      <ScrollView style={{ maxHeight: '60vh' as never }} testID="v4-navsheet-scroll">
        <NavGrid {...grid} onJump={i => { onClose(); grid.onJump(i); }} />
      </ScrollView>
    </Sheet>
  );
}

/* the top bar's way out of a running exam: the ✕ with a visible "Cancel" beside it (an icon alone was easy to miss) */
export function CancelBtn({ onPress, disabled }: { onPress: () => void; disabled?: boolean }) {
  return (
    <Btn variant="ghost" icon="close" onPress={onPress} disabled={disabled} testID="cancel" accessibilityLabel={COPY.exam.cancel}
      className="px-2" style={{ alignSelf: 'center' }}>{COPY.exam.cancelShort}</Btn>
  );
}

/* the frame of a running exam (focus route: no tabs, no side navigation).
   Phone: a 52 px top bar (✕ Cancel, title, timer) and a 64 px bottom bar ("Questions 12/40" opens the navigator, Submit).
   Desktop: the grid width (1280 px) centred in the window: a sticky 300 px panel on the right (timer, the `side` content,
   Submit, Cancel exam), the questions fill the rest. Phone and tablet: one column, at most 720 px.
   The panel never grows past the window: the `side` content (the navigator) scrolls inside it, so Submit stays in view. */
export function ExamFrame({ title, timer, onCancel, answered, total, onOpenNav, onSubmit, submitLabel = COPY.exam.submit, submitDisabled,
  side, children, scrollRef }: {
  title: string; timer: { text: string; low?: boolean }; onCancel: () => void; answered: number; total: number; onOpenNav?: () => void;
  onSubmit: () => void; submitLabel?: string; submitDisabled?: boolean; side?: ReactNode; children: ReactNode;
  scrollRef?: ScrollRef;
}) {
  const layout = useLayout();
  const desk = layout === 'desktop';
  const head = (
    <View testID="exam-head" role="banner" style={{ height: BAR.examTop }}
      className={cn('z-10 flex-row items-center gap-2 border-b border-line bg-raised pl-1 pr-3', ELEV.e2)}>
      <CancelBtn onPress={onCancel} />
      <T v="titleS" b numberOfLines={1} className="flex-1">{title}</T>
      {!desk ? <TimerPill text={timer.text} low={timer.low} /> : null}
    </View>
  );
  if (desk) {
    return (
      <View className="flex-1" testID="v4-exam">
        {head}
        <ScrollView ref={scrollRef} className="flex-1">
          <View className="mx-auto w-full max-w-grid flex-row items-start gap-6 px-6 py-6">
            <View className="min-w-0 flex-1" role="main" nativeID="v4-main">{children}</View>
            <View style={{ position: 'sticky' as never, top: 24, width: 300, maxHeight: `calc(100vh - ${BAR.examTop + 48}px)` as never }}
              testID="v4-exam-panel" className={cn('gap-4 rounded-xl border border-line bg-raised p-4', ELEV.e1)}>
              <TimerPill text={timer.text} low={timer.low} big />
              <T v="label" tone="sub" testID="count">{COPY.exam.questions(answered, total)}</T>
              {side ? <ScrollView style={{ flexShrink: 1, minHeight: 0 }} testID="v4-exam-side">{side}</ScrollView> : null}
              <Btn variant="primary" size="lg" full onPress={onSubmit} disabled={submitDisabled} testID="submit">{submitLabel}</Btn>
              <Btn variant="danger" full icon="close" onPress={onCancel} testID="cancel-panel">{COPY.exam.cancel}</Btn>
            </View>
          </View>
        </ScrollView>
      </View>
    );
  }
  return (
    <View className="flex-1" testID="v4-exam">
      {head}
      <ScrollView ref={scrollRef} className="flex-1" keyboardShouldPersistTaps="handled">
        <View className={cn('mx-auto w-full max-w-[720px] pb-6 pt-4', gutter(layout))} role="main" nativeID="v4-main">{children}</View>
      </ScrollView>
      <View testID="v4-exam-bottom" style={{ height: BAR.examBottom }}
        className="flex-row items-center gap-3 border-t border-line bg-raised px-4 shadow-[0_-2px_10px_rgba(20,30,60,0.08)] dark:shadow-none">
        <Btn icon="grid" onPress={onOpenNav} testID="count" className="flex-1" full={false}>{COPY.exam.questions(answered, total)}</Btn>
        <Btn variant="primary" onPress={onSubmit} disabled={submitDisabled} testID="submit">{submitLabel}</Btn>
      </View>
    </View>
  );
}
