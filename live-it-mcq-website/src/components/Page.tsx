import type { ComponentProps, ReactNode } from 'react';
import { Platform, ScrollView, View, type ScrollViewProps } from 'react-native';
import { cn } from './cn';

export const PAGE_X = 'px-3.5';
export const pageWidth = (wide?: boolean) => (wide ? 'max-w-[1280px]' : 'max-w-page');

export function Block({ className, children }: { className?: string; children?: ReactNode }) {
  if (Platform.OS === 'web') return <div className={className}>{children}</div>;
  return <View className={className}>{children}</View>;
}

export function PageFade({ children, fill }: { children: ReactNode; fill?: boolean }) {
  return <View className={cn('lm-fade', fill && 'flex-1')}>{children}</View>;
}

export type PageProps = Omit<ScrollViewProps, 'children'> & {
  children?: ReactNode;
  wide?: boolean;
  scrollRef?: ComponentProps<typeof ScrollView>['ref'];
};

export function Page({ children, wide, scrollRef, ...rest }: PageProps) {
  return (
    <ScrollView ref={scrollRef} className="flex-1" keyboardShouldPersistTaps="handled" {...rest}>
      <PageFade>
        <Block className={cn('lm-page mx-auto w-full pb-[108px] pt-[18px]', PAGE_X, pageWidth(wide))}>{children}</Block>
      </PageFade>
    </ScrollView>
  );
}
