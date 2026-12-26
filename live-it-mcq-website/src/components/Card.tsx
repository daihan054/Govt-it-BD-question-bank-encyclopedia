import type { ReactNode } from 'react';
import { View, type ViewProps } from 'react-native';
import { Button } from './Button';
import { cn } from './cn';
import { Txt } from './Txt';

export function Card({ className, children, ...rest }: ViewProps & { className?: string; children?: ReactNode }) {
  return <View className={cn('mb-3 rounded-xl border border-line bg-card p-4', className)} testID="card" {...rest}>{children}</View>;
}

export function ScopeHistory({ count, onDelete, label = 'এখানকার exam history মুছুন' }: {
  count: number; onDelete: () => void; label?: string;
}) {
  if (!count) return null;
  return (
    <View className="mb-2.5 flex-row flex-wrap items-center justify-between gap-2.5 rounded-xl border border-ok bg-okbg px-3.5 py-2.5" testID="scopehist">
      <Txt tone="text-ok">✓ এখানে {count} বার পরীক্ষা দিয়েছেন</Txt>
      <Button variant="danger" onPress={onDelete} className="bg-card">{label}</Button>
    </View>
  );
}
