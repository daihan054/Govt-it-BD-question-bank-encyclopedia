import type { Href } from 'expo-router';
import { useMemo } from 'react';
import { Band } from '@/components/Band';
import { Grid } from '@/components/Grid';
import { Page } from '@/components/Page';
import { SkeletonTiles } from '@/components/Skeleton';
import { Tile } from '@/components/Tile';
import { Txt } from '@/components/Txt';
import { useIndex } from '@/data/queries';
import { writtenTopicCounts, type Count } from '@/data/select';
import { GENERAL, tn } from '@/lib/bn';
import { EMPTY } from '@/lib/tree';
import { v3WCare, v3WRead } from '@/lib/v3paths';
import { tickOf, type TreeTick } from '@/lib/wcover';
import { useSettings } from '@/state/store';
import { H1, P } from '@/features/mcq/Blocks';
import { qCount } from '@/features/written/ui';
import { useAllWrittenWhen, wShown } from './data';
import { useWCareTree, useWReadTree } from './sectionTicks';
import { READ_DONE, READ_SOME } from './Topic';
import { wSource } from '@/lib/settings';

export type WKind = 'care' | 'read';

/* /v3/written/care and /v3/written/read: the subject tiles. A care tile gets its ✓ when every question of the subject
   (so every subtopic) is got right and a % badge once started; a reading tile gets its ✓ when every question the
   question-source setting shows is memorized. Above them: how many subjects are complete. */
export function WSubjects({ kind }: { kind: WKind }) {
  const index = useIndex().data;
  const src = wSource(useSettings());
  const filtered = kind === 'read' && src !== 'both';
  const all = useAllWrittenWhen(filtered).data;
  const care = useWCareTree();
  const read = useWReadTree(kind === 'read');
  const counts = useMemo((): Count[] | null => {
    if (!index) return null;
    const base = writtenTopicCounts(index);
    if (!filtered) return base;
    if (!all) return null;
    const n = new Map<string, number>();
    all.forEach(q => { if (wShown(q, src)) n.set(q.topic, (n.get(q.topic) || 0) + 1); });
    return base.map(c => ({ ...c, n: n.get(c.key) || 0 })).filter(c => c.n > 0);
  }, [index, filtered, all, src]);
  const tree: TreeTick | undefined = kind === 'care' ? care?.tick : read?.tick;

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
  if (!counts) return <Page>{head}<SkeletonTiles count={12} /></Page>;
  const tile = ({ key, n }: Count) => {
    const ok = kind === 'care' ? care?.ok.get(key) : read?.topics.get(key);
    const t = ok ?? { ...EMPTY, total: n };
    const tick = tickOf(t, kind === 'care' ? !!care?.graded.get(key)?.done : t.done > 0);
    return (
      <Tile key={key} href={(kind === 'care' ? v3WCare(key) : v3WRead(key)) as Href} title={tn(key)} testID={`v3w-topic-${key}`}
        note={qCount(n) + (t.done ? (kind === 'care' ? ` · got ${t.done} right` : ` · ${t.done} memorized`) : '')}
        done={tick.done} progress={tick.progress}
        doneLabel={kind === 'care' ? undefined : READ_DONE} progressLabel={kind === 'care' ? undefined : READ_SOME} />
    );
  };
  const block = (title: string, rows: Count[]) => (rows.length ? (
    <>
      <Band>{title}</Band>
      <Grid>{rows.map(tile)}</Grid>
    </>
  ) : null);
  return (
    <Page>
      {head}
      {block('IT subjects', counts.filter(c => !GENERAL.includes(c.key)))}
      {block('General', counts.filter(c => GENERAL.includes(c.key)))}
    </Page>
  );
}
