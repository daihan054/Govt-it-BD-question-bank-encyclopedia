import type { ComponentProps, ReactNode } from 'react';
import { Platform, Pressable, TextInput, View } from 'react-native';
import { cn } from './cn';
import { Txt } from './Txt';

export type InputProps = ComponentProps<typeof TextInput> & { className?: string; number?: boolean };

export function Input({ className, number, ...rest }: InputProps) {
  return (
    <TextInput placeholderTextColor="rgb(107,116,136)" inputMode={number ? 'decimal' : undefined}
      className={cn('max-w-full rounded-lg border border-line bg-card px-2.5 py-1.5 font-bn text-[1rem] leading-[1.55] text-ink outline-none focus:border-blue',
        number && 'w-[90px]', className)} {...rest} />
  );
}

export function TextArea({ className, rows = 5, ...rest }: InputProps & { rows?: number }) {
  return (
    <TextInput multiline numberOfLines={rows} textAlignVertical="top" placeholderTextColor="rgb(107,116,136)"
      className={cn('w-full rounded-lg border border-line bg-card p-2.5 font-bn text-[1rem] leading-[1.55] text-ink outline-none focus:border-blue', className)}
      style={{ minHeight: rows * 24.8 + 22 }} {...rest} />
  );
}

export function Check({ type = 'checkbox', checked, onChange, label, testID = 'check' }: {
  type?: 'checkbox' | 'radio'; checked: boolean; onChange: (v: boolean) => void; label?: ReactNode; testID?: string;
}) {
  const box = Platform.OS === 'web'
    ? <input type={type} checked={checked} readOnly tabIndex={-1} style={{ margin: 0, accentColor: 'rgb(var(--blue))', pointerEvents: 'none' }} />
    : <View className={cn('h-4 w-4 items-center justify-center border border-mut', type === 'radio' ? 'rounded-full' : 'rounded-sm', checked && 'border-blue bg-blue')} />;
  return (
    <Pressable onPress={() => onChange(type === 'radio' ? true : !checked)} role={type} aria-checked={checked} testID={testID}
      className="flex-row items-center gap-1.5 self-start web:cursor-pointer">
      {box}
      {typeof label === 'string' ? <Txt>{label}</Txt> : label}
    </Pressable>
  );
}
