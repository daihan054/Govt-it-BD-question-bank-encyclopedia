import { ScrollView, View } from 'react-native';
import { cn } from '@/components/cn';
import { Chip, T, useDesktop } from '../kit';

export interface FilterOption { value: string; label: string }

/* one filter: its name and a pill per choice. The pills wrap on desktop; on a phone they are one line that scrolls sideways */
export function FilterRow({ label, options, value, onChange, testID }: {
  label: string; options: FilterOption[]; value: string; onChange: (v: string) => void; testID: string;
}) {
  const desk = useDesktop();
  const pills = options.map(o => (
    <Chip key={o.value || 'all'} label={o.label} selected={o.value === value} onPress={() => onChange(o.value)} testID={`${testID}-${o.value || 'all'}`} />
  ));
  return (
    <View role="group" aria-label={label} testID={testID} className={cn(desk && 'flex-row items-start gap-3')}>
      <T v="label" b tone="sub" className={desk ? 'w-[88px] flex-none pt-3' : undefined}>{label}</T>
      {desk
        ? <View className="min-w-0 flex-1 flex-row flex-wrap gap-x-2">{pills}</View>
        : <ScrollView horizontal showsHorizontalScrollIndicator={false} className="max-w-full flex-none" contentContainerClassName="gap-x-2">{pills}</ScrollView>}
    </View>
  );
}
