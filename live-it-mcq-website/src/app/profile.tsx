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
import { getMode } from '@/lib/uiMode';

export default function Profile() {
  const acc = useAccount();
  const local = useProgress(s => s.mode) === 'local';
  const bookmarks = useProgress(s => s.bookmarks.length);
  const name = displayName(useSettings().profileName, acc, local);
  const st = useProfileStats();
  const v3 = getMode() === 'v3';

  return (
    <Page>
      <View>
        <Heading>Profile</Heading>
        {local ? <LocalNameCard name={name} /> : <AccountCard acc={acc} name={name} />}
        <Card testID="profile-stats">
          <Heading level={2}>Stats</Heading>
          {st ? (
            <StatTiles items={[
              { value: st.exams, label: 'total exams' },
              { value: st.examsMcq, label: 'MCQ exams' },
              { value: st.examsWritten, label: 'written exams' },
              { value: st.answered, label: 'questions practised' },
              { value: `${st.accPct}%`, label: 'accuracy' },
              { value: `${st.cover}%`, label: 'bank covered' },
              { value: st.streak, label: 'day streak 🔥' },
              { value: st.activeDays, label: 'active days' },
              { value: st.bookmarks, label: 'favourites' },
              { value: st.mastered, label: 'topics mastered' },
              { value: `${st.bestPct}%`, label: 'best score' },
              { value: st.wgraded, label: 'written graded' },
            ]} />
          ) : <SkeletonTiles count={12} min={110} />}
          {st?.since ? <Muted>Joined: {st.since}</Muted> : null}
        </Card>
        <Grid>
          <Tile href="/results" title="Exam History" note="All results in detail" />
          {v3 ? null : (
            <>
              <Tile href="/compass" title="Compass" note="Topic heat map and readiness" />
              <Tile href="/awards" title="Awards" note="Streak and badges" />
              <Tile href="/favorites" title="Favourite questions" note={bookmarks + (bookmarks === 1 ? ' question' : ' questions')} />
            </>
          )}
        </Grid>
      </View>
    </Page>
  );
}
