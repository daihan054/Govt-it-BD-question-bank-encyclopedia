import { Platform, Pressable } from 'react-native';
import { Txt } from '@/components/Txt';

export type SelectOption = { value: string; label: string };

/* a plain <select> like the old page's; on native it steps through the options */
export function Select({ value, options, onChange, testID }: {
  value: string; options: SelectOption[]; onChange: (v: string) => void; testID?: string;
}) {
  if (Platform.OS === 'web') {
    return (
      <select value={value} onChange={e => onChange(e.target.value)} data-testid={testID}
        className="max-w-full rounded-lg border border-line bg-card px-2.5 py-1.5 font-bn text-[1rem] leading-[1.55] text-ink outline-none focus:border-blue">
        {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    );
  }
  const i = Math.max(0, options.findIndex(o => o.value === value));
  return (
    <Pressable testID={testID} onPress={() => onChange(options[(i + 1) % options.length].value)}
      className="rounded-lg border border-line bg-card px-2.5 py-1.5">
      <Txt>{options[i]?.label}</Txt>
    </Pressable>
  );
}
