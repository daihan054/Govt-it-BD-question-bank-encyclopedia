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
import { useShell } from './useShell';

/* desktop side navigation footer: "Sign in with Google", or the signed-in name with a menu (View profile, Logout);
   static (Firebase) site only, as the v3 AccountMenu */
export function AccountBox() {
  const s = useShell();
  const [open, setOpen] = useState(false);
  const box = useRef<unknown>(null);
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
  if (!a.signedIn) return <Btn icon="me" full onPress={() => { void s.signIn(); }} testID="login">{MSG.signInButton}</Btn>;
  const mark = a.syncing ? '⏳ ' : a.ok === false ? '⚠️ ' : '';
  return (
    <View ref={box as never} className="relative z-20" testID="acct">
      <Pressable onPress={() => setOpen(v => !v)} role="button" testID="login" aria-haspopup="menu" aria-expanded={open}
        className="min-h-[44px] flex-row items-center gap-2 rounded-lg border border-line bg-card px-3 hover:bg-soft web:cursor-pointer">
        <Icon name="me" size={20} tone="blue" />
        <T v="label" b numberOfLines={1} className="flex-1" testID="acct-name">{mark + (a.name || a.email || COPY.account)}</T>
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
