import { Link, type Href } from 'expo-router';
import type { ReactNode } from 'react';
import { Pressable, View } from 'react-native';
import { cn } from './cn';
import { Txt } from './Txt';

export function CourseItem({ title, note, href, onPress, on, done, testID = 'citem' }: {
  title: ReactNode; note?: ReactNode; href?: Href; onPress?: () => void; on?: boolean; done?: boolean; testID?: string;
}) {
  const body = (
    <Pressable onPress={onPress} testID={testID}
      className={cn('flex-row gap-2.5 border-t border-line px-3.5 py-2 hover:bg-soft web:cursor-pointer', on && 'bg-soft')}
      style={on ? { boxShadow: 'inset 3px 0 0 rgb(var(--blue))' } : undefined}>
      <View className={cn('mt-0.5 h-[18px] w-[18px] flex-none items-center justify-center rounded border-2', done ? 'border-ok bg-ok' : 'border-line')}>
        <Txt size="text-[0.72rem]" tone="text-white" className="leading-[14px]">{done ? '✓' : ''}</Txt>
      </View>
      <View className="min-w-0 flex-1">
        <Txt size="text-[0.86rem]">{title}</Txt>
        {note !== undefined && <Txt size="text-[0.72rem]" tone="text-mut">{note}</Txt>}
      </View>
    </Pressable>
  );
  return href ? <Link href={href} asChild>{body}</Link> : body;
}
