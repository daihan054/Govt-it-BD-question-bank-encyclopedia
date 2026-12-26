import type { ReactNode } from 'react';
import { View, type ViewProps } from 'react-native';
import { cn } from './cn';
import { RowProvider } from './Txt';

export function Row({ between, className, children, gap = 'gap-2.5', ...rest }: ViewProps & {
  between?: boolean; className?: string; gap?: string; children?: ReactNode;
}) {
  return (
    <View className={cn('flex-row flex-wrap items-center', gap, between && 'justify-between', className)} {...rest}>
      <RowProvider value>{children}</RowProvider>
    </View>
  );
}
