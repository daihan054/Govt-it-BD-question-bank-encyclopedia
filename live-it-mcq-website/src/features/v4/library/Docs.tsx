import { lazy, Suspense, useMemo, useState, type ReactNode } from 'react';
import { Platform, Pressable, ScrollView, View } from 'react-native';
import { Image } from '@/components/Image';
import { imageSize, useHandnote, useImageSizes, useIndex, useSuggestion, useViva } from '@/data/queries';
import { repoUrl } from '@/lib/assets';
import { LongMarkdown } from '@/features/content/LongMarkdown';
import { withoutTitle } from '@/features/content/split';
import { plural } from '@/features/content/study';
import { Card, ErrorState, SkeletonText, T } from '../kit';
import { PageHeader } from '../shell/PageHeader';
import type { ScreenProps } from '../shell/types';
import { COPY } from './copy';
import { demoteH1 } from './demote';
import { Handnotes, Suggestions, Viva } from './Lists';

const Lightbox = lazy(() => import('@/components/Lightbox'));

function Overline({ text }: { text: string }) {
  return <T v="caption" tone="sub" b className="mb-1 uppercase" testID="doc-overline">{text}</T>;
}

/* a document page: the group as an overline, the H1, then the Markdown body at the reading measure */
function Reading({ title, group, meta, children }: { title: string; group: string; meta?: string; children: ReactNode }) {
  return (
    <View testID="v4-doc" className="v4-read">
      <PageHeader title={title} overline={<Overline text={group} />} />
      {!!meta && <T tone="sub" className="mb-3">{meta}</T>}
      {children}
    </View>
  );
}

function Body({ text }: { text: string }) {
  const body = useMemo(() => demoteH1(text), [text]);
  return <Card testID="doc" className="mb-4"><LongMarkdown text={body} /></Card>;
}

function DocLoading({ title, group }: { title?: string; group: string }) {
  if (!title) return <View testID="v4-doc-loading"><SkeletonText lines={1} className="mb-3 w-1/2" /><Card><SkeletonText lines={8} /></Card></View>;
  return <Reading title={title} group={group}><Card testID="v4-doc-loading"><SkeletonText lines={8} /></Card></Reading>;
}

function DocError({ title, group, retry }: { title: string; group: string; retry: () => void }) {
  return <Reading title={title} group={group}><ErrorState title={COPY.notFound} onRetry={retry} /></Reading>;
}

/* /v4/hn/<group>/<id> */
export function HandnoteDoc(props: ScreenProps) {
  const { group, id } = props.params;
  const index = useIndex().data;
  const g = index?.handnotes.find(x => x.id === group), ref = g?.docs.find(x => x.id === id);
  const doc = useHandnote(ref ? id : undefined);
  const body = useMemo(() => (doc.data ? withoutTitle(doc.data.body, doc.data.title) : ''), [doc.data]);
  if (index && !ref) return <Handnotes {...props} />;
  if (!ref || !g) return <DocLoading group={COPY.hn.title} />;
  if (doc.isError) return <DocError title={ref.title} group={g.title} retry={() => doc.refetch()} />;
  if (!doc.data) return <DocLoading title={ref.title} group={g.title} />;
  return <Reading title={doc.data.title} group={g.title}><Body text={body} /></Reading>;
}

/* /v4/vv/<id> */
export function VivaDoc(props: ScreenProps) {
  const { id } = props.params;
  const index = useIndex().data;
  const ref = index?.viva.items.find(x => x.id === id);
  const doc = useViva(ref ? id : undefined);
  const body = useMemo(() => (doc.data ? withoutTitle(doc.data.body, doc.data.title) : ''), [doc.data]);
  if (index && !ref) return <Viva {...props} />;
  if (!ref) return <DocLoading group={COPY.vv.title} />;
  if (doc.isError) return <DocError title={ref.title} group={COPY.vv.title} retry={() => doc.refetch()} />;
  if (!doc.data) return <DocLoading title={ref.title} group={COPY.vv.title} />;
  return <Reading title={doc.data.title} group={COPY.vv.title}><Body text={body} /></Reading>;
}

const THUMB = 120;

/* a suggestion pack's images: a row of 120 px thumbnails (sizes reserved from images.json); a tap opens the lightbox */
function Gallery({ images }: { images: string[] }) {
  const sizes = useImageSizes().data;
  const [open, setOpen] = useState<string | null>(null);
  const [used, setUsed] = useState(false);
  if (!images.length) return null;
  return (
    <View className="mb-4" testID="gallery">
      <ScrollView horizontal showsHorizontalScrollIndicator contentContainerStyle={{ gap: 10, paddingBottom: 4 }}>
        {images.map((src, i) => {
          const size = imageSize(sizes, src);
          const w = size ? Math.round(size[0] * THUMB / size[1]) : THUMB;
          return (
            <Pressable key={src} role="button" aria-label={`${COPY.openImage} ${i + 1}`} testID={`gallery-img-${i}`}
              onPress={() => { setUsed(true); setOpen(src); }}
              className="overflow-hidden rounded-lg border border-line bg-card web:cursor-pointer" style={{ width: w, height: THUMB }}>
              {Platform.OS === 'web'
                ? <img src={repoUrl(src)} alt="" loading="lazy" width={w} height={THUMB} style={{ display: 'block', width: w, height: THUMB, objectFit: 'cover' }} />
                : <Image src={src} size={size} />}
            </Pressable>
          );
        })}
      </ScrollView>
      {used && <Suspense fallback={null}><Lightbox src={open} onClose={() => setOpen(null)} /></Suspense>}
    </View>
  );
}

/* /v4/sg/<id>: the pack's images, then each of its documents */
export function SuggestionDoc(props: ScreenProps) {
  const { id } = props.params;
  const index = useIndex().data;
  const ref = index?.suggestions.find(x => x.id === id);
  const sg = useSuggestion(ref ? id : undefined);
  if (index && !ref) return <Suggestions {...props} />;
  if (!ref) return <DocLoading group={COPY.sg.title} />;
  if (sg.isError) return <DocError title={ref.title} group={COPY.sg.title} retry={() => sg.refetch()} />;
  if (!sg.data) return <DocLoading title={ref.title} group={COPY.sg.title} />;
  const meta = plural(sg.data.docs.length, 'document') + (sg.data.images.length ? ' · ' + plural(sg.data.images.length, 'image') : '');
  return (
    <Reading title={sg.data.title} group={COPY.sg.title} meta={meta}>
      <Gallery images={sg.data.images} />
      {sg.data.docs.map(d => <Body key={d.id} text={d.body} />)}
    </Reading>
  );
}
