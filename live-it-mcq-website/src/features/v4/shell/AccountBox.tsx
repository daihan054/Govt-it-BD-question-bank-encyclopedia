import { Link, type Href } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { Platform, Pressable, View } from 'react-native';
import { Btn } from '../kit/Btn';
import { COPY } from '../kit/copy';
import { Icon } from '../kit/Icon';
import { T } from '../kit/T';
import { ELEV } from '../kit/tokens';
import { cn } from '@/components/cn';
import { MSG } from '@/state/messages';
import { V4_PROFILE } from '@/lib/v4paths';
import type { Rating } from '@/lib/rating';
import { useSettings } from '@/state/store';
/* straight from their files, not the rating index: the shell is on every page and must not pull in the graph, the ladder
   and the hero */
import { RankIcon } from '../rating/RankIcon';
import { RankText } from '../rating/RankText';
import { useMyName, useRating } from '../rating/useRating';
import { useShell } from './useShell';

/* the user's rating once a rated exam or a memorized mark has counted; null before that (no rank is shown, not a row of zeros) */
export function useRank(): Rating | null {
  const r = useRating();
  return r?.started ? r : null;
}

/* the signed-in user's name: the one set in Profile, else the Google name, else the email */
export function useAccountName(): string {
  const a = useShell().account;
  const mine = useMyName();
  const set = useSettings().profileName;
  return set || a.name ? mine : a.email || COPY.account;
}

/* the rank's icon, its title and the rating, in the rank's colour; a long title wraps to a second line, never cut */
export function RankLine({ r }: { r: Rating }) {
  return (
    <View testID="acct-rank" className="w-full min-w-0 flex-row items-center gap-1.5">
      <RankIcon rank={r.rank.key} size={20} />
      <RankText rank={r.rank.key} v="caption" b numberOfLines={2} className="min-w-0 flex-1">{r.rank.name}</RankText>
      <RankText rank={r.rank.key} v="caption" b numberOfLines={1} className="flex-none" style={{ fontVariant: ['tabular-nums'] }}>{r.rating}</RankText>
    </View>
  );
}

/* desktop side navigation footer: "Sign in with Google" (under the rank, when there is one), or the rank over the
   signed-in name with a menu (View profile, Logout); static (Firebase) site only, as the v3 AccountMenu */
export function AccountBox() {
  const s = useShell();
  const [open, setOpen] = useState(false);
  const box = useRef<unknown>(null);
  const rank = useRank();
  const name = useAccountName();
  const a = s.account;
  useEffect(() => {
    if (!open || Platform.OS !== 'web') return;
    const onClick = (e: MouseEvent) => {
      const el = box.current as HTMLElement | null;
      if (el && !el.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('click', onClick);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('click', onClick); document.removeEventListener('keydown', onKey); };
  }, [open]);
  useEffect(() => setOpen(false), [a.signedIn]);
  if (!s.accountMode) return null;
  if (!a.signedIn) {
    const login = <Btn icon="me" full onPress={() => { void s.signIn(); }} testID="login">{MSG.signInButton}</Btn>;
    if (!rank) return login;
    return (
      <View className="gap-2">
        <Link href={V4_PROFILE as Href} asChild>
          <Pressable role="link" testID="acct-rank-link" className="min-h-[44px] justify-center rounded-lg px-3 py-1 hover:bg-soft web:cursor-pointer">
            <RankLine r={rank} />
          </Pressable>
        </Link>
        {login}
      </View>
    );
  }
  const mark = a.syncing ? '⏳ ' : a.ok === false ? '⚠️ ' : '';
  return (
    <View ref={box as never} className="relative z-20" testID="acct">
      <Pressable onPress={() => setOpen(v => !v)} role="button" testID="login" aria-haspopup="menu" aria-expanded={open}
        className="min-h-[44px] flex-row items-center gap-2 rounded-lg border border-line bg-card px-3 py-1.5 hover:bg-soft web:cursor-pointer">
        {rank ? (
          <View className="min-w-0 flex-1">
            <RankLine r={rank} />
            <RankText rank={rank.rank.key} v="label" b numberOfLines={1} testID="acct-name">{mark + name}</RankText>
          </View>
        ) : (
          <>
            <Icon name="me" size={20} tone="blue" />
            <T v="label" b numberOfLines={1} className="min-w-0 flex-1" testID="acct-name">{mark + name}</T>
          </>
        )}
        <Icon name="down" size={16} tone="sub" />
      </Pressable>
      {open && (
        <View role="menu" testID="acct-menu" className={cn('lm-pop absolute bottom-full left-0 right-0 mb-1.5 rounded-xl border border-line bg-raised p-1.5', ELEV.e3)}>
          <Link href={V4_PROFILE as Href} asChild>
            <Pressable role="menuitem" onPress={() => setOpen(false)} className="min-h-[44px] justify-center rounded-lg px-3 hover:bg-soft web:cursor-pointer">
              <T>{COPY.viewProfile}</T>
            </Pressable>
          </Link>
          <Pressable role="menuitem" testID="acct-out" onPress={() => { setOpen(false); void s.signOut(); }}
            className="min-h-[44px] justify-center rounded-lg px-3 hover:bg-soft web:cursor-pointer">
            <T tone="no">{COPY.signOut}</T>
          </Pressable>
        </View>
      )}
    </View>
  );
}
