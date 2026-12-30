import { lazy, Suspense, useMemo, useState, type ReactElement, type ReactNode } from 'react';
import { Platform, Pressable, ScrollView, View } from 'react-native';
import { Grid } from '@/components/Grid';
import { Image } from '@/components/Image';
import { imageSize, useHandnote, useImageSizes, useIndex, useSuggestion, useViva, useWrittenTopic } from '@/data/queries';
import type { DataIndex } from '@/data/types';
import { repoUrl } from '@/lib/assets';
import { v4Hn, v4HnPart } from '@/lib/v4paths';
import { LongMarkdown } from '@/features/content/LongMarkdown';
import { withoutTitle } from '@/features/content/split';
import { plural } from '@/features/content/study';
import { Btn, Card, ErrorState, ListGroup, ListRow, Section, SkeletonText, T, useDesktop } from '../kit';
import { PageHeader } from '../shell/PageHeader';
import type { ScreenProps } from '../shell/types';
import { COPY } from './copy';
import { demoteH1 } from './demote';
import { Handnotes, Intro, Suggestions, Viva } from './Lists';
import { askedOf, promote, splitNote, subCounts, type Asked } from './sections';

const Lightbox = lazy(() => import('@/components/Lightbox'));

function Overline({ text }: { text: string }) {
  return <T v="caption" tone="sub" b className="mb-1 uppercase" testID="doc-overline">{text}</T>;
}

/* a document page: the group as an overline, the H1, then the Markdown body at the reading measure (v4-read sizes only
   the body: on the whole page it made the H1, overline and crumbs body-sized too) */
function Reading({ title, group, meta, children, footer }: { title: string; group: string; meta?: string; children: ReactNode; footer?: ReactNode }) {
  return (
    <View testID="v4-doc">
      <PageHeader title={title} overline={<Overline text={group} />} />
      {!!meta && <T tone="sub" className="mb-3" testID="doc-meta">{meta}</T>}
      <View className="v4-read">{children}</View>
      {footer}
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

/* rows on a phone, a card grid on desktop (as Written Reading mode lists its subtopics) */
function Rows({ children, testID }: { children: ReactElement[]; testID?: string }) {
  const desk = useDesktop();
  if (!desk) return <ListGroup testID={testID}>{children}</ListGroup>;
  return <Grid min={300} testID={testID}>{children.map((c, i) => <ListGroup key={i}>{c}</ListGroup>)}</Grid>;
}

const partMeta = (a: Asked | null | undefined): string | undefined => (a ? COPY.hn.counts(a.mcq, a.written) : undefined);

/* The live previous-year counts per subtopic of a topic hand note's subject: MCQ from index.json, written from the
   subject's written file (index.json counts practice questions too; on a failed load its counts are used). ready is
   false while the written file loads. */
function useBankCounts(index: DataIndex | undefined, topic: string | undefined) {
  const mt = topic ? index?.mcq.topics.find(t => t.topic === topic) : undefined;
  const wt = topic ? index?.written.topics.find(t => t.topic === topic) : undefined;
  const wq = useWrittenTopic(wt?.topic);
  const mcq = useMemo(() => (mt ? subCounts(mt.subs.map(s => ({ sub: s.sub, n: s.n[0] }))) : undefined), [mt]);
  const written = useMemo(() => {
    if (!wt) return undefined;
    if (wq.data) return subCounts(wq.data.map(q => ({ sub: q.sub, n: q.source === 'practice' ? 0 : 1 })));
    return wq.isError ? subCounts(wt.subs) : undefined;
  }, [wt, wq.data, wq.isError]);
  return { mcq, written, ready: !wt || !!wq.data || wq.isError };
}

/* a hand note and its parts, loaded once for the chapter page and each part page (the same query). asked[i] is part
   i's "asked in exams" counts: live from the bank when its name matches a subtopic of the note's subject (topic
   notes only), else the counts typed in its heading. */
function useNote(group: string | undefined, id: string | undefined) {
  const index = useIndex().data;
  const g = index?.handnotes.find(x => x.id === group), ref = g?.docs.find(x => x.id === id);
  const doc = useHandnote(ref ? id : undefined);
  const bank = useBankCounts(index, g?.id === 'topic' ? ref?.topic : undefined);
  const body = useMemo(() => (doc.data ? withoutTitle(doc.data.body, doc.data.title) : ''), [doc.data]);
  const split = useMemo(() => splitNote(body), [body]);
  const asked = useMemo(() => split.parts.map(p => askedOf(p, bank.mcq, bank.written)), [split, bank.mcq, bank.written]);
  return { index, g, ref, doc, body, split, asked, ready: bank.ready };
}

/* /v4/hn/<group>/<id>: a hand note is a chapter. Its subtopics (the note's ## parts) are rows, like the subtopics of a
   subject in Written Reading mode: topics with previous year questions first, then the ones that may come; a note
   without parts is shown whole. The note's own intro (its table of contents removed) is folded above the rows. */
export function HandnoteDoc(props: ScreenProps) {
  const { group, id } = props.params;
  const { index, g, ref, doc, body, split, asked: counts, ready } = useNote(group, id);
  if (index && !ref) return <Handnotes {...props} />;
  if (!ref || !g) return <DocLoading group={COPY.hn.title} />;
  if (doc.isError) return <DocError title={ref.title} group={g.title} retry={() => doc.refetch()} />;
  if (!doc.data || !ready) return <DocLoading title={ref.title} group={g.title} />;
  if (!split.parts.length) return <Reading title={doc.data.title} group={g.title}><Body text={body} /></Reading>;
  const rows = split.parts.map((p, i) => ({ p, n: i + 1, a: counts[i] }));
  const asked = rows.filter(r => r.a && r.a.mcq + r.a.written > 0);
  const future = rows.filter(r => r.a && r.a.mcq + r.a.written === 0);
  const plain = rows.filter(r => !r.a);
  const block = (title: string, list: typeof rows, tid: string) => (list.length ? (
    <Section title={title} testID={tid}>
      <Rows testID={`${tid}-rows`}>
        {list.map(({ p, n, a }) => (
          <ListRow key={n} href={v4HnPart(g.id, ref.id, n)} title={p.title} meta={partMeta(a)} testID="hn-part" />
        ))}
      </Rows>
    </Section>
  ) : null);
  return (
    <View testID="v4-hn-chapter">
      <PageHeader title={doc.data.title} overline={<Overline text={g.title} />} />
      <T tone="sub" className="mb-4" testID="hn-parts-count">{COPY.hn.parts(split.parts.length)}</T>
      {!!split.intro && <Intro text={split.intro} label={COPY.hn.about} />}
      {block(COPY.hn.asked, asked, 'hn-asked')}
      {block(COPY.hn.future, future, 'hn-future')}
      {block(COPY.hn.subtopics, plain, 'hn-subtopics')}
    </View>
  );
}

/* a previous / next button's subtopic title: it wraps inside the button on a phone instead of running off the screen */
function NavLabel({ text, tone = 'ink' }: { text: string; tone?: 'ink' | 'onfill' }) {
  return <T b tone={tone} className="shrink text-center">{text}</T>;
}

/* /v4/hn/<group>/<id>/<n>: one subtopic of a hand note, with the previous and next subtopic */
export function HandnotePart(props: ScreenProps) {
  const { group, id } = props.params;
  const n = Number(props.params.n);
  const { index, g, ref, doc, split, asked, ready } = useNote(group, id);
  const part = split.parts[n - 1];
  const text = useMemo(() => (part ? promote(part.body) : ''), [part]);
  if (index && !ref) return <Handnotes {...props} />;
  if (!ref || !g) return <DocLoading group={COPY.hn.title} />;
  if (doc.isError) return <DocError title={ref.title} group={g.title} retry={() => doc.refetch()} />;
  if (!doc.data || !ready) return <DocLoading title={ref.title} group={ref.title} />;
  if (!part) return <HandnoteDoc {...props} />;
  const prev = split.parts[n - 2], next = split.parts[n];
  return (
    <Reading title={part.title} group={ref.title} meta={partMeta(asked[n - 1])} footer={
      <View className="mb-6 flex-row flex-wrap justify-between gap-3" testID="hn-part-nav">
        {prev ? <Btn href={v4HnPart(g.id, ref.id, n - 1)} icon="back" className="max-w-full" testID="hn-prev"><NavLabel text={prev.title} /></Btn> : <View />}
        {next
          ? <Btn href={v4HnPart(g.id, ref.id, n + 1)} variant="primary" className="max-w-full" testID="hn-next"><NavLabel text={`${next.title} ›`} tone="onfill" /></Btn>
          : <Btn href={v4Hn(g.id, ref.id)} testID="hn-back">{COPY.hn.allParts}</Btn>}
      </View>
    }>
      <Body text={text} />
    </Reading>
  );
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
