import { useMemo } from 'react';
import { imageSize, useImageSizes } from '@/data/queries';
import type { ImageSizes } from '@/data/types';

const IMG = /!\[[^\]]*\]\(\s*<?([^)\s>]+)/g;

/* Markdown's imageSizes are keyed by the href as written (without a leading slash); images.json by the decoded repo path */
export function sizesFor(text: string, sizes: ImageSizes | undefined): Record<string, [number, number]> | undefined {
  if (!sizes) return undefined;
  const out: Record<string, [number, number]> = {};
  for (const m of text.matchAll(IMG)) {
    const size = imageSize(sizes, m[1]);
    if (size) out[m[1].replace(/^\//, '')] = size;
  }
  return out;
}

export function useTextSizes(text: string | undefined) {
  const sizes = useImageSizes().data;
  return useMemo(() => (text ? sizesFor(text, sizes) : undefined), [text, sizes]);
}
