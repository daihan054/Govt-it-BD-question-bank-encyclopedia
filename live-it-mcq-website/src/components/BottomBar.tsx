import type { ReactNode } from 'react';
import { Platform, View } from 'react-native';
import { cn } from './cn';
import { RowProvider, Txt } from './Txt';

export function BottomBar({ children }: { children: ReactNode }) {
  return (
    <View testID="bar" className="lm-slide-up flex-row flex-wrap items-center justify-center gap-7 border-t border-line bg-card px-4 py-2.5"
      style={{ position: Platform.OS === 'web' ? ('fixed' as 'absolute') : 'absolute', left: 0, right: 0, bottom: 0, zIndex: 6 }}>
      <RowProvider value>{children}</RowProvider>
    </View>
  );
}

export function Timer({ children, low }: { children: ReactNode; low?: boolean }) {
  return (
    <Txt b size="text-[1.3rem]" tone={low ? 'text-no' : 'text-ink'} testID="timer"
      className={cn('[font-variant-numeric:tabular-nums] transition-colors duration-300')} style={{ fontVariant: ['tabular-nums'] }}>
      {children}
    </Txt>
  );
}
