import type { ReactElement } from 'react';
import { View } from 'react-native';
import { Grid } from '@/components/Grid';
import { useIndex } from '@/data/queries';
import { NAMES } from '@/lib/bn';
import { toV4, v4Hn, v4Sg, v4Vv } from '@/lib/v4paths';
import { plural, studyTiles } from '@/features/content/study';
import { LongMarkdown } from '@/features/content/LongMarkdown';
import { Disclosure, ErrorState, ListGroup, ListRow, Section, SkeletonRows, T, useDesktop } from '../kit';
import { PageHeader } from '../shell/PageHeader';
import type { ScreenProps } from '../shell/types';
import { COPY } from './copy';
import { demoteH1 } from './demote';

const ICON = { hn: 'library', sg: 'grid', vv: 'me' } as const;

function Lead({ text }: { text: string }) {
  return <T tone="sub" className="mb-4">{text}</T>;
}

/* a set's README: folded, so the list of documents comes first */
export function Intro({ text, label }: { text: string; label: string }) {
  return (
    <Disclosure title={label} testID="intro" className="mb-3 bg-card">
      <LongMarkdown text={demoteH1(text)} />
    </Disclosure>
  );
}

/* rows on a phone, a card grid on desktop (as Written Reading mode lists its subtopics); min: the narrowest card */
export function Rows({ children, min = 300, testID }: { children: ReactElement[]; min?: number; testID?: string }) {
  const desk = useDesktop();
  if (!desk) return <ListGroup testID={testID}>{children}</ListGroup>;
  return <Grid min={min} testID={testID}>{children.map((c, i) => <ListGroup key={i}>{c}</ListGroup>)}</Grid>;
}

function Loading({ error, retry }: { error: boolean; retry: () => void }) {
  return error ? <ErrorState onRetry={retry} /> : <SkeletonRows rows={6} />;
}

/* /v4/library and /v4/study: the three kinds of study material, counted from index.json */
export function LibraryHome(_: ScreenProps) {
  const q = useIndex();
  const tiles = studyTiles(q.data);
  return (
    <View testID="v4-library">
      <PageHeader title={COPY.study.title} />
      <Lead text={COPY.study.note} />
      {q.isError ? <ErrorState onRetry={() => q.refetch()} /> : (
        <Rows testID="study">
          {tiles.map(t => (
            <ListRow key={t.key} title={t.title} meta={t.note} href={toV4(t.href)} icon={ICON[t.key]} testID={`study-${t.key}`} />
          ))}
        </Rows>
      )}
    </View>
  );
}

/* /v4/handnotes, /v4/hn and /v4/hn/<group>: every set with documents, its intro folded, then its notes */
export function Handnotes(_: ScreenProps) {
  const q = useIndex();
  const index = q.data;
  return (
    <View testID="v4-handnotes">
      <PageHeader title={COPY.hn.title} />
      <Lead text={COPY.hn.note} />
      {!index ? <Loading error={q.isError} retry={() => q.refetch()} /> : index.handnotes.filter(g => g.docs.length).map(g => (
        <Section key={g.id} title={g.title} testID={`hn-set-${g.id}`}>
          {!!g.intro && <Intro text={g.intro} label={COPY.hn.intro} />}
          <Rows min={400} testID={`hn-group-${g.id}`}>
            {g.docs.map(d => {
              const subject = NAMES[d.topic];
              return <ListRow key={d.id} title={d.title} meta={subject} href={v4Hn(g.id, d.id)} testID="hn-doc" />;
            })}
          </Rows>
        </Section>
      ))}
    </View>
  );
}

/* /v4/suggestions and /v4/sg: one pack per job exam */
export function Suggestions(_: ScreenProps) {
  const q = useIndex();
  const index = q.data;
  return (
    <View testID="v4-suggestions">
      <PageHeader title={COPY.sg.title} />
      <Lead text={COPY.sg.note} />
      {!index ? <Loading error={q.isError} retry={() => q.refetch()} /> : (
        <Rows min={400} testID="sg-list">
          {index.suggestions.map(j => (
            <ListRow key={j.id} title={j.title} href={v4Sg(j.id)} testID="sg-doc"
              meta={plural(j.docCount, 'document') + (j.imageCount ? ' · ' + plural(j.imageCount, 'image') : '')} />
          ))}
        </Rows>
      )}
    </View>
  );
}

/* /v4/viva and /v4/vv: the write-ups, the README table folded first */
export function Viva(_: ScreenProps) {
  const q = useIndex();
  const index = q.data;
  return (
    <View testID="v4-viva">
      <PageHeader title={COPY.vv.title} />
      <Lead text={COPY.vv.note} />
      {!index ? <Loading error={q.isError} retry={() => q.refetch()} /> : (
        <>
          {!!index.viva.intro && <Intro text={index.viva.intro} label={COPY.vv.intro} />}
          <Rows min={400} testID="vv-list">
            {index.viva.items.map(v => <ListRow key={v.id} title={v.title} href={v4Vv(v.id)} testID="vv-doc" />)}
          </Rows>
        </>
      )}
    </View>
  );
}
