import { Pressable, ScrollView, View } from 'react-native';
import { cn } from '@/components/cn';
import { T } from './T';

export interface SegOption<V extends string> {
  value: V;
  label: string;
  testID?: string;
}

/* a segmented control (sort, filters, MCQ / Written): one choice at a time, 44 px, scrolls sideways when it is wide */
export function Segmented<V extends string>({ options, value, onChange, label, testID = 'v4-seg', full }: {
  options: SegOption<V>[]; value: V; onChange: (v: V) => void; label: string; testID?: string; full?: boolean;
}) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerClassName={full ? 'flex-grow' : undefined}
      className="max-w-full flex-none">
      <View role="radiogroup" aria-label={label} testID={testID}
        className={cn('flex-row rounded-lg border border-line bg-soft p-0.5', full && 'flex-1')}>
        {options.map(o => {
          const on = o.value === value;
          return (
            <Pressable key={o.value} role="radio" aria-checked={on} onPress={() => onChange(o.value)} testID={o.testID ?? `${testID}-${o.value}`}
              className={cn('min-h-[44px] min-w-[44px] items-center justify-center rounded-md px-3.5 web:cursor-pointer', full && 'flex-1',
                on ? 'bg-card shadow-[0_1px_2px_rgba(20,30,60,0.12)]' : 'hover:bg-card/60')}>
              <T v="label" b={on} tone={on ? 'ink' : 'sub'} numberOfLines={1}>{o.label}</T>
            </Pressable>
          );
        })}
      </View>
    </ScrollView>
  );
}
