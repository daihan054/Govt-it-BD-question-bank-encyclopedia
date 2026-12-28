import { Grid } from '@/components/Grid';
import { Page } from '@/components/Page';
import { SkeletonTiles } from '@/components/Skeleton';
import { Tile } from '@/components/Tile';

import { FavoriteMcq } from '@/features/mcq/FavoriteLists';
import { useFavoriteIds } from '@/features/mcq/favorites';
import { useSnapshot } from '@/features/mcq/useSnapshot';
import { H1, P } from '@/features/mcq/Blocks';

export default function Favorites() {
  const ids = useSnapshot(useFavoriteIds());
  if (!ids) return <Page><H1>Favourite questions</H1><SkeletonTiles count={2} /></Page>;
  if (!ids.written.length) return <FavoriteMcq ids={ids.mcq} />;
  return (
    <Page>
      <H1>Favourite questions</H1>
      <Grid className="mt-3">
        <Tile href="/favorites/mcq" title="MCQ" note={`${ids.mcq.length} question${ids.mcq.length === 1 ? '' : 's'}`} />
        <Tile href="/favorites/written" title="Written" note={`${ids.written.length} question${ids.written.length === 1 ? '' : 's'}`} />
      </Grid>
    </Page>
  );
}
