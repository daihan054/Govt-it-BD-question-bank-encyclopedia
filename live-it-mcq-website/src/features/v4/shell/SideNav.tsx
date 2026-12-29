import { Link, type Href } from 'expo-router';
import type { ReactNode } from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { IconBtn } from '../kit/Btn';
import { COPY } from '../kit/copy';
import { Icon, type IconName } from '../kit/Icon';
import { StatusBadge } from '../kit/StatusBadge';
import { T } from '../kit/T';
import { BAR } from '../kit/tokens';
import { cn } from '@/components/cn';
import type { Tick } from '@/lib/wcover';
import {
  V4_ADMIN, V4_COURSE, V4_HANDNOTES, V4_HOME, V4_MCQ, V4_PROFILE, V4_RESULTS, V4_SEARCH, V4_SUGGESTIONS, V4_VIVA, V4_WEAK_MCQ, V4_WEAK_W,
  V4_WRITTEN, v4McqCare, v4McqJobs, v4McqRead, v4WCare, v4WJobs, v4WRead, V4_LIBRARY,
} from '@/lib/v4paths';
import { AccountBox } from './AccountBox';
import { WithTicks, type SectionTicks } from './ticks';
import { useShell } from './useShell';

const startsAt = (path: string, href: string): boolean => path === href || path.startsWith(href + '/');

function Item({ href, label, path, icon, tick, testID, exact }: {
  href: string; label: string; path: string; icon?: IconName; tick?: Tick; testID: string; exact?: boolean;
}) {
  const on = exact ? path === href : startsAt(path, href.split('?')[0]);
  return (
    <Link href={href as Href} asChild>
      <Pressable role="link" testID={testID} {...(on ? { 'aria-current': 'page' } as object : {})}
        className={cn('min-h-[44px] flex-row items-center gap-3 rounded-lg px-3 web:cursor-pointer', on ? 'border-l-[3px] border-blue bg-soft' : 'hover:bg-soft')}>
        {icon ? <Icon name={icon} size={20} tone={on ? 'blue' : 'sub'} /> : <View style={{ width: 20 }} />}
        <T v="label" b={on} tone="ink" numberOfLines={1} className="flex-1">{label}</T>
        {tick && (tick.done || tick.progress) ? <StatusBadge size="sm" done={tick.done} progress={tick.progress} showPct={false} testID={`${testID}-status`} /> : null}
      </Pressable>
    </Link>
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

/* desktop: the 248 px left navigation with groups, section ticks, and the account / theme / settings footer */
export function SideNav({ path }: { path: string }) {
  const s = useShell();
  const groups = (t: SectionTicks) => (
    <>
      <Item href={V4_HOME} label={COPY.nav.home} path={path} icon="home" testID="v4-nav-home" exact />
      <Group label={COPY.nav.mcq}>
        <Item href={V4_MCQ} label={COPY.nav.mcq} path={path} icon="mcq" testID="v4-nav-mcq" exact />
        <Item href={v4McqCare()} label={COPY.nav.care} path={path} testID="v4-nav-mcq-care" tick={t.mcq.care} />
        <Item href={v4McqRead()} label={COPY.nav.read} path={path} testID="v4-nav-mcq-read" tick={t.mcq.read} />
        <Item href={v4McqJobs()} label={COPY.nav.jobs} path={path} testID="v4-nav-mcq-jobs" />
        <Item href={V4_WEAK_MCQ} label={COPY.nav.weak} path={path} testID="v4-nav-mcq-weak" />
      </Group>
      <Group label={COPY.nav.written}>
        <Item href={V4_WRITTEN} label={COPY.nav.written} path={path} icon="written" testID="v4-nav-written" exact />
        <Item href={v4WCare()} label={COPY.nav.care} path={path} testID="v4-nav-w-care" tick={t.written.care} />
        <Item href={v4WRead()} label={COPY.nav.read} path={path} testID="v4-nav-w-read" tick={t.written.read} />
        <Item href={v4WJobs()} label={COPY.nav.jobs} path={path} testID="v4-nav-w-jobs" />
        <Item href={V4_WEAK_W} label={COPY.nav.weak} path={path} testID="v4-nav-w-weak" />
      </Group>
      <Group label={COPY.nav.library}>
        <Item href={V4_LIBRARY} label={COPY.nav.library} path={path} icon="library" testID="v4-nav-library" exact />
        <Item href={V4_HANDNOTES} label={COPY.nav.handnotes} path={path} testID="v4-nav-handnotes" />
        <Item href={V4_SUGGESTIONS} label={COPY.nav.suggestions} path={path} testID="v4-nav-suggestions" />
        <Item href={V4_VIVA} label={COPY.nav.viva} path={path} testID="v4-nav-viva" />
        {s.course ? <Item href={V4_COURSE} label={COPY.nav.course} path={path} icon="course" testID="v4-nav-course" /> : null}
      </Group>
      <View className="mt-4 gap-0.5">
        <Item href={V4_SEARCH} label={COPY.nav.search} path={path} icon="search" testID="v4-nav-search" />
        <Item href={V4_RESULTS} label={COPY.nav.history} path={path} icon="history" testID="v4-nav-history" />
        <Item href={V4_PROFILE} label={COPY.nav.profile} path={path} icon="me" testID="v4-nav-profile" />
        {s.admin ? <Item href={V4_ADMIN} label={COPY.nav.admin} path={path} icon="admin" testID="v4-nav-admin" /> : null}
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
