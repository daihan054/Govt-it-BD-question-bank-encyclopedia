import { imageSize } from '@/data/queries';
import type { ImageSizes } from '@/data/types';

const IMG = /!\[[^\]]*\]\(\s*<?([^)\s>]+)/g;
const cache = new WeakMap<ImageSizes, Map<string, Record<string, [number, number]> | undefined>>();

/* The Markdown component wants sizes keyed by the src as written (without a leading slash);
   images.json is keyed by the decoded repo path. */
export function sizesFor(sizes: ImageSizes | undefined, ...texts: (string | null | undefined)[]): Record<string, [number, number]> | undefined {
  if (!sizes) return undefined;
  const key = texts.join('\u0001');
  let byText = cache.get(sizes);
  if (!byText) cache.set(sizes, (byText = new Map()));
  if (byText.has(key)) return byText.get(key);
  let out: Record<string, [number, number]> | undefined;
  for (const t of texts) {
    if (!t || !t.includes('![')) continue;
    for (const m of t.matchAll(IMG)) {
      const size = imageSize(sizes, m[1]);
      if (size) (out ??= {})[m[1].replace(/^\//, '')] = size;
    }
  }
  byText.set(key, out);
  return out;
}
