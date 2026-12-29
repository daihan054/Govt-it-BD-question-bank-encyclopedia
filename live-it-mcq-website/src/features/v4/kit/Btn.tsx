import { Link, type Href } from 'expo-router';
import type { ReactNode } from 'react';
import { Pressable, type PressableProps } from 'react-native';
import { cn } from '@/components/cn';
import { Icon, type IconName, type IconTone } from './Icon';
import { T, type TTone } from './T';

export type BtnVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
export type BtnSize = 'md' | 'lg';

const BOX: Record<BtnVariant, string> = {
  primary: 'border-blue bg-blue hover:opacity-90',
  secondary: 'border-line bg-card hover:bg-soft',
  ghost: 'border-transparent bg-transparent hover:bg-soft',
  danger: 'border-no bg-card hover:bg-nobg',
};
const TONE: Record<BtnVariant, TTone & IconTone> = { primary: 'onfill', secondary: 'ink', ghost: 'blue', danger: 'no' };

export type BtnProps = Omit<PressableProps, 'children'> & {
  children?: ReactNode;
  variant?: BtnVariant;
  size?: BtnSize;
  icon?: IconName;
  href?: string;
  full?: boolean;
  className?: string;
};

/* a button: md 44 px, lg 52 px high; with href it is a link that looks like a button */
export function Btn({ children, variant = 'secondary', size = 'md', icon, href, full, className, testID = 'v4-btn', disabled, ...rest }: BtnProps) {
  const tone = TONE[variant];
  const body = (
    <Pressable testID={testID} role={href ? 'link' : 'button'} disabled={disabled} {...rest}
      className={cn('flex-row items-center justify-center gap-2 rounded-lg border px-4 transition-[transform,background-color] duration-100 active:scale-[0.98]',
        size === 'lg' ? 'min-h-[52px]' : 'min-h-[44px]', full ? 'w-full' : 'self-start', BOX[variant],
        disabled ? 'opacity-50 web:cursor-default' : 'web:cursor-pointer', className)}>
      {icon ? <Icon name={icon} size={20} tone={tone} /> : null}
      {typeof children === 'string' || typeof children === 'number'
        ? <T v={size === 'lg' ? 'titleS' : 'body'} b tone={tone} className="text-center">{children}</T>
        : children}
    </Pressable>
  );
  return href && !disabled ? <Link href={href as Href} asChild>{body}</Link> : body;
}

/* an icon-only button, 44x44, always with a label for screen readers */
export function IconBtn({ icon, label, onPress, href, tone = 'ink', testID = 'v4-iconbtn', selected, className, ...rest }: Omit<PressableProps, 'children'> & {
  icon: IconName; label: string; href?: string; tone?: IconTone; selected?: boolean; className?: string;
}) {
  const body = (
    <Pressable onPress={onPress} accessibilityLabel={label} role={href ? 'link' : 'button'} testID={testID} {...rest}
      {...(selected !== undefined ? { 'aria-pressed': selected } as object : {})}
      className={cn('h-11 w-11 items-center justify-center rounded-lg hover:bg-soft web:cursor-pointer', selected && 'bg-soft', className)}>
      <Icon name={icon} tone={tone} />
    </Pressable>
  );
  return href ? <Link href={href as Href} asChild>{body}</Link> : body;
}
