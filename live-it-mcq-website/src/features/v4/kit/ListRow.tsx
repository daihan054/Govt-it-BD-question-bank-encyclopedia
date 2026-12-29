import { Link, type Href } from 'expo-router';
import { Children, type ReactNode } from 'react';
import { Pressable, View } from 'react-native';
import { cn } from '@/components/cn';
import { Icon, type IconName } from './Icon';
import { StatusBadge, type StatusValue } from './StatusBadge';
import { T } from './T';

/* a whole-row link or button (at least 56 px): optional icon, title, meta line, status badge, chevron */
export function ListRow({ title, meta, href, onPress, status, right, icon, chevron = true, testID = 'v4-row', className, label }: {
  title: ReactNode; meta?: ReactNode; href?: string; onPress?: () => void; status?: StatusValue | null; right?: ReactNode;
  icon?: IconName; chevron?: boolean; testID?: string; className?: string; label?: string;
}) {
  const body = (
    <Pressable onPress={onPress} role={href ? 'link' : 'button'} testID={testID} {...(label ? { accessibilityLabel: label } : {})}
      className={cn('min-h-[56px] flex-row items-center gap-3 px-4 py-2.5 hover:bg-soft active:bg-soft web:cursor-pointer', className)}>
      {icon ? <Icon name={icon} tone="blue" /> : null}
      <View className="min-w-0 flex-1 gap-0.5">
        {typeof title === 'string' ? <T v="body" b numberOfLines={2}>{title}</T> : title}
        {meta === undefined || meta === null ? null : typeof meta === 'string' ? <T v="caption" tone="sub">{meta}</T> : meta}
      </View>
      {right}
      {status ? <StatusBadge {...status} testID={`${testID}-status`} /> : null}
      {chevron ? <Icon name="chevron" size={18} tone="sub" /> : null}
    </Pressable>
  );
  return href ? <Link href={href as Href} asChild>{body}</Link> : body;
}

/* a group of rows in one card, separated by hairlines */
export function ListGroup({ children, className, testID }: { children: ReactNode; className?: string; testID?: string }) {
  return (
    <View testID={testID} className={cn('overflow-hidden rounded-xl border border-line bg-card', className)}>
      {Children.toArray(children).map((c, i) => (i ? <View key={i} className="border-t border-line">{c}</View> : c))}
    </View>
  );
}
