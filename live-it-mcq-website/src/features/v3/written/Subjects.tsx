import type { Href } from 'expo-router';
import { Band } from '@/components/Band';
import { Grid } from '@/components/Grid';
import { Page } from '@/components/Page';
import { SkeletonTiles } from '@/components/Skeleton';
import { Tile } from '@/components/Tile';
import { Txt } from '@/components/Txt';
import { tn } from '@/lib/bn';
import { v3WCare, v3WRead } from '@/lib/v3paths';
import { H1, P } from '@/features/mcq/Blocks';
import { qCount } from '@/features/written/ui';
import { READ_DONE, READ_SOME } from './Topic';
import { useWSubjectRows, type WKind, type WSubjectRow } from './useWSubjectRows';

export type { WKind } from './useWSubjectRows';

/* /v3/written/care and /v3/written/read: the subject tiles. A care tile gets its ✓ when every question of the subject
   (so every subtopic) is got right and a % badge once started; a reading tile gets its ✓ when every question the
   question-source setting shows is memorized. Above them: how many subjects are complete. */
export function WSubjects({ kind }: { kind: WKind }) {
  const { rows, tree } = useWSubjectRows(kind);

  const head = (
    <>
      <H1>{kind === 'care' ? 'Written · Subject Care' : 'Written · Reading mode'}</H1>
      <P>{kind === 'care'
        ? 'Pick a subject, then a subtopic: read its questions and take an exam on them until every one is got right.'
        : 'Pick a subject, then a subtopic, read the questions with their model answers and mark each one memorized.'}</P>
      {tree && tree.of ? (
        <Txt b={tree.done} tone={tree.done ? 'text-ok' : 'text-mut'} testID={kind === 'care' ? 'care-progress' : 'read-progress'}>
          {`${tree.complete} / ${tree.of} subjects ${kind === 'care' ? 'complete' : 'memorized'}${tree.done ? ' ✓' : ''}`}
        </Txt>
      ) : null}
    </>
  );
  if (!rows) return <Page>{head}<SkeletonTiles count={12} /></Page>;
  const tile = ({ key, n, tally: t, tick }: WSubjectRow) => (
    <Tile key={key} href={(kind === 'care' ? v3WCare(key) : v3WRead(key)) as Href} title={tn(key)} testID={`v3w-topic-${key}`}
      note={qCount(n) + (t.done ? (kind === 'care' ? ` · got ${t.done} right` : ` · ${t.done} memorized`) : '')}
      done={tick.done} progress={tick.progress}
      doneLabel={kind === 'care' ? undefined : READ_DONE} progressLabel={kind === 'care' ? undefined : READ_SOME} />
  );
  const block = (title: string, list: WSubjectRow[]) => (list.length ? (
    <>
      <Band>{title}</Band>
      <Grid>{list.map(tile)}</Grid>
    </>
  ) : null);
  return (
    <Page>
      {head}
      {block('IT subjects', rows.it)}
      {block('General', rows.general)}
    </Page>
  );
}
