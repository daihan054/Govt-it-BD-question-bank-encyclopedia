import type { FlashList as FlashListType, FlashListProps, FlashListRef, ListRenderItemInfo } from '@shopify/flash-list';
import { lazy, Suspense, type ReactElement, type ReactNode, type Ref } from 'react';
import { View } from 'react-native';
import { cn } from './cn';
import { Block, PAGE_X, PageFade, pageWidth } from './Page';
import { SkeletonCard } from './Skeleton';

const FlashList = lazy(() => import('./FlashListModule')) as unknown as typeof FlashListType;

export type ListPageProps<T> = Omit<FlashListProps<T>, 'renderItem' | 'ListHeaderComponent' | 'ListFooterComponent' | 'ListEmptyComponent'> & {
  renderItem: (info: ListRenderItemInfo<T>) => ReactElement | null;
  header?: ReactNode;
  footer?: ReactNode;
  empty?: ReactNode;
  wide?: boolean;
  listRef?: Ref<FlashListRef<T>>;
};

export function ListPage<T>({ renderItem, header, footer, empty, wide, listRef, ...rest }: ListPageProps<T>) {
  const frame = cn('w-full self-center', PAGE_X, pageWidth(wide));
  return (
    <PageFade fill>
      <Suspense fallback={<View className={cn(frame, 'pt-[18px]')}><Block>{header}</Block><SkeletonCard /></View>}>
      <FlashList
        ref={listRef}
        keyboardShouldPersistTaps="handled"
        {...rest}
        renderItem={info => <View className={frame}>{renderItem(info)}</View>}
        ListHeaderComponent={<View className={cn(frame, 'pt-[18px]')}><Block>{header}</Block></View>}
        ListFooterComponent={<View className={cn(frame, 'pb-[108px]')}><Block>{footer}</Block></View>}
        ListEmptyComponent={empty ? <View className={frame}><Block>{empty}</Block></View> : null}
      />
      </Suspense>
    </PageFade>
  );
}
