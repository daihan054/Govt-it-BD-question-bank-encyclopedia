import type { ComponentProps, ReactNode } from 'react';
import { ScrollView, View } from 'react-native';
import { cn } from '@/components/cn';
import { gutter, useLayout, widthClass, type PageWidth } from '../kit/tokens';

export type ScrollRef = ComponentProps<typeof ScrollView>['ref'];

/* the page scroll container: centred content at the page width, the page gutter */
export function PageScroll({ children, width = 'read', testID = 'v4-page', scrollRef }: {
  children: ReactNode; width?: PageWidth; testID?: string; scrollRef?: ScrollRef;
}) {
  const layout = useLayout();
  return (
    <ScrollView ref={scrollRef} className="flex-1" keyboardShouldPersistTaps="handled" testID={testID}>
      <View className={cn('lm-fade mx-auto w-full pb-10 pt-4', gutter(layout), widthClass(width), layout === 'desktop' && 'pt-6')}>
        {children}
      </View>
    </ScrollView>
  );
}
