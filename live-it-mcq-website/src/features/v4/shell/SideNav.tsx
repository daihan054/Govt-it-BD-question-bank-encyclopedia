import { Link, type Href } from 'expo-router';
import { useEffect, useRef, type ReactNode } from 'react';
import { Platform, Pressable, ScrollView, View } from 'react-native';
import { IconBtn } from '../kit/Btn';
import { COPY } from '../kit/copy';
import { Icon, type IconName } from '../kit/Icon';
import { StatusBadge } from '../kit/StatusBadge';
import { T } from '../kit/T';
import { BAR } from '../kit/tokens';
import { cn } from '@/components/cn';
import { useDeck } from '@/features/flash/useDeck';
import type { Crumb } from '@/lib/crumbs';
import type { Tick } from '@/lib/wcover';
import {
  V4_ADMIN, V4_COURSE, V4_FLASH, V4_HANDNOTES, V4_HOME, V4_MCQ, V4_PROFILE, V4_RESULTS, V4_SEARCH, V4_SUGGESTIONS, V4_VIVA, V4_WEAK_MCQ, V4_WEAK_W,
  V4_WRITTEN, v4McqCare, v4McqJobs, v4McqRead, v4WCare, v4WJobs, v4WRead, V4_LIBRARY, V4_MCQ_CUSTOM, V4_W_CUSTOM,
} from '@/lib/v4paths';
import { AccountBox } from './AccountBox';
import { WithTicks, type SectionTicks } from './ticks';
import { useShell } from './useShell';

const startsAt = (path: string, href: string): boolean => path === href || path.startsWith(href + '/');
const bare = (href: string): string => href.split('?')[0];

/* the open branch under a navigation item, like a folder tree: one indented row per step of the path below the item
   (the page's own crumbs), each a link; the last row is the page itself. Ancestors show an open (down) chevron. */
function Tree({ trail }: { trail: Crumb[] }) {
  /* the page's row scrolls into view in the navigation (a deep branch can sit below the fold) */
  const here = useRef<unknown>(null);
  const page = trail[trail.length - 1]?.href;
  useEffect(() => {
    if (Platform.OS !== 'web') return;
    (here.current as HTMLElement | null)?.scrollIntoView?.({ block: 'nearest' });
  }, [page]);
  return (
    <View testID="v4-tree" className="ml-[21px] border-l border-line">
      {trail.map((c, i) => {
        const last = i === trail.length - 1;
        return (
          <Link key={c.href + i} href={c.href as Href} asChild>
            <Pressable ref={last ? (here as never) : undefined} role="link" testID="v4-tree-node" {...(last ? { 'aria-current': 'page' } as object : {})}
              style={{ paddingLeft: 4 + i * 12 }}
              className={cn('min-h-[44px] flex-row items-center gap-1.5 rounded-r-lg py-1.5 pr-2 web:cursor-pointer', last ? 'bg-soft' : 'hover:bg-soft')}>
              <View aria-hidden style={last ? undefined : { transform: [{ rotate: '90deg' }] }}>
                {last ? <View style={{ width: 14, height: 14, alignItems: 'center', justifyContent: 'center' }}><View className="h-1.5 w-1.5 rounded-full bg-blue" /></View>
                  : <Icon name="chevron" size={14} tone="sub" strokeWidth={2.25} />}
              </View>
              <T v="caption" b={last} tone={last ? 'blue' : 'ink'} numberOfLines={2} className="flex-1">{c.label}</T>
            </Pressable>
          </Link>
        );
      })}
    </View>
  );
}

function Item({ href, label, path, icon, tick, testID, exact, trail, badge }: {
  href: string; label: string; path: string; icon?: IconName; tick?: Tick; testID: string; exact?: boolean; trail?: Crumb[]; badge?: ReactNode;
}) {
  const open = !!trail?.length;
  const on = open || (exact ? path === href : startsAt(path, bare(href)));
  const row = (
    <Link href={href as Href} asChild>
      <Pressable role="link" testID={testID} {...(on ? { 'aria-current': open ? 'location' : 'page' } as object : {})}
        className={cn('min-h-[44px] flex-row items-center gap-3 rounded-lg px-3 web:cursor-pointer', on ? 'border-l-[3px] border-blue bg-soft' : 'hover:bg-soft')}>
        {icon ? <Icon name={icon} size={20} tone={on ? 'blue' : 'sub'} /> : <View style={{ width: 20 }} />}
        <T v="label" b={on} tone="ink" numberOfLines={1} className="flex-1">{label}</T>
        {tick && (tick.done || tick.progress) ? <StatusBadge size="sm" done={tick.done} progress={tick.progress} showPct={false} testID={`${testID}-status`} /> : null}
        {badge}
      </Pressable>
    </Link>
  );
  return open ? <View>{row}<Tree trail={trail!} /></View> : row;
}

/* the Flashcards item's count of cards due today; nothing while the deck loads or when none is due */
function DueBadge() {
  const due = useDeck().counts.due;
  if (!due) return null;
  return (
    <View role="img" aria-label={COPY.nav.due(due)} testID="v4-nav-flash-badge"
      className="min-w-[22px] flex-none items-center justify-center rounded-full bg-blue px-1.5 py-0.5">
      <T v="caption" b tone="onfill" aria-hidden>{due > 99 ? '99+' : due}</T>
    </View>
  );
}

function Group({ label, children }: { label: string; children: ReactNode }) {
  return (
    <View className="mt-4 gap-0.5">
      <T v="caption" b tone="sub" className="px-3 pb-1 uppercase tracking-wider">{label}</T>
      {children}
    </View>
  );
}

/* desktop: the 248 px left navigation: Exam History first, then Home, the groups, section ticks, and the account / theme / settings footer */
export function SideNav({ path, crumbs = [] }: { path: string; crumbs?: Crumb[] }) {
  const s = useShell();
  /* the deepest crumb that is a navigation item opens its branch: the crumbs after it become the tree under it */
  const hrefs = [V4_MCQ, v4McqCare(), v4McqRead(), v4McqJobs(), V4_MCQ_CUSTOM, V4_WEAK_MCQ, V4_FLASH, V4_WRITTEN, v4WCare(), v4WRead(), v4WJobs(), V4_W_CUSTOM, V4_WEAK_W,
    V4_LIBRARY, V4_HANDNOTES, V4_SUGGESTIONS, V4_VIVA, V4_COURSE, V4_SEARCH, V4_RESULTS, V4_PROFILE, V4_ADMIN].map(bare);
  let at = -1;
  crumbs.forEach((c, i) => { if (i > 0 && hrefs.includes(bare(c.href))) at = i; });
  const anchor = at > 0 ? bare(crumbs[at].href) : '';
  const trail = (href: string) => (bare(href) === anchor ? crumbs.slice(at + 1) : undefined);
  const groups = (t: SectionTicks) => (
    <>
      <View className="gap-0.5">
        <Item href={V4_RESULTS} trail={trail(V4_RESULTS)} label={COPY.nav.history} path={path} icon="history" testID="v4-nav-history" />
        <Item href={V4_HOME} label={COPY.nav.home} path={path} icon="home" testID="v4-nav-home" exact />
      </View>
      <Group label={COPY.nav.mcq}>
        <Item href={V4_MCQ} trail={trail(V4_MCQ)} label={COPY.nav.mcq} path={path} icon="mcq" testID="v4-nav-mcq" exact />
        <Item href={v4McqCare()} trail={trail(v4McqCare())} label={COPY.nav.care} path={path} testID="v4-nav-mcq-care" tick={t.mcq.care} />
        <Item href={v4McqRead()} trail={trail(v4McqRead())} label={COPY.nav.read} path={path} testID="v4-nav-mcq-read" tick={t.mcq.read} />
        <Item href={v4McqJobs()} trail={trail(v4McqJobs())} label={COPY.nav.jobs} path={path} testID="v4-nav-mcq-jobs" />
        <Item href={V4_MCQ_CUSTOM} trail={trail(V4_MCQ_CUSTOM)} label={COPY.nav.custom} path={path} testID="v4-nav-mcq-custom" />
        <Item href={V4_WEAK_MCQ} trail={trail(V4_WEAK_MCQ)} label={COPY.nav.weak} path={path} testID="v4-nav-mcq-weak" />
        <Item href={V4_FLASH} trail={trail(V4_FLASH)} label={COPY.nav.flash} path={path} testID="v4-nav-flash" badge={<DueBadge />} />
      </Group>
      <Group label={COPY.nav.written}>
        <Item href={V4_WRITTEN} trail={trail(V4_WRITTEN)} label={COPY.nav.written} path={path} icon="written" testID="v4-nav-written" exact />
        <Item href={v4WCare()} trail={trail(v4WCare())} label={COPY.nav.care} path={path} testID="v4-nav-w-care" tick={t.written.care} />
        <Item href={v4WRead()} trail={trail(v4WRead())} label={COPY.nav.read} path={path} testID="v4-nav-w-read" tick={t.written.read} />
        <Item href={v4WJobs()} trail={trail(v4WJobs())} label={COPY.nav.jobs} path={path} testID="v4-nav-w-jobs" />
        <Item href={V4_W_CUSTOM} trail={trail(V4_W_CUSTOM)} label={COPY.nav.custom} path={path} testID="v4-nav-w-custom" />
        <Item href={V4_WEAK_W} trail={trail(V4_WEAK_W)} label={COPY.nav.weak} path={path} testID="v4-nav-w-weak" />
      </Group>
      <Group label={COPY.nav.library}>
        <Item href={V4_LIBRARY} trail={trail(V4_LIBRARY)} label={COPY.nav.library} path={path} icon="library" testID="v4-nav-library" exact />
        <Item href={V4_HANDNOTES} trail={trail(V4_HANDNOTES)} label={COPY.nav.handnotes} path={path} testID="v4-nav-handnotes" />
        <Item href={V4_SUGGESTIONS} trail={trail(V4_SUGGESTIONS)} label={COPY.nav.suggestions} path={path} testID="v4-nav-suggestions" />
        <Item href={V4_VIVA} trail={trail(V4_VIVA)} label={COPY.nav.viva} path={path} testID="v4-nav-viva" />
        {s.course ? <Item href={V4_COURSE} trail={trail(V4_COURSE)} label={COPY.nav.course} path={path} icon="course" testID="v4-nav-course" /> : null}
      </Group>
      <View className="mt-4 gap-0.5">
        <Item href={V4_SEARCH} trail={trail(V4_SEARCH)} label={COPY.nav.search} path={path} icon="search" testID="v4-nav-search" />
        <Item href={V4_PROFILE} trail={trail(V4_PROFILE)} label={COPY.nav.profile} path={path} icon="me" testID="v4-nav-profile" />
        {s.admin ? <Item href={V4_ADMIN} trail={trail(V4_ADMIN)} label={COPY.nav.admin} path={path} icon="admin" testID="v4-nav-admin" /> : null}
      </View>
    </>
  );
  return (
    <View testID="top" style={{ width: BAR.side }} className="h-full flex-none border-r border-line bg-raised">
      <Link href={V4_HOME as Href} asChild>
        <Pressable role="link" testID="v4-brand" className="min-h-[52px] justify-center px-5 web:cursor-pointer">
          <T v="title" b tone="blue">{COPY.brand}</T>
        </Pressable>
      </Link>
      <ScrollView className="flex-1" contentContainerClassName="px-3 pb-4">
        <View role="navigation" aria-label={COPY.nav.main} testID="v4-sidenav">
          <WithTicks render={groups} />
        </View>
      </ScrollView>
      <View className="gap-2 border-t border-line p-3">
        <AccountBox />
        <View className="flex-row items-center gap-1">
          <IconBtn icon={s.dark ? 'sun' : 'moon'} label={s.dark ? COPY.theme.light : COPY.theme.dark} onPress={s.toggleTheme} testID="theme" />
          <IconBtn icon="gear" label={COPY.settings} onPress={s.openSettings} testID="gear" />
        </View>
      </View>
    </View>
  );
}
