import { Link, type Href } from 'expo-router';
import type { ReactNode } from 'react';
import { Pressable, Text, useWindowDimensions, View } from 'react-native';
import { Button } from '@/components/Button';
import { cn } from '@/components/cn';
import { RowProvider, Txt } from '@/components/Txt';
import { isFocusPath, TABS, tabOf, V2 } from './mode';

export const WIDE = 900;

function Logo({ compact }: { compact?: boolean }) {
  return (
    <Link href={V2 as Href} testID="v2-logo" className="font-bn text-[1.05rem] font-bold leading-[1.55] text-ink">
      <Text className="rounded-md bg-blue px-[7px] py-px text-white">IT</Text>{compact ? ' Live' : ' Live Exam Prep'}
      <Text className="text-[0.75rem] font-bold text-blue">  v2</Text>
    </Link>
  );
}

function SideItem({ href, icon, label, active, testID }: { href: string; icon: string; label: string; active: boolean; testID: string }) {
  return (
    <Link href={href as Href} asChild>
      <Pressable testID={testID} aria-current={active ? 'page' : undefined}
        className={cn('flex-row items-center gap-3 rounded-lg px-3 py-2.5', active ? 'bg-soft' : 'hover:bg-soft')}>
        <Text className="w-6 text-center text-[1.1rem]">{icon}</Text>
        <Txt b={active} tone={active ? 'text-blue' : 'text-ink'}>{label}</Txt>
      </Pressable>
    </Link>
  );
}

function TabItem({ href, icon, label, active, testID }: { href: string; icon: string; label: string; active: boolean; testID: string }) {
  return (
    <Link href={href as Href} asChild>
      <Pressable testID={testID} aria-current={active ? 'page' : undefined} className="flex-1 items-center gap-0.5 py-1.5">
        <View className={cn('rounded-full px-4 py-0.5', active && 'bg-soft')}>
          <Text className="text-center text-[1.15rem]">{icon}</Text>
        </View>
        <Txt size="text-[0.72rem]" b={active} tone={active ? 'text-blue' : 'text-mut'}>{label}</Txt>
      </Pressable>
    </Link>
  );
}

/* The new design's frame: a sidebar on wide screens, a slim header and bottom tabs on phones; a running exam keeps only
   the header so the exam's own bar has the bottom. */
export function V2Shell({ pathname, children, onToggleTheme, onOpenSettings, onLeave, account }: {
  pathname: string; children: ReactNode; onToggleTheme: () => void; onOpenSettings: () => void; onLeave: () => void; account?: ReactNode;
}) {
  const wide = useWindowDimensions().width >= WIDE;
  const focus = isFocusPath(pathname);
  const tab = tabOf(pathname);

  if (wide && !focus) {
    return (
      <View testID="v2-shell" className="flex-1 flex-row">
        <View testID="v2-side" role="navigation" className="w-[232px] border-r border-line bg-card px-3 py-4">
          <View className="mb-4 px-2"><Logo /></View>
          <View className="gap-1">
            {TABS.map(t => <SideItem key={t.key} href={t.href} icon={t.icon} label={t.label} active={tab === t.key} testID={`v2-nav-${t.key}`} />)}
          </View>
          <View className="my-3 h-px bg-line" />
          <Pressable onPress={onOpenSettings} testID="v2-settings" className="flex-row items-center gap-3 rounded-lg px-3 py-2.5 hover:bg-soft">
            <Text className="w-6 text-center text-[1.1rem]">⚙️</Text><Txt>Settings</Txt>
          </Pressable>
          <Pressable onPress={onToggleTheme} testID="theme" accessibilityLabel="Dark mode" className="flex-row items-center gap-3 rounded-lg px-3 py-2.5 hover:bg-soft">
            <Text className="w-6 text-center text-[1.1rem]">◐</Text><Txt>Dark mode</Txt>
          </Pressable>
          {account ? <View className="mt-2 px-2"><RowProvider value>{account}</RowProvider></View> : null}
          <View className="flex-1" />
          <Pressable onPress={onLeave} testID="v2-classic" className="rounded-lg px-3 py-2.5 hover:bg-soft">
            <Txt size="text-[0.85rem]" tone="text-mut">← Classic site</Txt>
          </Pressable>
        </View>
        <View className="flex-1">{children}</View>
      </View>
    );
  }

  return (
    <View testID="v2-shell" className="flex-1">
      <View testID="v2-head" className="z-[5] flex-row items-center justify-between gap-2 border-b border-line bg-card px-3.5 py-2">
        <Logo compact />
        <View className="flex-row items-center gap-2">
          <RowProvider value>
            {account}
            <Button size="sm" onPress={onToggleTheme} accessibilityLabel="Dark mode" testID="theme">◐</Button>
            <Button size="sm" onPress={onOpenSettings} accessibilityLabel="Settings" testID="v2-settings">⚙</Button>
          </RowProvider>
        </View>
      </View>
      <View className="flex-1">{children}</View>
      {!focus && (
        <View testID="v2-tabs" role="navigation" className="flex-row border-t border-line bg-card pb-1">
          {TABS.map(t => <TabItem key={t.key} href={t.href} icon={t.icon} label={t.label} active={tab === t.key} testID={`v2-nav-${t.key}`} />)}
        </View>
      )}
    </View>
  );
}
