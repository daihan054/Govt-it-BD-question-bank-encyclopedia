import { useState, type ReactNode } from 'react';
import { Pressable, View } from 'react-native';
import { cn } from './cn';
import { RowProvider, Txt } from './Txt';

export function Details({ summary, children, defaultOpen, open: controlled, onToggle, boxed, className, testID = 'details' }: {
  summary: ReactNode; children?: ReactNode; defaultOpen?: boolean; open?: boolean; onToggle?: (open: boolean) => void;
  boxed?: boolean; className?: string; testID?: string;
}) {
  const [inner, setInner] = useState(!!defaultOpen);
  const open = controlled ?? inner;
  const toggle = () => { setInner(!open); onToggle?.(!open); };
  return (
    <View testID={testID} className={cn(boxed ? 'my-2 rounded-[10px] border border-line px-3 py-2' : 'mt-2.5', className)}>
      <Pressable onPress={toggle} role="button" aria-expanded={open} testID={`${testID}-summary`}
        className={cn('web:cursor-pointer', boxed ? 'flex-row flex-wrap items-center gap-2' : 'flex-row items-baseline py-1')}>
        {!boxed && <Txt semi size="text-[0.7rem]" className="mr-[6px] w-3">{open ? '▼' : '▶'}</Txt>}
        <RowProvider value={!!boxed}>
          {typeof summary === 'string' ? <Txt semi className={boxed ? undefined : 'flex-1'}>{summary}</Txt> : summary}
        </RowProvider>
      </Pressable>
      {open && <View className="lm-fade">{children}</View>}
    </View>
  );
}
