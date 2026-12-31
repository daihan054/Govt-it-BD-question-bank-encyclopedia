import { Platform, View } from 'react-native';
import { cn } from '@/components/cn';
import { Icon, T, useDesktop } from '../kit';

export interface FilterOption { value: string; label: string }

/* one filter as a dropdown: the browser's own <select> (on a phone it opens the system picker, and the keyboard and screen
   readers know it) in the site's look; a filter that is on is blue. testID is on the select itself */
export function FilterSelect({ label, options, value, onChange, testID }: {
  label: string; options: FilterOption[]; value: string; onChange: (v: string) => void; testID: string;
}) {
  const desk = useDesktop();
  const on = value !== '';
  return (
    <View className={cn('gap-1', desk ? 'w-[260px]' : 'min-w-[150px] flex-1')}>
      <T v="label" b tone="sub" aria-hidden>{label}</T>
      {Platform.OS === 'web' ? (
        <View className="justify-center">
          <select aria-label={label} data-testid={testID} value={value} onChange={e => onChange(e.target.value)}
            className={cn('h-[44px] w-full cursor-pointer appearance-none truncate rounded-lg border pl-3 pr-9 font-bn text-[1rem]',
              on ? 'border-blue bg-soft font-bold text-bluetext' : 'border-line bg-card text-ink hover:border-blue')}>
            {/* the open list is drawn by the browser: it takes these colours, not the select's blue */}
            {options.map(o => <option key={o.value || 'all'} value={o.value} className="bg-card font-normal text-ink">{o.label}</option>)}
          </select>
          <View className="absolute right-3 rotate-90" pointerEvents="none"><Icon name="chevron" size={16} tone={on ? 'blue' : 'sub'} /></View>
        </View>
      ) : null}
    </View>
  );
}
