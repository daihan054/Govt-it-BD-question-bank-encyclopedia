import { View, type DimensionValue } from 'react-native';
import { cn } from './cn';
import { Grid } from './Grid';

export function Skeleton({ width = '100%', height = 14, radius = 6, className }: {
  width?: DimensionValue; height?: number; radius?: number; className?: string;
}) {
  return (
    <View accessibilityLabel="লোড হচ্ছে" className={cn('lm-pulse bg-line', className)}
      style={{ width, height, borderRadius: radius }} />
  );
}

export function SkeletonText({ lines = 3, className }: { lines?: number; className?: string }) {
  return (
    <View className={cn('gap-2', className)}>
      {Array.from({ length: lines }, (_, i) => <Skeleton key={i} width={i === lines - 1 ? '60%' : '100%'} />)}
    </View>
  );
}

export function SkeletonCard({ options = 4 }: { options?: number }) {
  return (
    <View className="mb-3 rounded-xl border border-line bg-card p-4" testID="skeleton-card">
      <View className="mb-3 flex-row items-center gap-2">
        <Skeleton width={70} height={16} />
        <Skeleton width={90} height={14} radius={99} />
      </View>
      <SkeletonText lines={2} />
      {Array.from({ length: options }, (_, i) => (
        <View key={i} className="mt-2 flex-row items-center gap-2.5 rounded-[10px] border border-line px-3 py-2">
          <Skeleton width={24} height={24} radius={12} />
          <Skeleton width={`${50 + ((i * 17) % 40)}%`} />
        </View>
      ))}
    </View>
  );
}

export function SkeletonTiles({ count = 6, min = 220 }: { count?: number; min?: number }) {
  return (
    <Grid min={min}>
      {Array.from({ length: count }, (_, i) => (
        <View key={i} className="gap-2 rounded-xl border border-line bg-card p-4">
          <Skeleton width="70%" height={18} />
          <Skeleton width="45%" height={12} />
        </View>
      ))}
    </Grid>
  );
}
