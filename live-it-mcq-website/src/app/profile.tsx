import { View } from 'react-native';
import { Card } from '@/components/Card';
import { Grid } from '@/components/Grid';
import { Page } from '@/components/Page';
import { SkeletonTiles } from '@/components/Skeleton';
import { StatTiles } from '@/components/StatTiles';
import { Tile } from '@/components/Tile';
import { Heading, Muted } from '@/components/Txt';
import { AccountCard, displayName, LocalNameCard } from '@/features/account/AccountCard';
import { useProfileStats } from '@/features/account/useStats';
import { useProgress, useSettings } from '@/state/store';
import { useAccount } from '@/state/useSync';

export default function Profile() {
  const acc = useAccount();
  const local = useProgress(s => s.mode) === 'local';
  const bookmarks = useProgress(s => s.bookmarks.length);
  const name = displayName(useSettings().profileName, acc, local);
  const st = useProfileStats();

  return (
    <Page>
      <View>
        <Heading>প্রোফাইল</Heading>
        {local ? <LocalNameCard name={name} /> : <AccountCard acc={acc} name={name} />}
        <Card testID="profile-stats">
          <Heading level={2}>পরিসংখ্যান</Heading>
          {st ? (
            <StatTiles items={[
              { value: st.exams, label: 'মোট পরীক্ষা' },
              { value: st.examsMcq, label: 'MCQ পরীক্ষা' },
              { value: st.examsWritten, label: 'Written পরীক্ষা' },
              { value: st.answered, label: 'প্রশ্ন অনুশীলন' },
              { value: `${st.accPct}%`, label: 'সঠিকের হার' },
              { value: `${st.cover}%`, label: 'bank কভার' },
              { value: st.streak, label: 'দিন streak 🔥' },
              { value: st.activeDays, label: 'দিন active' },
              { value: st.bookmarks, label: 'পছন্দের প্রশ্ন' },
              { value: st.mastered, label: 'topic mastered' },
              { value: `${st.bestPct}%`, label: 'সেরা স্কোর' },
              { value: st.wgraded, label: 'written গ্রেড করা' },
            ]} />
          ) : <SkeletonTiles count={12} min={110} />}
          {st?.since ? <Muted>যোগ দিয়েছেন: {st.since}</Muted> : null}
        </Card>
        <Grid>
          <Tile href="/results" title="Exam History" note="সব রেজাল্ট বিস্তারিত" />
          <Tile href="/compass" title="প্রস্তুতি (Compass)" note="topic heat map ও readiness" />
          <Tile href="/awards" title="অর্জন (Awards)" note="streak ও badge" />
          <Tile href="/favorites" title="পছন্দের প্রশ্ন" note={bookmarks + ' টি'} />
        </Grid>
      </View>
    </Page>
  );
}
