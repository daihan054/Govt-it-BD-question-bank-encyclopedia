import { Link } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { Platform, Pressable, View } from 'react-native';
import { Button } from '@/components/Button';
import { Txt } from '@/components/Txt';
import { MSG } from '@/state/messages';
import type { Account } from '@/state/sync/types';
import { signIn, signOut } from '@/state/useSync';

/* cloud.js's top-bar button: "Google দিয়ে Sign in", or the signed-in name with a menu */
export function AccountMenu({ account }: { account: Account }) {
  const [open, setOpen] = useState(false);
  const box = useRef<unknown>(null);

  useEffect(() => {
    if (!open || Platform.OS !== 'web') return;
    const onClick = (e: MouseEvent) => {
      const el = box.current as unknown as HTMLElement | null;
      if (el && !el.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('click', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('click', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  useEffect(() => setOpen(false), [account.signedIn]);

  if (!account.signedIn) return <Button onPress={signIn} testID="login">{MSG.signInButton}</Button>;

  const mark = account.syncing ? '⏳ ' : account.ok === false ? '⚠️ ' : '';
  const title = account.syncing ? undefined : account.ok === false ? MSG.cloudLoadFailedTitle : (account.email || '') + MSG.cloudSavingTitle;
  return (
    <View ref={box as never} className="relative z-20" testID="acct">
      <Button onPress={() => setOpen(v => !v)} testID="login" aria-haspopup="menu" aria-expanded={open}
        {...(title ? { title } as object : {})}>
        <View className="max-w-[190px] flex-row items-center gap-1.5">
          <Txt numberOfLines={1} testID="acct-name">{mark + (account.name || account.email || 'Account')}</Txt>
          <Txt size="text-[0.75rem]" tone="text-mut">▾</Txt>
        </View>
      </Button>
      {open && (
        <View role="menu" testID="acct-menu"
          className="lm-pop absolute right-0 top-full mt-1.5 min-w-[170px] rounded-[10px] border border-line bg-card p-1.5 shadow-[0_10px_28px_rgba(20,30,60,0.16)]">
          <Link href="/profile" asChild>
            <Pressable role="menuitem" onPress={() => setOpen(false)} className="rounded-[7px] px-3 py-2 hover:bg-soft">
              <Txt>View profile</Txt>
            </Pressable>
          </Link>
          <Pressable role="menuitem" testID="acct-out" onPress={() => { setOpen(false); signOut(); }} className="rounded-[7px] px-3 py-2 hover:bg-soft">
            <Txt tone="text-no">Logout</Txt>
          </Pressable>
        </View>
      )}
    </View>
  );
}
