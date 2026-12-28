import { View } from 'react-native';
import { Card } from '@/components/Card';
import { Grid } from '@/components/Grid';
import { Page } from '@/components/Page';
import { SkeletonTiles } from '@/components/Skeleton';
import { StatTiles } from '@/components/StatTiles';
import { Heading, Muted } from '@/components/Txt';
import { BadgeCard } from '@/features/account/BadgeCard';
import { useAwards } from '@/features/account/useStats';

export default function Awards() {
  const a = useAwards();
  return (
    <Page>
      <View>
        <Heading>Awards</Heading>
        <Card>
          {a ? (
            <StatTiles items={[
              { value: a.streak, label: 'day streak 🔥' },
              { value: a.activeDays, label: 'active days' },
              { value: a.answered, label: 'questions' },
              { value: a.exams, label: 'exams' },
            ]} />
          ) : <SkeletonTiles count={4} min={110} />}
          <Muted>Study a little every day to grow your streak. Badges are worked out from your own local progress.</Muted>
        </Card>
        {a ? <Grid>{a.badges.map(b => <BadgeCard key={b.ic} b={b} />)}</Grid> : <SkeletonTiles count={7} />}
      </View>
    </Page>
  );
}
