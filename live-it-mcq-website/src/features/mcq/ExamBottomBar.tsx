import type { ReactNode } from 'react';
import { Platform, View } from 'react-native';
import { RowProvider } from '@/components/Txt';

/* #bar of the old page: one row that does not wrap (the shared BottomBar wraps on narrow screens) */
export function ExamBottomBar({ children }: { children: ReactNode }) {
  return (
    <View testID="bar" className="lm-slide-up flex-row items-center justify-center gap-7 border-t border-line bg-card px-4 py-2.5"
      style={{ position: Platform.OS === 'web' ? ('fixed' as 'absolute') : 'absolute', left: 0, right: 0, bottom: 0, zIndex: 6 }}>
      <RowProvider value>{children}</RowProvider>
    </View>
  );
}
