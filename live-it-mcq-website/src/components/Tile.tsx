import { Link, type Href } from 'expo-router';
import { useRef, type ReactNode } from 'react';
import { Pressable, View } from 'react-native';
import { cn } from './cn';
import { Txt } from './Txt';

export function DoneBadge({ animate }: { animate?: boolean }) {
  return (
    <View pointerEvents="none" testID="tile-badge"
      className={cn('absolute right-2.5 top-2 h-[22px] w-[22px] items-center justify-center rounded-full bg-ok', animate && 'lm-pop')}>
      <Txt b size="text-[0.8rem]" tone="text-white" className="leading-[22px]">✓</Txt>
    </View>
  );
}

export type TileProps = {
  title: ReactNode;
  note?: ReactNode;
  href?: Href;
  onPress?: () => void;
  done?: boolean;
  doneLabel?: string;
  children?: ReactNode;
  testID?: string;
};

export function Tile({ title, note, href, onPress, done, doneLabel = 'সব প্রশ্ন পরীক্ষায় দেওয়া হয়েছে', children, testID = 'tile' }: TileProps) {
  const mountedDone = useRef(done).current;
  const body = (
    <Pressable onPress={onPress} testID={testID} accessibilityHint={done ? doneLabel : undefined}
      className={cn('relative rounded-xl border bg-card p-4 transition-[border-color,transform] duration-150 active:scale-[0.985]',
        done ? 'border-ok' : 'border-line hover:border-blue')}>
      <Txt b className={done ? 'pr-[26px]' : undefined} testID={`${testID}-title`}>{title}</Txt>
      {note !== undefined && <Txt size="text-[0.8333rem]" tone="text-mut" className="leading-[1.55rem]" testID={`${testID}-note`}>{note}</Txt>}
      {children}
      {done && <DoneBadge animate={!mountedDone} />}
    </Pressable>
  );
  return href ? <Link href={href} asChild>{body}</Link> : body;
}
