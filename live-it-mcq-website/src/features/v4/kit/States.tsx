import type { ReactNode } from 'react';
import { View } from 'react-native';
import { Skeleton, SkeletonCard, SkeletonText } from '@/components/Skeleton';
import { Btn } from './Btn';
import { COPY } from './copy';
import { Icon, type IconName } from './Icon';
import { T } from './T';

/* nothing to show (not an error) */
export function EmptyState({ title = COPY.empty, note, action, icon = 'info', testID = 'v4-empty' }: {
  title?: string; note?: ReactNode; action?: ReactNode; icon?: IconName; testID?: string;
}) {
  return (
    <View testID={testID} className="items-center gap-2 rounded-xl border border-dashed border-line px-4 py-8">
      <Icon name={icon} size={28} tone="sub" />
      <T v="titleS" b className="text-center">{title}</T>
      {note ? typeof note === 'string' ? <T tone="sub" className="text-center">{note}</T> : note : null}
      {action}
    </View>
  );
}

/* a failed load, with a retry (pass query.refetch) */
export function ErrorState({ title = COPY.error.title, note = COPY.error.note, onRetry, testID = 'v4-error' }: {
  title?: string; note?: string; onRetry?: () => void; testID?: string;
}) {
  return (
    <View testID={testID} role="alert" className="items-center gap-2 rounded-xl border border-no bg-nobg px-4 py-6">
      <Icon name="alert" size={28} tone="no" />
      <T v="titleS" b tone="no" className="text-center">{title}</T>
      <T tone="ink" className="text-center">{note}</T>
      {onRetry ? <Btn onPress={onRetry} testID={`${testID}-retry`}>{COPY.error.retry}</Btn> : null}
    </View>
  );
}

/* loading placeholders */
export function SkeletonRows({ rows = 6 }: { rows?: number }) {
  return (
    <View accessibilityLabel={COPY.loading} testID="v4-skeleton" className="overflow-hidden rounded-xl border border-line bg-card">
      {Array.from({ length: rows }, (_, i) => (
        <View key={i} className={`min-h-[56px] flex-row items-center gap-3 px-4 ${i ? 'border-t border-line' : ''}`}>
          <View className="flex-1 gap-1.5"><Skeleton width={`${55 + ((i * 13) % 35)}%`} height={14} /><Skeleton width="30%" height={10} /></View>
          <Skeleton width={28} height={28} radius={14} />
        </View>
      ))}
    </View>
  );
}

export function SkeletonPage() {
  return (
    <View accessibilityLabel={COPY.loading} testID="v4-skeleton" className="gap-3">
      <Skeleton width="55%" height={24} />
      <SkeletonText lines={4} />
    </View>
  );
}

export { Skeleton, SkeletonCard, SkeletonText };
