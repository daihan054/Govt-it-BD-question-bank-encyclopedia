import { lazy, Suspense, useCallback, useState } from 'react';
import { Platform } from 'react-native';
import { repoUrl } from '@/lib/assets';
import { cn } from './cn';
import type { ImageSizes } from './markdownRender';
import type { MarkdownVariant } from './MarkdownView';
import { Txt } from './Txt';

const load = () => import('./MarkdownView');
const MarkdownView = lazy(load);
const Lightbox = lazy(() => import('./Lightbox'));
let preloaded: Promise<unknown> | null = null;
export const preloadMarkdown = () => (preloaded ??= load());

const SPECIAL = /[\\`*_~$<>&[\]|#!]|https?:|www\.|^\s*(?:[-+]|\d+[.)])\s|^( {4}|\t)|\n\s*\n|^\s*[=-]+\s*$/m;
export const isPlainText = (text: string) => !SPECIAL.test(text);

function Plain({ text, variant }: { text: string; variant: MarkdownVariant }) {
  return (
    <Txt className={cn('whitespace-pre-line [overflow-wrap:anywhere]', variant !== 'opt' && 'mb-[6px]')}>{text.trim()}</Txt>
  );
}

export type MarkdownProps = {
  text: string | null | undefined;
  variant?: MarkdownVariant;
  imageSizes?: ImageSizes;
  zoom?: boolean;
};

export function Markdown({ text, variant = 'default', imageSizes, zoom = variant !== 'opt' }: MarkdownProps) {
  const [shown, setShown] = useState<string | null>(null);
  const [lightbox, setLightbox] = useState(false);
  const onImagePress = useCallback(async (src: string) => { setShown(src); setLightbox(true); }, []);
  const t = String(text ?? '');
  if (isPlainText(t)) return <Plain text={t} variant={variant} />;
  return (
    <>
      <Suspense fallback={<Plain text={t} variant={variant} />}>
        <MarkdownView text={t} variant={variant} repoBase={repoUrl('')} imageSizes={imageSizes}
          onImagePress={zoom ? onImagePress : undefined}
          dom={Platform.OS === 'web' ? undefined : { matchContents: true, scrollEnabled: false }} />
      </Suspense>
      {lightbox && <Suspense fallback={null}><Lightbox src={shown} onClose={() => setShown(null)} /></Suspense>}
    </>
  );
}
