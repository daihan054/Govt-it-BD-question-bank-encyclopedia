import { View } from 'react-native';
import { cn } from '@/components/cn';
import { Pill } from '@/components/Pill';
import { ProgressBar } from '@/components/ProgressBar';
import { Txt } from '@/components/Txt';
import type { Badge } from '@/lib/stats';

export function BadgeCard({ b }: { b: Badge }) {
  return (
    <View testID={b.done ? 'badge-got' : 'badge'}
      className={cn('items-center rounded-xl border bg-card p-3.5', b.done ? 'border-ok opacity-100' : 'border-line opacity-[0.72]')}>
      <Txt size="text-[1.8rem]" className="text-center">{b.ic}</Txt>
      <Txt b className="my-1 text-center">{b.name}</Txt>
      <Txt size="text-[0.9rem]" tone="text-mut" className="text-center leading-[1.55rem]" testID="badge-val">{b.val} / {b.need} {b.unit}</Txt>
      <ProgressBar value={b.pct / 100} className="mb-1.5 mt-2 w-full" />
      {b.done && <View className="min-h-[1.55rem] justify-center"><Pill tone="ok" className="self-center">অর্জিত ✓</Pill></View>}
    </View>
  );
}
