import { useState, type ReactNode } from 'react';
import { Pressable, View } from 'react-native';
import { cn } from '@/components/cn';
import { Icon } from './Icon';
import { T } from './T';

/* a 44 px header that opens and closes its content (explanations, "Write & check", class lists) */
export function Disclosure({ title, children, open: openProp, onToggle, defaultOpen = false, right, testID = 'v4-disc', className, lazy = true }: {
  title: ReactNode; children?: ReactNode; open?: boolean; onToggle?: (open: boolean) => void; defaultOpen?: boolean; right?: ReactNode;
  testID?: string; className?: string; lazy?: boolean;
}) {
  const [own, setOwn] = useState(defaultOpen);
  const open = openProp ?? own;
  const toggle = () => {
    if (openProp === undefined) setOwn(!open);
    onToggle?.(!open);
  };
  return (
    <View className={cn('rounded-lg border border-line', className)} testID={testID}>
      <View className="flex-row items-center">
        <Pressable onPress={toggle} role="button" aria-expanded={open} testID={`${testID}-head`}
          className="min-h-[44px] flex-1 flex-row items-center gap-2 px-3 hover:bg-soft web:cursor-pointer">
          <View style={{ transform: [{ rotate: open ? '90deg' : '0deg' }] }}><Icon name="chevron" size={18} tone="blue" /></View>
          {typeof title === 'string' ? <T v="body" b tone="blue" className="flex-1">{title}</T> : title}
        </Pressable>
        {right}
      </View>
      {open || !lazy ? <View className={cn('px-3 pb-3', !open && 'hidden')} testID={`${testID}-body`}>{children}</View> : null}
    </View>
  );
}
