import { useMemo } from 'react';
import { Markdown, type MarkdownProps } from '@/components/Markdown';
import { imageSize, useImageSizes } from '@/data/queries';

const IMG = /!\[[^\]]*\]\(\s*<?([^)\s>]+)/g;

/* Markdown with the sizes of its images, keyed the way the renderer looks them up (the src as written, no leading slash). */
export function WMarkdown({ text, ...rest }: Omit<MarkdownProps, 'imageSizes'>) {
  const sizes = useImageSizes().data;
  const t = String(text ?? '');
  const own = useMemo(() => {
    if (!sizes || !t.includes('![')) return undefined;
    const out: Record<string, [number, number]> = {};
    for (const m of t.matchAll(IMG)) {
      const size = imageSize(sizes, m[1]);
      if (size) out[m[1].replace(/^\//, '')] = size;
    }
    return Object.keys(out).length ? out : undefined;
  }, [sizes, t]);
  return <Markdown text={t} imageSizes={own} {...rest} />;
}
