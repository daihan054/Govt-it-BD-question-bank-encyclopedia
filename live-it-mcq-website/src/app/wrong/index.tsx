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
      <H1>ভুল ও বাদ দেওয়া প্রশ্ন</H1>
      <P>ভুল বা বাদ দেওয়া প্রশ্ন ১ দিন পর ফিরে আসে। ঠিক উত্তর দিলে ৩, ৭, ২১ দিন পর আবার, তারপর তালিকা থেকে বাদ।</P>
      {!ids ? <SkeletonTiles count={2} /> : (
        <Grid className="mt-3">
          <Tile href="/wrong/due" title="আজকের revision" note={`${ids.due.length} টি`} />
          <Tile href="/wrong/all" title="সব মিলিয়ে" note={`${ids.all.length} টি`} />
        </Grid>
      )}
    </Page>
  );
}
