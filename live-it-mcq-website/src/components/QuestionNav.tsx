import { memo, type ReactNode } from 'react';
import { Platform, Pressable, ScrollView, View } from 'react-native';
import { cn } from './cn';
import { Txt } from './Txt';

const NavButton = memo(function NavButton({ i, done, onJump }: { i: number; done: boolean; onJump: (i: number) => void }) {
  return (
    <Pressable onPress={() => onJump(i)} role="button" testID={done ? 'nav-done' : 'nav-btn'}
      className={cn('min-w-[34px] rounded-lg border py-1 transition-colors duration-200 active:scale-95 web:cursor-pointer',
        done ? 'border-ok bg-okbg' : 'border-line bg-card')}>
      <Txt size="text-[0.85rem]" tone={done ? 'text-ok' : 'text-ink'} className="text-center">{i + 1}</Txt>
    </Pressable>
  );
});

export function QuestionNav({ count, done, onJump }: { count: number; done: (i: number) => boolean; onJump: (i: number) => void }) {
  return (
    <ScrollView style={{ maxHeight: 112, marginTop: 8 }} nestedScrollEnabled testID="qnav">
      <View className="flex-row flex-wrap gap-[5px]">
        {Array.from({ length: count }, (_, i) => <NavButton key={i} i={i} done={done(i)} onJump={onJump} />)}
      </View>
    </ScrollView>
  );
}

export function ExamBar({ children }: { children: ReactNode }) {
  return (
    <View testID="exbar" className={cn('z-[4] mb-1 mt-1.5 border-b border-line bg-bg py-2', Platform.OS === 'web' && 'sticky top-0')}>
      {children}
    </View>
  );
}
