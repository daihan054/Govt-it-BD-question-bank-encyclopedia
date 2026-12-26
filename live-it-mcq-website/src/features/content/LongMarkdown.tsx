import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { Platform, View } from 'react-native';
import { Markdown } from '@/components/Markdown';
import { imageSize, useImageSizes } from '@/data/queries';
import type { ImageSizes } from '@/data/types';
import { splitMarkdown } from './split';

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

function Lazy({ children }: { children: ReactNode }) {
  if (Platform.OS !== 'web') return <View>{children}</View>;
  /* content-visibility clips paint to the box: widen it over the card padding so list numbers stay visible */
  return <div style={{ contentVisibility: 'auto', containIntrinsicSize: 'auto 900px', margin: '0 -16px', padding: '0 16px' }}>{children}</div>;
}

/* A long note renders its first pieces at once and the rest a few at a time; off-screen pieces skip layout and paint */
export function LongMarkdown({ text }: { text: string }) {
  const parts = useMemo(() => splitMarkdown(text), [text]);
  const sizes = useTextSizes(text);
  const [shown, setShown] = useState(2);
  useEffect(() => { setShown(2); }, [text]);
  useEffect(() => {
    if (shown >= parts.length) return;
    const id = setTimeout(() => setShown(n => n + 3), 16);
    return () => clearTimeout(id);
  }, [shown, parts.length]);
  if (parts.length === 1) return <Markdown text={text} imageSizes={sizes} />;
  return <>{parts.slice(0, shown).map((p, i) => <Lazy key={i}><Markdown text={p} imageSizes={sizes} /></Lazy>)}</>;
}
