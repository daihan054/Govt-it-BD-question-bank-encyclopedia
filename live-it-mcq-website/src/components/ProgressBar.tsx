import { useEffect, useState } from 'react';
import { View } from 'react-native';
import { cn } from './cn';

export function ProgressBar({ value, className, fill = 'bg-blue', thin, testID = 'meter' }: {
  value: number; className?: string; fill?: string; thin?: boolean; testID?: string;
}) {
  const pct = Math.max(0, Math.min(1, value || 0)) * 100;
  const [shown, setShown] = useState(0);
  useEffect(() => {
    const id = requestAnimationFrame(() => setShown(pct));
    return () => cancelAnimationFrame(id);
  }, [pct]);
  return (
    <View className={cn(thin ? 'h-[4px]' : 'h-[7px]', 'min-w-[80px] overflow-hidden rounded-[9px] bg-line', className)} testID={testID}
      role="progressbar" aria-valuenow={Math.round(pct)} aria-valuemin={0} aria-valuemax={100}>
      <View className={cn('h-full transition-[width] duration-500 ease-out', fill)} style={{ width: `${shown}%` }} testID={`${testID}-fill`} />
    </View>
  );
}
