import { View } from 'react-native';
import { cn } from '@/components/cn';
import { Card, T, Title } from '../../kit';
import { FH } from './copy';

/* how the schedule works: the steps, and the review gaps as a row of steps up to Mastered */
export function How({ className }: { className?: string }) {
  return (
    <Card tone="soft" className={cn('gap-3', className)} testID="flash-how" role="region" aria-label={FH.how}>
      <Title level={3}>{FH.how}</Title>
      <View className="flex-row flex-wrap items-center gap-1.5" role="img" aria-label={FH.ladderLabel}>
        {FH.ladder.map((l, i) => (
          <View key={l} className="flex-row items-center gap-1.5">
            {i ? <View className="h-[2px] w-2.5 bg-line" /> : null}
            <View className={cn('rounded-full border px-2.5 py-0.5', i === FH.ladder.length - 1 ? 'border-ok bg-okbg' : 'border-blue/40 bg-card')}>
              <T v="caption" b tone={i === FH.ladder.length - 1 ? 'ok' : 'blue'}>{l}</T>
            </View>
          </View>
        ))}
      </View>
      <View className="gap-2" role="list">
        {FH.howSteps.map((s, i) => (
          <View key={i} role="listitem" className="flex-row gap-2.5">
            <View className="mt-0.5 h-6 w-6 items-center justify-center rounded-full bg-blue" aria-hidden>
              <T v="caption" b tone="onfill">{String(i + 1)}</T>
            </View>
            <T v="label" className="min-w-0 flex-1">{s}</T>
          </View>
        ))}
      </View>
    </Card>
  );
}
