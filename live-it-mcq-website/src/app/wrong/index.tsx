import { Grid } from '@/components/Grid';
import { Page } from '@/components/Page';
import { SkeletonTiles } from '@/components/Skeleton';
import { Tile } from '@/components/Tile';

import { useWrongIds } from '@/features/mcq/wrongLists';
import { H1, P } from '@/features/mcq/Blocks';

export default function Wrong() {
  const ids = useWrongIds();
  return (
    <Page>
      <H1>Wrong and skipped questions</H1>
      <P>A wrong or skipped question comes back after 1 day. Answer it right and it returns after 3, 7 and 21 days, then leaves the list.</P>
      {!ids ? <SkeletonTiles count={2} /> : (
        <Grid className="mt-3">
          <Tile href="/wrong/due" title="Today's revision" note={`${ids.due.length} question${ids.due.length === 1 ? '' : 's'}`} />
          <Tile href="/wrong/all" title="All together" note={`${ids.all.length} question${ids.all.length === 1 ? '' : 's'}`} />
        </Grid>
      )}
    </Page>
  );
}
