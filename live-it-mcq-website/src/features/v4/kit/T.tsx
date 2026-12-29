import type { ReactNode } from 'react';
import { Text, type TextProps } from 'react-native';
import { cn } from '@/components/cn';
import { TYPE, useLayout, type TVariant } from './tokens';

export type TTone = 'ink' | 'sub' | 'blue' | 'ok' | 'no' | 'warn' | 'white' | 'inverse' | 'onfill';
const TONE: Record<TTone, string> = {
  ink: 'text-ink', sub: 'text-sub', blue: 'text-bluetext', ok: 'text-oktext', no: 'text-no', warn: 'text-warntext', white: 'text-white', inverse: 'text-bg', onfill: 'text-onfill',
};

export type TProps = TextProps & { v?: TVariant; tone?: TTone; b?: boolean; className?: string; children?: ReactNode };

/* every v4 text: a type-scale variant (caption label body read titleS title h1 display), a tone, bold or not */
export function T({ v = 'body', tone = 'ink', b, className, ...rest }: TProps) {
  const layout = useLayout();
  const t = TYPE[v];
  return <Text className={cn('shrink font-bn', (layout === 'desktop' && t.desktop) || t.phone, TONE[tone], b && 'font-bold', className)} {...rest} />;
}

/* a heading: level 1 is the page title (one per page, PageHeader renders it), 2 a section, 3 a card title */
export function Title({ level = 2, className, ...rest }: TProps & { level?: 1 | 2 | 3 }) {
  const v: TVariant = level === 1 ? 'h1' : level === 2 ? 'title' : 'titleS';
  return <T v={v} b role="heading" aria-level={level} className={className} {...rest} />;
}
