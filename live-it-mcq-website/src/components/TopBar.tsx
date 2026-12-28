import { Link, type Href } from 'expo-router';
import type { ReactNode } from 'react';
import { Text, View } from 'react-native';
import { Button } from './Button';
import { RowProvider } from './Txt';

const LINKS: [Href, string][] = [
  ['/', 'Home'],
  ['/subjects', 'MCQ'],
  ['/written', 'Written'],
  ['/routine', 'Routine'],
  ['/course', 'Course'],
  ['/search', 'Search'],
  ['/results', 'Exam History'],
  ['/profile', 'Profile'],
];

/* showCourse: signed-in users and the local app (features/course/gate.ts); showAdmin: the site owner's /admin link */
export function TopBar({ onToggleTheme, onOpenSettings, account, hideProfile, showCourse, showAdmin }: {
  onToggleTheme: () => void; onOpenSettings?: () => void; account?: ReactNode; hideProfile?: boolean; showCourse?: boolean; showAdmin?: boolean;
}) {
  return (
    <View testID="top" className="z-[5] flex-row flex-wrap items-center justify-between gap-2 border-b border-line bg-card px-5 py-2.5">
      <Link href="/" testID="logo" className="font-bn text-[1.15rem] font-bold leading-[1.55] text-ink">
        <Text className="rounded-md bg-blue px-[7px] py-px text-white">IT</Text> Live Written &amp; MCQ Test
      </Link>
      <View className="shrink flex-row flex-wrap items-center gap-4" role="navigation">
        <RowProvider value>
          {LINKS.filter(([href]) => !(hideProfile && href === '/profile') && (showCourse || href !== '/course')).map(([href, label]) => (
            <Link key={String(href)} href={href} testID="navlink" className="font-bn text-[1rem] leading-[1.55] text-blue">{label}</Link>
          ))}
          {showAdmin && <Link href="/admin" testID="navlink" className="font-bn text-[1rem] leading-[1.55] text-blue">Admin</Link>}
          {account}
          <Button onPress={onToggleTheme} accessibilityLabel="Dark mode" testID="theme">◐</Button>
          {onOpenSettings && <Button onPress={onOpenSettings} accessibilityLabel="Settings" testID="gear">⚙</Button>}
        </RowProvider>
      </View>
    </View>
  );
}
