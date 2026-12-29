import { Link, type Href } from 'expo-router';
import { Pressable, View } from 'react-native';
import { IconBtn } from '../kit/Btn';
import { COPY } from '../kit/copy';
import { T } from '../kit/T';
import { BAR, ELEV } from '../kit/tokens';
import { cn } from '@/components/cn';
import { V4_HOME, V4_SEARCH } from '@/lib/v4paths';
import { MoreMenu } from './MoreMenu';

/* phone and tablet: a 52 px bar with Up (the parent crumb) or the brand on a tab root, the page title on one line,
   Search and ⋯ */
export function TopBar4({ title, up }: { title: string; up: string | null }) {
  return (
    <View testID="top" role="banner" style={{ height: BAR.top }}
      className={cn('z-10 flex-row items-center gap-1 border-b border-line bg-raised px-1', ELEV.e2)}>
      {up ? (
        <IconBtn icon="back" label={COPY.up} href={up} testID="v4-up" />
      ) : (
        <Link href={V4_HOME as Href} asChild>
          <Pressable role="link" testID="v4-brand" accessibilityLabel={COPY.nav.home} className="h-11 min-w-[44px] justify-center px-2 web:cursor-pointer">
            <T v="titleS" b tone="blue">{COPY.brand}</T>
          </Pressable>
        </Link>
      )}
      <T v="titleS" b numberOfLines={1} className="flex-1 px-1" testID="v4-title">{up ? title : ''}</T>
      <IconBtn icon="search" label={COPY.nav.search} href={V4_SEARCH} testID="v4-search" />
      <MoreMenu />
    </View>
  );
}
