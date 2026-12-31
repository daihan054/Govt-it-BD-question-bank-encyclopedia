import { View } from 'react-native';
import { cn } from '@/components/cn';
import { Card, T, Title } from '../../kit';
import { FH } from './copy';
import { barHeight, weekLabels } from './model';

const FULL = 88;

/* the cards due on each of the next 7 days as bars (today includes the overdue ones), the count above each */
export function Forecast({ week, today }: { week: number[]; today: number }) {
  const labels = weekLabels(today, week.length, FH.today);
  const max = Math.max(0, ...week);
  const sum = week.reduce((a, b) => a + b, 0);
  return (
    <Card className="grow gap-3" testID="flash-forecast" role="region" aria-label={FH.forecast}>
      <View className="flex-row flex-wrap items-baseline justify-between gap-x-3">
        <Title level={3}>{FH.forecast}</Title>
        <T v="caption" tone="sub">{FH.week(sum)}</T>
      </View>
      <View className="mt-auto flex-row items-end gap-1.5">
        {week.map((n, i) => {
          const h = barHeight(n, max, FULL);
          return (
            <View key={i} testID={`flash-forecast-${i}`} role="img" aria-label={FH.bar(labels[i], n)}
              className="min-w-0 flex-1 items-center gap-1">
              <T v="caption" b tone={n ? (i ? 'ink' : 'blue') : 'sub'} className="tabular-nums">{String(n)}</T>
              <View className="w-full items-center justify-end" style={{ height: FULL }}>
                {h ? (
                  <View className={cn('w-full max-w-[40px] rounded-t-md', i ? 'bg-blue/40' : 'bg-blue')} style={{ height: h }} />
                ) : <View className="h-[2px] w-full max-w-[40px] rounded-full bg-line" />}
              </View>
              <T v="caption" b={!i} tone={i ? 'sub' : 'blue'} numberOfLines={1}>{labels[i]}</T>
            </View>
          );
        })}
      </View>
    </Card>
  );
}
