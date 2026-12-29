import type { ReactNode } from 'react';
import { View, type ViewProps } from 'react-native';
import { cn } from '@/components/cn';
import { Title } from './T';
import { ELEV, useDesktop } from './tokens';

/* a card: 12 px radius, line border, e1 shadow in light mode only; padding 16 px (20 on desktop) */
export function Card({ className, children, tone = 'card', pad = true, ...rest }: ViewProps & {
  className?: string; children?: ReactNode; tone?: 'card' | 'ok' | 'warn' | 'no' | 'soft'; pad?: boolean;
}) {
  const desk = useDesktop();
  const box = tone === 'ok' ? 'border-ok bg-okbg' : tone === 'warn' ? 'border-warn bg-warnbg' : tone === 'no' ? 'border-no bg-nobg' : tone === 'soft' ? 'border-line bg-soft' : 'border-line bg-card';
  return <View className={cn('rounded-xl border', box, ELEV.e1, pad && (desk ? 'p-5' : 'p-4'), className)} {...rest}>{children}</View>;
}

/* a page section: a level-2 heading with an optional action on the right, then its content */
export function Section({ title, action, children, className, testID }: {
  title?: ReactNode; action?: ReactNode; children?: ReactNode; className?: string; testID?: string;
}) {
  return (
    <View className={cn('mb-6 gap-3', className)} testID={testID}>
      {title !== undefined || action ? (
        <View className="min-h-[44px] flex-row items-center justify-between gap-3">
          {title !== undefined ? <Title level={2} className="flex-1">{title}</Title> : <View />}
          {action}
        </View>
      ) : null}
      {children}
    </View>
  );
}
