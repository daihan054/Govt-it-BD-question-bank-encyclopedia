import type { ReactNode } from 'react';
import { Platform, View } from 'react-native';
import { RowProvider, Txt } from './Txt';

const HEIGHT = 56;

/* A running exam's header, pinned to the top of the window (the site's top bar is hidden during an exam): the exam's
   title on the left and the timer on the right, so the time left is always in view while scrolling. */
export function ExamHeader({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <View style={{ height: HEIGHT }} />
      <View testID="exam-head" role="banner"
        className="flex-row items-center justify-between gap-3 border-b border-line bg-card px-4 shadow-[0_2px_10px_rgba(20,30,60,0.08)]"
        style={{ position: Platform.OS === 'web' ? ('fixed' as 'absolute') : 'absolute', left: 0, right: 0, top: 0, height: HEIGHT, zIndex: 7 }}>
        <Txt b numberOfLines={1} className="min-w-0 shrink" testID="exam-head-title">{title}</Txt>
        <View className="shrink-0 flex-row items-center gap-2">
          <RowProvider value>{children}</RowProvider>
        </View>
      </View>
    </>
  );
}
