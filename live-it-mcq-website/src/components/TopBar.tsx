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
/* links / logoHref / badge / onLeave: the /v3 bar (its own short link list, a "v3" badge and a way back to the classic site) */
export function TopBar({ onToggleTheme, onOpenSettings, account, hideProfile, showCourse, showAdmin, links, logoHref = '/', badge, onLeave }: {
  onToggleTheme: () => void; onOpenSettings?: () => void; account?: ReactNode; hideProfile?: boolean; showCourse?: boolean; showAdmin?: boolean;
  links?: [Href, string][]; logoHref?: Href; badge?: string; onLeave?: () => void;
}) {
  const shown = links ?? LINKS.filter(([href]) => !(hideProfile && href === '/profile') && (showCourse || href !== '/course'));
  return (
    <View testID="top" className="z-[5] flex-row flex-wrap items-center justify-between gap-2 border-b border-line bg-card px-5 py-2.5">
      <Link href={logoHref} testID="logo" className="font-bn text-[1.15rem] font-bold leading-[1.55] text-ink">
        <Text className="rounded-md bg-blue px-[7px] py-px text-white">IT</Text> Live Written &amp; MCQ Test
        {badge ? <Text testID="logo-badge" className="text-[0.75rem] font-bold text-blue">{'  ' + badge}</Text> : null}
      </Link>
      <View className="shrink flex-row flex-wrap items-center gap-4" role="navigation">
        <RowProvider value>
          {shown.map(([href, label]) => (
            <Link key={String(href)} href={href} testID="navlink" className="font-bn text-[1rem] leading-[1.55] text-blue">{label}</Link>
          ))}
          {showAdmin && !links && <Link href="/admin" testID="navlink" className="font-bn text-[1rem] leading-[1.55] text-blue">Admin</Link>}
          {account}
          <Button onPress={onToggleTheme} accessibilityLabel="Dark mode" testID="theme">◐</Button>
          {onOpenSettings && <Button onPress={onOpenSettings} accessibilityLabel="Settings" testID="gear">⚙</Button>}
          {onLeave && <Link href="/" onPress={e => { e.preventDefault(); onLeave(); }} testID="classic" className="font-bn text-[0.85rem] leading-[1.55] text-mut">Classic site</Link>}
        </RowProvider>
      </View>
    </View>
  );
}
