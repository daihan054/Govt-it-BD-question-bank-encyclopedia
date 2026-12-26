import type { ReactNode } from 'react';
import { cn } from './cn';
import { Txt, useInRow } from './Txt';

export type PillTone = 'default' | 'warn' | 'ok';

export function Pill({ children, tone = 'default', className, testID = 'pill' }: {
  children: ReactNode; tone?: PillTone; className?: string; testID?: string;
}) {
  const inRow = useInRow();
  return (
    <Txt testID={testID} size="text-[0.78rem]"
      tone={tone === 'warn' ? 'text-warn' : tone === 'ok' ? 'text-ok' : 'text-mut'}
      className={cn('rounded-[99px] px-[9px] py-px', tone === 'ok' ? 'bg-okbg' : 'bg-soft', !inRow && 'self-start', className)}>
      {children}
    </Txt>
  );
}

export function Chip({ children, count, written, onPress, className, testID = 'chip' }: {
  children: ReactNode; count?: ReactNode; written?: boolean; onPress?: () => void; className?: string; testID?: string;
}) {
  const inRow = useInRow();
  return (
    <Txt testID={testID} onPress={onPress} size="text-[0.78rem]" tone={written ? 'text-ok' : 'text-blue'}
      className={cn(!inRow && "self-start", "mb-1 mr-1 rounded-lg border px-2 py-0.5 leading-[1.35] [overflow-wrap:anywhere] hover:border-blue",
        written ? 'border-transparent bg-okbg' : 'border-line bg-soft', onPress && 'web:cursor-pointer', className)}>
      {children}
      {count !== undefined && <Txt size="text-[0.65rem]" tone="text-mut" className="ml-[3px] leading-[1.35]">{' '}{count}</Txt>}
    </Txt>
  );
}
