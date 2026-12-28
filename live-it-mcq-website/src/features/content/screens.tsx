import type { Href } from 'expo-router';
import { Fragment, useMemo } from 'react';
import { Linking, Platform, Pressable, View } from 'react-native';
import { Band } from '@/components/Band';
import { Card } from '@/components/Card';
import { Grid } from '@/components/Grid';
import { Image } from '@/components/Image';
import { Markdown } from '@/components/Markdown';
import { Page } from '@/components/Page';
import { Row } from '@/components/Row';
import { SkeletonText, SkeletonTiles } from '@/components/Skeleton';
import { Tile } from '@/components/Tile';
import { imageSize, useHandnote, useImageSizes, useIndex, useSuggestion, useViva } from '@/data/queries';
import { repoUrl } from '@/lib/assets';
import { tn } from '@/lib/bn';
import { LongMarkdown, useTextSizes } from './LongMarkdown';
import { H1, P } from './text';


const NOT_FOUND = 'This page was not found.';

function Intro({ text }: { text: string }) {
  const sizes = useTextSizes(text);
  return <Card><Markdown text={text} imageSizes={sizes} /></Card>;
}

function DocSkeleton({ title, sub }: { title?: string; sub?: string }) {
  return (
    <Page>
      {title ? <H1>{title}</H1> : <SkeletonText lines={1} className="mb-3 w-1/2" />}
      {!!sub && <P>{sub}</P>}
      <Card><SkeletonText lines={8} /></Card>
    </Page>
  );
}

/* app.js docPage(title, sub, body) */
export function DocPage({ title, sub, body }: { title: string; sub?: string; body: string }) {
  return (
    <Page>
      <H1>{title}</H1>
      {!!sub && <P>{sub}</P>}
      <Card testID="doc"><LongMarkdown text={body} /></Card>
    </Page>
  );
}

export function HandnotesScreen() {
  const index = useIndex().data;
  return (
    <Page>
      <H1>Hand notes</H1>
      <P>Detailed notes by topic — for reading only, no practice here.</P>
      {!index ? <View className="mt-[18px]"><SkeletonTiles count={9} /></View> : index.handnotes.map(g => (
        <Fragment key={g.id}>
          <Band>{g.title}</Band>
          {!!g.intro && <Intro text={g.intro} />}
          <Grid>
            {g.docs.map(d => (
              <Tile key={d.id} href={`/hn/${g.id}/${d.id}` as Href} title={d.title} note={g.id === 'topic' ? tn(d.topic) : undefined} />
            ))}
          </Grid>
        </Fragment>
      ))}
    </Page>
  );
}

export function HandnoteScreen({ group, id }: { group?: string; id?: string }) {
  const index = useIndex().data;
  const g = index?.handnotes.find(x => x.id === group), ref = g?.docs.find(x => x.id === id);
  const doc = useHandnote(ref ? id : undefined);
  if (index && !ref) return <HandnotesScreen />;
  if (!ref || !g) return <DocSkeleton />;
  if (doc.isError) return <DocPage title={ref.title} sub={g.title} body={NOT_FOUND} />;
  if (!doc.data) return <DocSkeleton title={ref.title} sub={g.title} />;
  return <DocPage title={doc.data.title} sub={g.title} body={doc.data.body} />;
}

export function SuggestionsScreen() {
  const index = useIndex().data;
  return (
    <Page>
      <H1>Suggestions</H1>
      <P>MCQ and Written suggestions by job/exam — also for reading only, no practice.</P>
      {!index ? <SkeletonTiles count={9} /> : (
        <Grid>
          {index.suggestions.map(j => (
            <Tile key={j.id} href={`/sg/${j.id}` as Href} title={j.title}
              note={`${j.docCount} document${j.docCount === 1 ? '' : 's'}${j.imageCount ? ' · ' + j.imageCount + ' image' + (j.imageCount === 1 ? '' : 's') : ''}`} />
          ))}
        </Grid>
      )}
    </Page>
  );
}

function Gallery({ images }: { images: string[] }) {
  const sizes = useImageSizes().data;
  if (!images.length) return null;
  return (
    <Row gap="gap-2.5" className="mb-3" testID="gallery">
      {images.map(src => {
        const size = imageSize(sizes, src);
        const h = size ? Math.min(160, size[1]) : 160, w = size ? Math.round(size[0] * h / size[1]) : undefined;
        if (Platform.OS === 'web') {
          return (
            <a key={src} href={repoUrl(src)} target="_blank" rel="noopener">
              <img src={repoUrl(src)} alt="" loading="lazy" width={w} height={h}
                style={{ display: 'block', maxHeight: 160, maxWidth: '100%', height: 'auto', border: '1px solid rgb(var(--line))', borderRadius: 8 }} />
            </a>
          );
        }
        return (
          <Pressable key={src} onPress={() => Linking.openURL(repoUrl(src))} style={{ width: w ?? 160 }}>
            <Image src={src} size={size} />
          </Pressable>
        );
      })}
    </Row>
  );
}

function SuggestionDoc({ body }: { body: string }) {
  return <Card testID="doc"><LongMarkdown text={body} /></Card>;
}

export function SuggestionScreen({ id }: { id?: string }) {
  const index = useIndex().data;
  const ref = index?.suggestions.find(x => x.id === id);
  const sg = useSuggestion(ref ? id : undefined);
  if (index && !ref) return <SuggestionsScreen />;
  if (!ref) return <DocSkeleton />;
  if (!sg.data) return <DocSkeleton title={ref.title} />;
  return (
    <Page>
      <H1>{sg.data.title}</H1>
      <Gallery images={sg.data.images} />
      {sg.data.docs.map(d => <SuggestionDoc key={d.id} body={d.body} />)}
    </Page>
  );
}

export function VivaScreen() {
  const index = useIndex().data;
  return (
    <Page>
      <H1>Viva experiences</H1>
      {!index ? <SkeletonTiles count={6} /> : (
        <>
          {!!index.viva.intro && <Intro text={index.viva.intro} />}
          <Grid>
            {index.viva.items.map(v => <Tile key={v.id} href={`/vv/${v.id}` as Href} title={v.title} />)}
          </Grid>
        </>
      )}
    </Page>
  );
}

export function VivaDocScreen({ id }: { id?: string }) {
  const index = useIndex().data;
  const ref = index?.viva.items.find(x => x.id === id);
  const doc = useViva(ref ? id : undefined);
  const title = useMemo(() => doc.data?.title ?? ref?.title, [doc.data, ref]);
  if (index && !ref) return <VivaScreen />;
  if (!ref) return <DocSkeleton />;
  if (!doc.data) return <DocSkeleton title={title} sub="Viva experiences" />;
  return <DocPage title={doc.data.title} sub="Viva experiences" body={doc.data.body} />;
}
