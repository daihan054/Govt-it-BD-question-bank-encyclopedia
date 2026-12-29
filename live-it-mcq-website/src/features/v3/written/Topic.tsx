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
import { wDone, wProgress, wSubCovers, wSubName } from '@/lib/wcover';
import { useSettings } from '@/state/store';
import { H1, P } from '@/features/mcq/Blocks';
import { useWrittenProg } from '@/features/written/data';
import { qCount } from '@/features/written/ui';
import { useWrittenSubject, wShown } from './data';
import type { WKind } from './Subjects';

const NO_PROG = new Map();

/* /v3/written/care/<topic> and /v3/written/read/<topic>: the subtopic tiles, biggest first */
export function WTopicSubs({ topic, kind }: { topic: string; kind: WKind }) {
  const all = useWrittenSubject(topic);
  const prog = useWrittenProg();
  const src = useSettings().questionSource;
  const list = useMemo(() => (kind === 'read' ? all?.filter(q => wShown(q, src)) : all), [all, kind, src]);
  const subs = useMemo(() => (list ? wSubCovers(topic, list, kind === 'care' ? prog : NO_PROG) : null), [topic, list, kind, prog]);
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
            {subs.map(({ sub, cover }, i) => (
              <Tile key={sub} href={(kind === 'care' ? v3WCare(topic, sub) : v3WRead(topic, sub)) as Href} title={wSubName(sub)}
                testID={`v3w-sub-${i}`}
                note={qCount(cover.total) + (kind === 'care' && cover.done ? ` · got ${cover.done} right` : '')}
                done={kind === 'care' && wDone(cover)} progress={kind === 'care' ? wProgress(cover) : null} />
            ))}
          </Grid>
        ) : <P>No questions here.</P>
      ) : <SkeletonTiles count={8} />}
    </Page>
  );
}
