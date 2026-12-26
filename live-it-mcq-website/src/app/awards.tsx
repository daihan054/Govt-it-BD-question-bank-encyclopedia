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
        <Heading>অর্জন (Awards)</Heading>
        <Card>
          {a ? (
            <StatTiles items={[
              { value: a.streak, label: 'দিন streak 🔥' },
              { value: a.activeDays, label: 'দিন active' },
              { value: a.answered, label: 'প্রশ্ন' },
              { value: a.exams, label: 'পরীক্ষা' },
            ]} />
          ) : <SkeletonTiles count={4} min={110} />}
          <Muted>প্রতিদিন অন্তত একটু পড়লে streak বাড়ে। badge গুলো তোমার লোকাল হিসাব থেকেই।</Muted>
        </Card>
        {a ? <Grid>{a.badges.map(b => <BadgeCard key={b.ic} b={b} />)}</Grid> : <SkeletonTiles count={7} />}
      </View>
    </Page>
  );
}
