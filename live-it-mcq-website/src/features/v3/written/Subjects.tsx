import type { Href } from 'expo-router';
import { useMemo } from 'react';
import { Band } from '@/components/Band';
import { Grid } from '@/components/Grid';
import { Page } from '@/components/Page';
import { SkeletonTiles } from '@/components/Skeleton';
import { Tile } from '@/components/Tile';
import { useIndex } from '@/data/queries';
import { writtenTopicCounts, type Count } from '@/data/select';
import { GENERAL, tn } from '@/lib/bn';
import { v3WCare, v3WRead } from '@/lib/v3paths';
import { wTopicTally } from '@/lib/wcover';
import { useSettings } from '@/state/store';
import { H1, P } from '@/features/mcq/Blocks';
import { useWrittenIds, useWrittenProg } from '@/features/written/data';
import { qCount } from '@/features/written/ui';
import { useAllWrittenWhen, wShown } from './data';

export type WKind = 'care' | 'read';

/* /v3/written/care and /v3/written/read: the subject tiles. Care tiles get a ✓ when every question is got right and a
   % badge once started; reading tiles count only the questions the question-source setting shows. */
export function WSubjects({ kind }: { kind: WKind }) {
  const index = useIndex().data;
  const topicOf = useWrittenIds();
  const prog = useWrittenProg();
  const src = useSettings().questionSource;
  const filtered = kind === 'read' && src !== 'both';
  const all = useAllWrittenWhen(filtered).data;
  const tally = useMemo(() => (kind === 'care' && topicOf ? wTopicTally(topicOf, prog) : null), [kind, topicOf, prog]);
  const counts = useMemo((): Count[] | null => {
    if (!index) return null;
    const base = writtenTopicCounts(index);
    if (!filtered) return base;
    if (!all) return null;
    const n = new Map<string, number>();
    all.forEach(q => { if (wShown(q, src)) n.set(q.topic, (n.get(q.topic) || 0) + 1); });
    return base.map(c => ({ ...c, n: n.get(c.key) || 0 })).filter(c => c.n > 0);
  }, [index, filtered, all, src]);

  const head = (
    <>
      <H1>{kind === 'care' ? 'Written · Subject Care' : 'Written · Reading mode'}</H1>
      <P>{kind === 'care'
        ? 'Pick a subject, then a subtopic: read its questions and take an exam on them until every one is got right.'
        : 'Pick a subject, then a subtopic, and read the questions with their model answers.'}</P>
    </>
  );
  if (!counts) return <Page>{head}<SkeletonTiles count={12} /></Page>;
  const tile = ({ key, n }: Count) => {
    const t = tally?.get(key);
    const done = !!t && n > 0 && t.done >= n;
    return (
      <Tile key={key} href={(kind === 'care' ? v3WCare(key) : v3WRead(key)) as Href} title={tn(key)} testID={`v3w-topic-${key}`}
        note={qCount(n) + (t && t.done ? ` · got ${t.done} right` : '')}
        done={kind === 'care' && done} progress={kind === 'care' && t && !done ? t.done / n : null} />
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
