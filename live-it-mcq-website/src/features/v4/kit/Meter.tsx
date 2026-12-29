import { View } from 'react-native';
import { cn } from '@/components/cn';
import { T } from './T';

const FILL = { blue: 'bg-blue', ok: 'bg-ok', no: 'bg-no', warn: 'bg-warn' } as const;

/* a labelled progress bar ("12/40 memorized"); value is a share 0..1 */
export function Meter({ value, label, valueText, hideValue, tone = 'blue', testID = 'v4-meter', className }: {
  value: number; label: string; valueText?: string; hideValue?: boolean; tone?: keyof typeof FILL; testID?: string; className?: string;
}) {
  const v = Math.max(0, Math.min(1, Number.isFinite(value) ? value : 0));
  const pct = Math.round(v * 100);
  return (
    <View className={cn('gap-1.5', className)} testID={testID}>
      <View className="flex-row items-baseline justify-between gap-3">
        <T v="label" tone="ink" className="flex-1">{label}</T>
        {hideValue ? null : <T v="label" b tone="sub">{valueText ?? `${pct}%`}</T>}
      </View>
      <View role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct}
        className="h-2 overflow-hidden rounded-full bg-line">
        <View className={cn('h-full rounded-full', FILL[tone])} style={{ width: `${pct}%` }} />
      </View>
    </View>
  );
}
