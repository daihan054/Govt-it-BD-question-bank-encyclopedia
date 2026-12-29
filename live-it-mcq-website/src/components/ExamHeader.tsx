import type { ReactNode } from 'react';
import { View } from 'react-native';
import { RowProvider, Txt } from './Txt';

/* A running exam's header under the site bar and the path: the exam's title on the left and the timer on the right.
   It sits outside the page's scroll view, so the time left stays in view while the questions scroll. */
export function ExamHeader({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <View testID="exam-head" role="banner"
        className="z-[4] min-h-[52px] flex-row items-center justify-between gap-3 border-b border-line bg-card px-4 py-1.5 shadow-[0_2px_10px_rgba(20,30,60,0.08)]">
        <Txt b numberOfLines={1} className="min-w-0 shrink" testID="exam-head-title">{title}</Txt>
        <View className="shrink-0 flex-row items-center gap-2">
          <RowProvider value>{children}</RowProvider>
        </View>
      </View>
    </>
  );
}
