import { TextInput, View } from 'react-native';
import { cn } from '@/components/cn';
import { IconBtn } from './Btn';
import { COPY } from './copy';
import { Icon } from './Icon';

/* a search box with a clear button; 44 px high */
export function SearchField({ value, onChangeText, label, placeholder, onSubmit, testID = 'find', className, autoFocus }: {
  value: string; onChangeText: (s: string) => void; label: string; placeholder?: string; onSubmit?: () => void; testID?: string;
  className?: string; autoFocus?: boolean;
}) {
  return (
    <View className={cn('min-h-[44px] flex-row items-center rounded-lg border border-line bg-card pl-3', className)}>
      <Icon name="search" size={20} tone="sub" />
      <TextInput value={value} onChangeText={onChangeText} placeholder={placeholder ?? label} accessibilityLabel={label}
        onSubmitEditing={onSubmit} testID={testID} autoFocus={autoFocus} inputMode="search" enterKeyHint="search"
        placeholderTextColor="rgb(var(--sub))"
        className="min-h-[44px] min-w-0 flex-1 px-2.5 font-bn text-[16px] text-ink outline-none" />
      {value ? <IconBtn icon="close" label={COPY.search.clear} onPress={() => onChangeText('')} tone="sub" testID={`${testID}-clear`} /> : null}
    </View>
  );
}
