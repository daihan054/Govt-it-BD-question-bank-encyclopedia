import { Pressable } from 'react-native';
import { cn } from '@/components/cn';
import { progressStore, useMemorized } from '@/state/store';
import { COPY } from './copy';
import { Icon } from './Icon';
import { T } from './T';
import { toast } from './Toast';

/* Reading mode's "Memorized" switch (the look of v3 MemoButton, the same behaviour): 44 px, role switch, green when on;
   the roll-ups follow through useMemorized() */
export function MemoToggle({ id, testID = 'memo', full, quiet }: { id: string; testID?: string; full?: boolean; quiet?: boolean }) {
  const on = useMemorized().has(id);
  const press = () => {
    void progressStore.getState().toggleMemo(id, !on);
    if (!quiet) toast(on ? COPY.memo.unmarked : COPY.memo.marked, 'ok');
  };
  return (
    <Pressable onPress={press} role="switch" aria-checked={on} accessibilityLabel={COPY.memo.label} testID={testID}
      className={cn('min-h-[44px] flex-row items-center justify-center gap-2 rounded-full border px-4 web:cursor-pointer',
        'transition-[transform,background-color] duration-100 active:scale-[0.98]', full ? 'w-full' : 'self-end',
        on ? 'border-ok bg-okbg' : 'border-line bg-card hover:border-ok')}>
      {on ? <Icon name="check" size={18} tone="ok" strokeWidth={3} /> : <Icon name="plus" size={18} tone="sub" />}
      <T v="label" b={on} tone={on ? 'ok' : 'sub'} testID={`${testID}-text`}>{on ? COPY.memo.on : COPY.memo.off}</T>
    </Pressable>
  );
}
