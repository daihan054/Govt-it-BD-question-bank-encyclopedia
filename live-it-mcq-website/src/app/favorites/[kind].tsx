import { Redirect, useLocalSearchParams } from 'expo-router';
import { Page } from '@/components/Page';
import { SkeletonCard } from '@/components/Skeleton';
import { FavoriteMcq } from '@/features/mcq/FavoriteLists';
import { useFavoriteIds } from '@/features/mcq/favorites';
import { useSnapshot } from '@/features/mcq/useSnapshot';
import { WrittenHits } from '@/features/mcq/WrittenHits';

export default function FavoriteKind() {
  const { kind } = useLocalSearchParams<{ kind: string }>();
  const ids = useSnapshot(useFavoriteIds());
  if (kind !== 'mcq' && kind !== 'written') return <Redirect href="/favorites" />;
  if (!ids) return <Page><SkeletonCard /></Page>;
  if (kind === 'mcq' || !ids.written.length) return <FavoriteMcq ids={ids.mcq} />;
  return <WrittenHits title="Favourite written questions" ids={ids.written} />;
}
