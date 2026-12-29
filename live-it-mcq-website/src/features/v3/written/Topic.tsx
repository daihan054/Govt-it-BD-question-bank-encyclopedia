import type { Href } from 'expo-router';
import { useMemo } from 'react';
import { Button } from '@/components/Button';
import { Grid } from '@/components/Grid';
import { Page } from '@/components/Page';
import { Row } from '@/components/Row';
import { SkeletonTiles } from '@/components/Skeleton';
import { Tile } from '@/components/Tile';
import { tn } from '@/lib/bn';
import { v3WCare, v3WRead } from '@/lib/v3paths';
import { tallyBy, tickOf, wDone, wProgress, wSubCovers, wSubName } from '@/lib/wcover';
import { useMemorized, useSettings } from '@/state/store';
import { H1, P } from '@/features/mcq/Blocks';
import { useWrittenProg } from '@/features/written/data';
import { qCount } from '@/features/written/ui';
import { useWrittenSubject, wShown } from './data';
import type { WKind } from './Subjects';
import { wSource } from '@/lib/settings';

const NO_PROG = new Map();
export const READ_DONE = 'All questions memorized';
export const READ_SOME = 'Some questions memorized';

/* /v3/written/care/<topic> and /v3/written/read/<topic>: the subtopic tiles, biggest first. A care tile's ✓ is every
   question got right, a reading tile's ✓ every shown question memorized, each with a % badge while partly done. */
export function WTopicSubs({ topic, kind }: { topic: string; kind: WKind }) {
  const all = useWrittenSubject(topic);
  const prog = useWrittenProg();
  const src = wSource(useSettings());
  const list = useMemo(() => (kind === 'read' ? all?.filter(q => wShown(q, src)) : all), [all, kind, src]);
  const subs = useMemo(() => (list ? wSubCovers(topic, list, kind === 'care' ? prog : NO_PROG) : null), [topic, list, kind, prog]);
  const memo = useMemorized();
  const read = useMemo(() => (kind === 'read' && list ? tallyBy(list.map(q => [q.id, q.sub] as const), memo) : null), [kind, list, memo]);
  const other = kind === 'care' ? v3WRead(topic) : v3WCare(topic);
  return (
    <Page>
      <H1>{`${tn(topic)} — Written${kind === 'read' ? ' (reading mode)' : ''}`}</H1>
      <P>{list ? `${qCount(list.length)}. Subtopics with more questions come up more often in exams — start from the top.` : ' '}</P>
      <Row className="my-2.5">
        <Button href={other as Href} testID="v3w-other">{kind === 'care' ? 'Reading mode' : 'Subject Care'}</Button>
      </Row>
      {subs ? (
        subs.length ? (
          <Grid testID="v3w-subs">
            {subs.map(({ sub, cover }, i) => {
              const m = read?.get(sub);
              const tick = m ? tickOf(m) : { done: kind === 'care' && wDone(cover), progress: kind === 'care' ? wProgress(cover) : null };
              const got = m ? (m.done ? ` · ${m.done} memorized` : '') : kind === 'care' && cover.done ? ` · got ${cover.done} right` : '';
              return (
                <Tile key={sub} href={(kind === 'care' ? v3WCare(topic, sub) : v3WRead(topic, sub)) as Href} title={wSubName(sub)}
                  testID={`v3w-sub-${i}`} note={qCount(cover.total) + got} done={tick.done} progress={tick.progress}
                  doneLabel={m ? READ_DONE : undefined} progressLabel={m ? READ_SOME : undefined} />
              );
            })}
          </Grid>
        ) : <P>No questions here.</P>
      ) : <SkeletonTiles count={8} />}
    </Page>
  );
}
