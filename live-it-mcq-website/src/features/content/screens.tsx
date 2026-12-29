import type { Href } from 'expo-router';
import { Fragment, useMemo } from 'react';
import { Linking, Platform, Pressable, View } from 'react-native';
import { Band } from '@/components/Band';
import { Card } from '@/components/Card';
import { Details } from '@/components/Details';
import { Grid } from '@/components/Grid';
import { Image } from '@/components/Image';
import { Page } from '@/components/Page';
import { Row } from '@/components/Row';
import { SkeletonText, SkeletonTiles } from '@/components/Skeleton';
import { Tile } from '@/components/Tile';
import { imageSize, useHandnote, useImageSizes, useIndex, useSuggestion, useViva } from '@/data/queries';
import { repoUrl } from '@/lib/assets';
import { tn } from '@/lib/bn';
import { hnPath, sgPath, vvPath } from '@/lib/v3paths';
import { LongMarkdown } from './LongMarkdown';
import { withoutTitle } from './split';
import { plural, studyTiles } from './study';
import { H1, P } from './text';

const NOT_FOUND = 'This page was not found.';

/* a set's README: folded, so the list of documents comes first */
function Intro({ text, label }: { text: string; label: string }) {
  return (
    <Card testID="intro">
      <Details summary={label} testID="intro-toggle" className="mt-0">
        <LongMarkdown text={text} />
      </Details>
    </Card>
  );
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
  const text = useMemo(() => withoutTitle(body, title), [body, title]);
  return (
    <Page>
      <H1>{title}</H1>
      {!!sub && <P>{sub}</P>}
      <View className="h-3" />
      <Card testID="doc"><LongMarkdown text={text} /></Card>
    </Page>
  );
}

/* /study: the top bar's way in to the three kinds of study material */
export function StudyScreen() {
  const tiles = studyTiles(useIndex().data);
  return (
    <Page>
      <H1>Study material</H1>
      <P>Hand notes, exam suggestions and viva write-ups, for reading. Nothing here is graded.</P>
      <View className="mt-3.5">
        <Grid testID="study">
          {tiles.map(t => <Tile key={t.key} href={t.href as Href} title={t.title} note={t.note} testID={`study-${t.key}`} />)}
        </Grid>
      </View>
    </Page>
  );
}

export function HandnotesScreen() {
  const index = useIndex().data;
  return (
    <Page>
      <H1>Hand Notes</H1>
      <P>Detailed notes by topic, for reading. Nothing here is graded.</P>
      {!index ? <View className="mt-[18px]"><SkeletonTiles count={9} /></View> : index.handnotes.filter(g => g.docs.length).map(g => (
        <Fragment key={g.id}>
          <Band>{g.title}</Band>
          {!!g.intro && <Intro text={g.intro} label="About this set" />}
          <Grid testID={`hn-group-${g.id}`}>
            {g.docs.map(d => {
              const subject = tn(d.topic);
              return (
                <Tile key={d.id} href={hnPath(g.id, d.id) as Href} title={d.title} testID="hn-doc"
                  note={subject !== d.topic ? subject : undefined} />
              );
            })}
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
      <P>MCQ and written suggestions for each job exam, for reading. Nothing here is graded.</P>
      <View className="mt-3.5">
        {!index ? <SkeletonTiles count={9} /> : (
          <Grid testID="sg-list">
            {index.suggestions.map(j => (
              <Tile key={j.id} href={sgPath(j.id) as Href} title={j.title} testID="sg-doc"
                note={plural(j.docCount, 'document') + (j.imageCount ? ' · ' + plural(j.imageCount, 'image') : '')} />
            ))}
          </Grid>
        )}
      </View>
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
            <a key={src} href={repoUrl(src)} target="_blank" rel="noopener noreferrer">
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
  if (sg.isError) return <DocPage title={ref.title} sub="Suggestions" body={NOT_FOUND} />;
  if (!sg.data) return <DocSkeleton title={ref.title} sub="Suggestions" />;
  return (
    <Page>
      <H1>{sg.data.title}</H1>
      <P>{plural(sg.data.docs.length, 'document') + (sg.data.images.length ? ' · ' + plural(sg.data.images.length, 'image') : '')}</P>
      <View className="h-3" />
      <Gallery images={sg.data.images} />
      {sg.data.docs.map(d => <SuggestionDoc key={d.id} body={d.body} />)}
    </Page>
  );
}

export function VivaScreen() {
  const index = useIndex().data;
  return (
    <Page>
      <H1>Viva experience</H1>
      <P>Write-ups of past job interviews (vivas): what was asked and how it went.</P>
      <View className="mt-3.5">
        {!index ? <SkeletonTiles count={6} /> : (
          <>
            {!!index.viva.intro && <Intro text={index.viva.intro} label="All write-ups with post, organisation and date" />}
            <Grid testID="vv-list">
              {index.viva.items.map(v => <Tile key={v.id} href={vvPath(v.id) as Href} title={v.title} testID="vv-doc" />)}
            </Grid>
          </>
        )}
      </View>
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
  if (doc.isError) return <DocPage title={ref.title} sub="Viva experience" body={NOT_FOUND} />;
  if (!doc.data) return <DocSkeleton title={title} sub="Viva experience" />;
  return <DocPage title={doc.data.title} sub="Viva experience" body={doc.data.body} />;
}
