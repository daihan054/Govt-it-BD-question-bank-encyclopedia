import { View } from 'react-native';
import { useIndex } from '@/data/queries';
import { tn } from '@/lib/bn';
import { toV4, v4Hn, v4Sg, v4Vv } from '@/lib/v4paths';
import { plural, studyTiles } from '@/features/content/study';
import { LongMarkdown } from '@/features/content/LongMarkdown';
import { Disclosure, ErrorState, ListGroup, ListRow, Section, SkeletonRows, T } from '../kit';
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
        <ListGroup testID="study">
          {tiles.map(t => (
            <ListRow key={t.key} title={t.title} meta={t.note} href={toV4(t.href)} icon={ICON[t.key]} testID={`study-${t.key}`} />
          ))}
        </ListGroup>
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
          <ListGroup testID={`hn-group-${g.id}`}>
            {g.docs.map(d => {
              const subject = tn(d.topic);
              return <ListRow key={d.id} title={d.title} meta={subject !== d.topic ? subject : undefined} href={v4Hn(g.id, d.id)} testID="hn-doc" />;
            })}
          </ListGroup>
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
        <ListGroup testID="sg-list">
          {index.suggestions.map(j => (
            <ListRow key={j.id} title={j.title} href={v4Sg(j.id)} testID="sg-doc"
              meta={plural(j.docCount, 'document') + (j.imageCount ? ' · ' + plural(j.imageCount, 'image') : '')} />
          ))}
        </ListGroup>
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
          <ListGroup testID="vv-list">
            {index.viva.items.map(v => <ListRow key={v.id} title={v.title} href={v4Vv(v.id)} testID="vv-doc" />)}
          </ListGroup>
        </>
      )}
    </View>
  );
}
