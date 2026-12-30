'use dom';

import 'katex/dist/katex.min.css';
import { useMemo, type MouseEvent } from 'react';
import './markdown.css';
import { injectKatexFonts } from './katexFonts';
import { renderMarkdown, type ImageSizes } from './markdownRender';

injectKatexFonts();

/* doc: a study document (hand note, suggestion, viva), whose few plain HTML tags render (markdownRender.ts) */
export type MarkdownVariant = 'default' | 'opt' | 'expl' | 'doc';

type Props = {
  text: string;
  variant?: MarkdownVariant;
  repoBase: string;
  imageSizes?: ImageSizes;
  onImagePress?: (src: string) => void | Promise<void>;
  dom?: import('expo/dom').DOMProps;
};

export default function MarkdownView({ text, variant = 'default', repoBase, imageSizes, onImagePress }: Props) {
  const html = useMemo(() => renderMarkdown(text, repoBase, imageSizes, variant === 'doc'), [text, repoBase, imageSizes, variant]);
  const onClick = (e: MouseEvent<HTMLDivElement>) => {
    const img = (e.target as HTMLElement).closest('img');
    if (img && onImagePress) onImagePress(img.getAttribute('src') || '');
  };
  const cls = ['md', variant !== 'default' && variant, onImagePress && 'zoom'].filter(Boolean).join(' ');
  return <div className={cls} onClick={onClick} dangerouslySetInnerHTML={{ __html: html }} />;
}
