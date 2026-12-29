import { Link, type Href } from 'expo-router';
import type { ReactNode } from 'react';
import { Pressable, type PressableProps } from 'react-native';
import { cn } from './cn';
import { Txt, useInRow } from './Txt';

export type ButtonVariant = 'default' | 'primary' | 'danger' | 'expl' | 'ok';
export type ButtonSize = 'md' | 'sm' | 'xs';

const BOX: Record<ButtonVariant, string> = {
  default: 'border-line bg-card',
  primary: 'border-blue bg-blue',
  danger: 'border-no bg-card hover:bg-nobg',
  expl: 'border-blue bg-card',
  ok: 'border-ok bg-okbg',
};
const TONE: Record<ButtonVariant, string> = {
  default: 'text-ink', primary: 'text-onfill', danger: 'text-no', expl: 'text-blue', ok: 'text-ok',
};
const PAD: Record<ButtonSize, string> = { md: 'px-3.5 py-1.5', sm: 'px-2.5 py-[3px]', xs: 'px-2.5 py-0.5' };
const FONT: Record<ButtonSize, string> = { md: 'text-[1rem]', sm: 'text-[0.85rem]', xs: 'text-[0.75rem]' };

export type ButtonProps = Omit<PressableProps, 'children'> & {
  children?: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  href?: Href;
  className?: string;
  textClassName?: string;
};

export function Button({ children, variant = 'default', size = 'md', href, className, textClassName, testID = 'button', ...rest }: ButtonProps) {
  const inRow = useInRow();
  const body = (
    <Pressable testID={testID} role={href ? 'link' : 'button'} {...rest}
      className={cn('shrink rounded-lg border transition-[transform,background-color] duration-100 active:scale-[0.97]',
        !inRow && 'self-start', BOX[variant], PAD[size], rest.disabled ? 'web:cursor-default' : 'web:cursor-pointer', className)}>
      {typeof children === 'string' || typeof children === 'number'
        ? <Txt size={FONT[size]} tone={TONE[variant]} className={textClassName} testID={`${testID}-text`}>{children}</Txt>
        : children}
    </Pressable>
  );
  return href ? <Link href={href} asChild>{body}</Link> : body;
}

export function TextLink({ href, children, className, size }: { href: Href; children: ReactNode; className?: string; size?: string }) {
  return <Link href={href} className={cn('font-bn leading-[1.55] text-blue', size ?? 'text-[1rem]', className)}>{children}</Link>;
}
