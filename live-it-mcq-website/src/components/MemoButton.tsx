import { Pressable } from 'react-native';
import { cn } from './cn';
import { Txt } from './Txt';

/* Reading mode: the per-question "Memorized" switch. Off it is an outlined button, on it is a green "✓ Memorized"
   pill; pressing it again takes the mark back. */
export function MemoButton({ on, onPress, testID = 'memo' }: { on: boolean; onPress: () => void; testID?: string }) {
  return (
    <Pressable onPress={onPress} role="switch" aria-checked={on} accessibilityLabel="Memorized" testID={testID}
      className={cn('self-start rounded-full border px-3 py-1 transition-[transform,background-color] duration-100 active:scale-[0.97] web:cursor-pointer',
        on ? 'border-ok bg-okbg' : 'border-line bg-card hover:border-ok')}>
      <Txt size="text-[0.85rem]" b={on} tone={on ? 'text-ok' : 'text-mut'} testID={`${testID}-text`}>{on ? '✓ Memorized' : 'Mark as memorized'}</Txt>
    </Pressable>
  );
}
