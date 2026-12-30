import { usePathname, useRouter, type Href } from 'expo-router';
import { useCallback, useEffect, useMemo, useRef, useState, type MouseEvent, type ReactNode } from 'react';
import { Platform, View } from 'react-native';
import { Markdown } from '@/components/Markdown';
import { useIndex } from '@/data/queries';
import { appBase } from '@/lib/assets';
import { inAppTarget, matchHeading, rewriteDocLinks, type LinkHere } from './links';
import { useTextSizes } from './sizes';
import { splitMarkdown, stripComments } from './split';

function Lazy({ children }: { children: ReactNode }) {
  if (Platform.OS !== 'web') return <View>{children}</View>;
  /* content-visibility clips paint to the box: widen it over the card padding so list numbers stay visible */
  return <div style={{ contentVisibility: 'auto', containIntrinsicSize: 'auto 900px', margin: '0 -16px', padding: '0 16px' }}>{children}</div>;
}

const HEADINGS = 'h1,h2,h3,h4,h5,h6';

/* the document's links as the app's: other documents open in the app, heading links scroll to their heading */
function useDocLinks(text: string) {
  const index = useIndex().data;
  const path = usePathname();
  const here = useMemo<LinkHere | null>(() => (Platform.OS === 'web' && typeof window !== 'undefined'
    ? { site: window.location.origin + appBase, path } : null), [path]);
  const linked = useMemo(() => rewriteDocLinks(stripComments(text), index, here), [text, index, here]);
  return { linked, here };
}

/* A long note renders its first pieces at once and the rest a few at a time; off-screen pieces skip layout and paint */
export function LongMarkdown({ text }: { text: string }) {
  const { linked, here } = useDocLinks(text);
  const parts = useMemo(() => splitMarkdown(linked), [linked]);
  const sizes = useTextSizes(text);
  const [shown, setShown] = useState(2);
  const box = useRef<HTMLDivElement>(null);
  const router = useRouter();
  useEffect(() => { setShown(2); }, [linked]);
  useEffect(() => {
    if (shown >= parts.length) return;
    const id = setTimeout(() => setShown(n => n + 3), 16);
    return () => clearTimeout(id);
  }, [shown, parts.length]);

  /* scrolls to a heading; until every piece is on the page it shows them all and tries again for a few frames */
  const jump = useCallback((anchor: string, tries = 30) => {
    const heads = box.current ? Array.from(box.current.querySelectorAll<HTMLElement>(HEADINGS)) : [];
    const i = matchHeading(anchor, heads.map(h => h.textContent || ''));
    if (i >= 0) { heads[i].scrollIntoView({ block: 'start' }); return; }
    setShown(Infinity);
    if (tries > 0) requestAnimationFrame(() => jump(anchor, tries - 1));
  }, []);

  const onClick = useCallback((e: MouseEvent<HTMLDivElement>) => {
    if (!here || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = (e.target as HTMLElement).closest('a');
    const to = a && a.href ? inAppTarget(a.href, here) : null;
    if (!to) return;
    e.preventDefault();
    if ('anchor' in to) jump(to.anchor);
    else router.push(to.path as Href);
  }, [here, jump, router]);

  const body = parts.length === 1
    ? <Markdown text={linked} imageSizes={sizes} variant="doc" />
    : <>{parts.slice(0, shown).map((p, i) => <Lazy key={i}><Markdown text={p} imageSizes={sizes} variant="doc" /></Lazy>)}</>;
  if (Platform.OS !== 'web') return body;
  return <div ref={box} onClickCapture={onClick} data-testid="doc-body">{body}</div>;
}
