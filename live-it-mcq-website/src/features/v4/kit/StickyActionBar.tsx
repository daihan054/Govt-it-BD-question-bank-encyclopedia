import type { ReactNode } from 'react';
import { View } from 'react-native';
import { cn } from '@/components/cn';
import { useLayout } from './tokens';

/* the page's main action, kept in view at the bottom of the page on phones; on desktop it sits in the flow */
export function StickyActionBar({ children, testID = 'v4-sticky', className }: { children: ReactNode; testID?: string; className?: string }) {
  const phone = useLayout() !== 'desktop';
  return (
    <View testID={testID} style={phone ? { position: 'sticky' as never, bottom: 0, zIndex: 5 } : undefined}
      className={cn('flex-row items-center gap-3', phone ? '-mx-4 border-t border-line bg-raised px-4 py-2.5 shadow-[0_-2px_10px_rgba(20,30,60,0.08)] dark:shadow-none' : 'my-3', className)}>
      {children}
    </View>
  );
}
