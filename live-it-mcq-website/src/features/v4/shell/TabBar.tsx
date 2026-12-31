import { Link, type Href } from 'expo-router';
import { Pressable, View } from 'react-native';
import { COPY } from '../kit/copy';
import { Icon, type IconName } from '../kit/Icon';
import { T } from '../kit/T';
import { useDeck } from '@/features/flash/useDeck';
import { BAR } from '../kit/tokens';
import { V4_HOME, V4_LIBRARY, V4_MCQ, V4_PROFILE, V4_WRITTEN, type V4Tab } from '@/lib/v4paths';
import { WithTicks } from './ticks';

const TABS: [V4Tab, string, IconName][] = [
  ['home', V4_HOME, 'home'], ['mcq', V4_MCQ, 'mcq'], ['written', V4_WRITTEN, 'written'], ['library', V4_LIBRARY, 'library'], ['me', V4_PROFILE, 'me'],
];

/* phone and tablet: the bottom tab bar (56 px plus the safe area); a green dot on MCQ / Written when its Subject Care is done,
   and a blue dot on MCQ while Flashcards are due */
export function TabBar({ tab }: { tab: V4Tab }) {
  const due = useDeck().counts.due;
  return (
    <View role="navigation" aria-label={COPY.nav.main} testID="v4-tabbar"
      className="v4-tabs flex-row border-t border-line bg-raised shadow-[0_-2px_10px_rgba(20,30,60,0.08)] dark:shadow-none">
      <WithTicks render={t => TABS.map(([key, href, icon]) => {
        const on = key === tab;
        const done = key === 'mcq' ? t.mcq.care.done : key === 'written' ? t.written.care.done : false;
        return (
          <Link key={key} href={href as Href} asChild>
            <Pressable role="link" testID={`v4-tab-${key}`} {...(on ? { 'aria-current': 'page' } as object : {})}
              style={{ height: BAR.tabs }} className="flex-1 items-center justify-center gap-0.5 web:cursor-pointer">
              <View>
                <Icon name={icon} size={22} tone={on ? 'blue' : 'sub'} strokeWidth={on ? 2.4 : 2} />
                {done ? <View testID={`v4-tab-${key}-done`} aria-label={COPY.status.done}
                  className={`absolute -right-1.5 h-2.5 w-2.5 rounded-full border border-raised bg-ok ${key === 'mcq' && due ? '-bottom-0.5' : '-top-0.5'}`} /> : null}
                {key === 'mcq' && due ? <View role="img" testID="v4-tab-mcq-badge" aria-label={COPY.nav.flashDue(due)}
                  className="absolute -right-1.5 -top-0.5 h-2.5 w-2.5 rounded-full border border-raised bg-blue" /> : null}
              </View>
              <T v="caption" b={on} tone={on ? 'blue' : 'sub'}>{COPY.tabs[key]}</T>
            </Pressable>
          </Link>
        );
      })} />
    </View>
  );
}
