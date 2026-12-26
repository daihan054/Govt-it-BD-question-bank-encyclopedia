import { Link, type Href } from 'expo-router';
import type { ReactNode } from 'react';
import { Pressable, View, type GestureResponderEvent } from 'react-native';
import { cn } from './cn';
import { ProgressBar } from './ProgressBar';
import { Txt } from './Txt';

export function CourseItem({ title, note, pct, href, onPress, onToggle, toggleLabel, on, done, testID = 'citem' }: {
  title: ReactNode; note?: ReactNode; pct?: number; href?: Href; onPress?: () => void; onToggle?: () => void; toggleLabel?: string;
  on?: boolean; done?: boolean; testID?: string;
}) {
  const box = (
    <View className={cn('h-[18px] w-[18px] flex-none items-center justify-center rounded border-2', done ? 'border-ok bg-ok' : 'border-line')}>
      <Txt size="text-[0.72rem]" tone="text-white" className="leading-[14px]">{done ? '✓' : ''}</Txt>
    </View>
  );
  const toggle = (e: GestureResponderEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onToggle?.();
  };
  const body = (
    <Pressable onPress={onPress} testID={testID}
      className={cn('flex-row gap-2.5 border-t border-line px-3.5 py-2 hover:bg-soft web:cursor-pointer', on && 'bg-soft')}
      style={on ? { boxShadow: 'inset 3px 0 0 rgb(var(--blue))' } : undefined}>
      {onToggle ? (
        <Pressable onPress={toggle} role="checkbox" aria-checked={!!done} aria-label={toggleLabel} testID="ccheck"
          className="-mx-[5px] -mb-[5px] -mt-[3px] h-7 w-7 flex-none items-center justify-center rounded hover:bg-blue/10 web:cursor-pointer">
          {box}
        </Pressable>
      ) : <View className="mt-0.5">{box}</View>}
      <View className="min-w-0 flex-1">
        <Txt size="text-[0.86rem]">{title}</Txt>
        {note !== undefined && pct !== undefined && <ProgressBar value={pct / 100} thin className="mb-1 mt-1.5" testID="cpart" />}
        {note !== undefined && <Txt size="text-[0.72rem]" tone="text-mut">{note}</Txt>}
      </View>
    </Pressable>
  );
  return href ? <Link href={href} asChild>{body}</Link> : body;
}
