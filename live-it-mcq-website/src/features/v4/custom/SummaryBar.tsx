import { View } from 'react-native';
import { Btn, Card, StickyActionBar, T, useLayout } from '../kit';
import { CX } from './copy';

export type SummaryBarProps = {
  kind: 'mcq' | 'written'; count: number; subjects: number; minutes: number; disabled: boolean; reason?: string; onStart: () => void;
};

/* the reason line: always mounted (role status, aria-live polite) so a screen reader hears it appear and go; it shows
   text only while the Start button cannot be pressed */
function Reason({ text }: { text: string }) {
  return (
    <View role="status" aria-live="polite" testID="cx-reason">
      {text ? <T v="caption" tone="warn" b>{text}</T> : null}
    </View>
  );
}

/* Step 3: one line CX.summary (testID cx-summary) and the Start button (cx-start, disabled with the reason CX.pickFirst /
   CX.loading shown when it cannot start); sticky at the bottom on phone (StickyActionBar), a card at the end of the
   page on tablet and desktop (on desktop Start sits at its right); the time note CX.timeNote[kind] under it. Each layout
   renders cx-summary and cx-start exactly once. */
export function SummaryBar({ kind, count, subjects, minutes, disabled, reason, onStart }: SummaryBarProps) {
  const layout = useLayout();
  const why = disabled ? (reason || CX.pickFirst) : '';
  const summary = subjects > 0 ? CX.summary(count, subjects, minutes) : CX.none;
  const start = (
    <Btn variant="primary" size="lg" testID="cx-start" disabled={disabled}
      onPress={disabled ? undefined : onStart} accessibilityLabel={disabled ? `${CX.start}. ${why}` : CX.start}
      {...({ 'aria-disabled': disabled } as object)}>
      {CX.start}
    </Btn>
  );
  if (layout === 'phone') {
    return (
      <StickyActionBar>
        <View className="min-w-0 flex-1 gap-0.5">
          <T v="body" b numberOfLines={2} testID="cx-summary">{summary}</T>
          <Reason text={why} />
        </View>
        {start}
      </StickyActionBar>
    );
  }
  if (layout === 'desktop') {
    return (
      <Card testID="cx-bar" className="my-3 flex-row items-center gap-6">
        <View className="min-w-0 flex-1 gap-1.5">
          <T v="titleS" b testID="cx-summary">{summary}</T>
          <Reason text={why} />
          <T v="caption" tone="sub">{CX.timeNote[kind]}</T>
        </View>
        {start}
      </Card>
    );
  }
  return (
    <Card testID="cx-bar" className="my-3 gap-3">
      <T v="titleS" b testID="cx-summary">{summary}</T>
      <Reason text={why} />
      <T v="caption" tone="sub">{CX.timeNote[kind]}</T>
      {start}
    </Card>
  );
}
