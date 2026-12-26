import { createContext, useContext, type ReactNode } from 'react';
import { Platform, View } from 'react-native';
import { cn } from './cn';
import { RowProvider, Txt } from './Txt';

const web = Platform.OS === 'web';
const TodayContext = createContext(false);
const CELL = 'border-b border-line px-1.5 py-[7px] text-left';

export function Table({ children, className, testID = 'table' }: { children: ReactNode; className?: string; testID?: string }) {
  if (web) return <table className={cn('w-full border-collapse', className)} data-testid={testID}><tbody>{children}</tbody></table>;
  return <View className={cn('w-full', className)} testID={testID}>{children}</View>;
}

export function Tr({ children, today, testID }: { children: ReactNode; today?: boolean; testID?: string }) {
  const row = web
    ? <tr className={today ? 'bg-soft' : undefined} data-testid={testID}>{children}</tr>
    : <View className={cn('flex-row', today && 'bg-soft')} testID={testID}>{children}</View>;
  return <TodayContext.Provider value={!!today}>{row}</TodayContext.Provider>;
}

function wrap(children: ReactNode, bold?: boolean, muted?: boolean, today?: boolean) {
  if (typeof children === 'string' || typeof children === 'number') {
    return <Txt b={bold} semi={today && !bold} tone={muted ? 'text-mut' : 'text-ink'}>{children}</Txt>;
  }
  return children;
}

export function Td({ children, del, head, muted, bold, flex = 1, className, testID }: {
  children?: ReactNode; del?: boolean; head?: boolean; muted?: boolean; bold?: boolean; flex?: number; className?: string; testID?: string;
}) {
  const today = useContext(TodayContext);
  const content = <RowProvider value={false}>{wrap(children, bold || head, muted, today)}</RowProvider>;
  if (web) {
    const Tag = head ? 'th' : 'td';
    return <Tag className={cn(CELL, del && 'w-[1%] whitespace-nowrap text-right', className)} data-testid={testID}>
      {del ? <div className="flex justify-end">{content}</div> : content}
    </Tag>;
  }
  return <View className={cn(CELL, del ? 'items-end' : '', className)} style={{ flex: del ? 0 : flex }} testID={testID}>{content}</View>;
}
