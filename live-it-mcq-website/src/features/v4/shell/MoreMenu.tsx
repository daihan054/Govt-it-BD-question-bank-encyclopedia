import { useRouter, type Href } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';
import { IconBtn } from '../kit/Btn';
import { COPY } from '../kit/copy';
import { ListGroup, ListRow } from '../kit/ListRow';
import { Sheet } from '../kit/Sheet';
import { T } from '../kit/T';
import { V4_PROFILE } from '@/lib/v4paths';
import { RankText } from '../rating/RankText';
import { RankLine, useAccountName, useRank } from './AccountBox';
import { useShell } from './useShell';

/* the phone top bar's ⋯: theme, settings and the account (sign in, or the rank and name with View profile and Logout) */
export function MoreMenu() {
  const s = useShell();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const then = (f: () => void) => () => { close(); setTimeout(f, 200); };
  const a = s.account;
  const rank = useRank();
  const name = useAccountName();
  return (
    <>
      <IconBtn icon="more" label={COPY.more} onPress={() => setOpen(true)} testID="v4-more" aria-haspopup="menu" />
      <Sheet visible={open} onClose={close} title={COPY.menu} testID="v4-more-sheet">
        <View role="menu" testID="acct-menu">
          <ListGroup>
            <ListRow icon={s.dark ? 'sun' : 'moon'} title={s.dark ? COPY.theme.light : COPY.theme.dark} chevron={false}
              onPress={() => { s.toggleTheme(); close(); }} testID="theme" />
            <ListRow icon="gear" title={COPY.settings} chevron={false} onPress={then(s.openSettings)} testID="gear" />
            {s.accountMode && !a.signedIn ? (
              <ListRow icon="me" title={COPY.signIn} chevron={false} onPress={then(() => { void s.signIn(); })} testID="login" />
            ) : null}
            {s.accountMode && a.signedIn ? (
              <ListRow icon={rank ? undefined : 'me'} testID="acct" meta={a.email && a.email !== name ? a.email : undefined}
                title={rank ? (
                  <View className="min-w-0">
                    <RankLine r={rank} />
                    <RankText rank={rank.rank.key} b numberOfLines={2} testID="acct-name">{name}</RankText>
                  </View>
                ) : name}
                onPress={then(() => router.push(V4_PROFILE as Href))}
                label={rank ? `${COPY.viewProfile}: ${rank.rank.name} ${name}, ${rank.rating}` : COPY.viewProfile} />
            ) : null}
            {s.accountMode && a.signedIn ? (
              <ListRow icon="logout" title={COPY.signOut} chevron={false} onPress={then(() => { void s.signOut(); })} testID="acct-out" />
            ) : null}
          </ListGroup>
          {!s.accountMode ? <T v="caption" tone="sub" className="mt-2">{COPY.site}</T> : null}
        </View>
      </Sheet>
    </>
  );
}
