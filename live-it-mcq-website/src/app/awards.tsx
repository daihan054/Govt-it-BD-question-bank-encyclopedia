import { View } from 'react-native';
import { Card } from '@/components/Card';
import { cn } from '@/components/cn';
import { Grid } from '@/components/Grid';
import { Page } from '@/components/Page';
import { Pill } from '@/components/Pill';
import { ProgressBar } from '@/components/ProgressBar';
import { SkeletonTiles } from '@/components/Skeleton';
import { StatTiles } from '@/components/StatTiles';
import { Muted, Txt } from '@/components/Txt';
import { awards } from '@/lib/stats';
import { useProgress } from '@/state/store';
import { H1, P } from '@/features/mcq/Blocks';
import { useMastery } from '@/features/mcq/mastery';

export default function Awards() {
  const m = useMastery();
  const results = useProgress(s => s.results);
  const practice = useProgress(s => s.practice);
  const written = useProgress(s => s.written);
  const writtenResults = useProgress(s => s.writtenResults);
  const bookmarks = useProgress(s => s.bookmarks);
  if (!m) return <Page><H1>অর্জন (Awards)</H1><SkeletonTiles count={7} /></Page>;
  const a = awards({ results, practice, written, writtenResults, bookmarks, drafts: {}, settings: {}, course: {} }, m);
  return (
    <Page>
      <H1>অর্জন (Awards)</H1>
      <Card>
        <StatTiles items={[
          { value: a.streak, label: 'দিন streak 🔥' }, { value: a.activeDays, label: 'দিন active' },
          { value: a.answered, label: 'প্রশ্ন' }, { value: a.exams, label: 'পরীক্ষা' },
        ]} />
        <P>প্রতিদিন অন্তত একটু পড়লে streak বাড়ে। badge গুলো তোমার লোকাল হিসাব থেকেই।</P>
      </Card>
      <Grid>
        {a.badges.map(b => (
          <View key={b.name} testID="badge" className={cn('items-center rounded-xl border bg-card p-3.5', b.done ? 'border-ok' : 'border-line opacity-[.72]')}>
            <Txt size="text-[1.8rem]" className="text-center">{b.ic}</Txt>
            <Txt b className="my-1 text-center">{b.name}</Txt>
            <Muted className="text-center">{`${b.val} / ${b.need} ${b.unit}`}</Muted>
            <ProgressBar value={b.pct / 100} className="mb-1.5 mt-2 w-full" />
            {b.done && <Pill tone="ok">অর্জিত ✓</Pill>}
          </View>
        ))}
      </Grid>
    </Page>
  );
}
