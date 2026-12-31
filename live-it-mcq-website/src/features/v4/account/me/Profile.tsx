import { useEffect, useState } from 'react';
import { TextInput, View } from 'react-native';
import { cn } from '@/components/cn';
import { Grid } from '@/components/Grid';
import { accountStatus, Avatar, displayName } from '@/features/account/AccountCard';
import { useProfileStats, useStatsFailed } from '@/features/account/useStats';
import { MEMO_DAY } from '@/lib/rating';
import { V4_ADMIN, V4_MCQ, V4_RESULTS } from '@/lib/v4paths';
import { progressStore, useProgress, useSettings } from '@/state/store';
import type { Account } from '@/state/sync/types';
import { toggleSignIn, useAccount } from '@/state/useSync';
import { Btn, Card, ErrorState, ListGroup, ListRow, Section, Skeleton, T, Title, toast, useDesktop } from '../../kit';
import { rankColor, RankIcon, RankLadder, RankText, RatingGraph, useRating } from '../../rating';
import { PageHeader } from '../../shell/PageHeader';
import { useShell } from '../../shell/useShell';
import { ME } from './copy';

/* fallback: the name shown while none is saved ("Guest user", "Local user" or the Google name); saving it unchanged keeps
   no name, so the Google name still shows after a later sign-in */
function NameField({ name, fallback }: { name: string; fallback: string }) {
  const [value, setValue] = useState(name);
  useEffect(() => setValue(name), [name]);
  const save = () => {
    const v = value.trim();
    progressStore.getState().saveSettings({ profileName: v === fallback ? '' : v });
    toast(ME.saved);
  };
  return (
    <View className="gap-1.5">
      <T v="label" b nativeID="v4-pname-label">{ME.name}</T>
      <View className="flex-row flex-wrap items-center gap-2">
        <TextInput value={value} onChangeText={setValue} onSubmitEditing={save} testID="pname" aria-labelledby="v4-pname-label"
          className="min-h-[44px] min-w-0 max-w-[320px] flex-1 rounded-lg border border-line bg-card px-3 font-bn text-[16px] text-ink" />
        <Btn onPress={save} testID="psave">{ME.save}</Btn>
      </View>
    </View>
  );
}

/* the name in its rank's colour with the crest and title; nothing until a rated exam or a memorized question has paid */
function RankedName({ name }: { name: string }) {
  const rating = useRating();
  if (!rating?.started) return null;
  const { key, name: title } = rating.rank;
  return (
    <View className="flex-row items-center gap-3" testID="acct-rank">
      <RankIcon rank={key} size={36} />
      <View className="min-w-0 flex-1">
        <RankText rank={key} v="titleS" b numberOfLines={2}>{name}</RankText>
        <T v="label" tone="sub">{title}</T>
      </View>
    </View>
  );
}

/* desktop: the name on the left, the sign-in state on the right */
function AccountBlock({ acc, name, fallback }: { acc: Account; name: string; fallback: string }) {
  const desk = useDesktop();
  const col = desk && 'min-w-0 flex-1';
  return (
    <Card testID="account-card" className="mb-6 flex-row flex-wrap items-start gap-4">
      <Avatar acc={acc} name={name} />
      <View className={cn('min-w-[200px] flex-1', desk ? 'flex-row gap-8' : 'gap-3')}>
        <View className={cn('gap-3', col)}>
          <RankedName name={name} />
          <NameField name={name} fallback={fallback} />
        </View>
        <View className={cn('gap-3', col)}>
          {acc.signedIn ? (
            <>
              <T tone="sub" testID="account-status">{accountStatus(acc)}</T>
              <Btn variant="danger" icon="logout" onPress={toggleSignIn} testID="ptoggle">{ME.signOut}</Btn>
            </>
          ) : (
            <>
              <T tone="sub">{ME.signInNote}</T>
              <Btn variant="primary" icon="me" onPress={toggleSignIn} testID="ptoggle">{ME.signIn}</Btn>
            </>
          )}
        </View>
      </View>
    </Card>
  );
}

function LocalBlock({ name, fallback }: { name: string; fallback: string }) {
  return (
    <Card testID="local-name" className="mb-6 gap-3">
      <RankedName name={name} />
      <NameField name={name} fallback={fallback} />
      <T tone="sub">{ME.localNote}</T>
    </Card>
  );
}

/* the crest, the rating now and at its best, and the way to the next rank */
function RatingNow() {
  const rating = useRating();
  if (!rating) return <Skeleton width="100%" height={180} radius={12} />;
  if (!rating.started) {
    return (
      <Card className="gap-3" testID="rating-start">
        <Title level={3}>{ME.rating.start}</Title>
        <T tone="sub">{ME.rating.startNote}</T>
        <Btn variant="primary" icon="mcq" href={V4_MCQ} testID="rating-start-btn">{ME.rating.startBtn}</Btn>
      </Card>
    );
  }
  const { rank, next, maxRank, memo } = rating;
  const way = next ? ME.rating.toNext(next.from - rating.rating, next.name) : ME.rating.top;
  const pct = Math.floor(Math.max(0, Math.min(1, rating.progress)) * 100);
  return (
    <Card className="gap-4" testID="rating-now">
      <View className="flex-row flex-wrap items-center gap-4">
        <RankIcon rank={rank.key} size={64} />
        <View className="min-w-[150px] flex-1">
          <RankText rank={rank.key} v="display" b testID="acct-rating">{String(rating.rating)}</RankText>
          <RankText rank={rank.key} b>{rank.name}</RankText>
        </View>
        <View>
          <T v="caption" tone="sub">{ME.rating.peak}</T>
          <RankText rank={maxRank.key} v="titleS" b testID="acct-peak">{String(rating.max)}</RankText>
          <T v="caption" tone="sub">{maxRank.name}</T>
        </View>
      </View>
      <View className="gap-1.5">
        <View role="progressbar" aria-label={way} aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct} className="h-2 overflow-hidden rounded-full bg-line">
          <View className="h-full rounded-full" style={{ width: `${pct}%`, backgroundColor: rankColor(rank.key) }} />
        </View>
        <T v="label" tone="sub" testID="acct-next">{way}</T>
        {memo.points ? <T v="label" tone="sub" testID="acct-memo">{ME.rating.memo(memo.points, memo.today, MEMO_DAY)}</T> : null}
      </View>
    </Card>
  );
}

/* the rating and its graph beside the rank ladder; stacked when the page has no room for two 440 px columns */
function RatingBlock() {
  const rating = useRating();
  const desk = useDesktop();
  const now = (
    <View className="min-w-0 gap-3">
      <RatingNow />
      {rating?.started ? (
        <Card className="gap-3">
          <Title level={3}>{ME.rating.graph}</Title>
          <RatingGraph steps={rating.steps} />
        </Card>
      ) : null}
    </View>
  );
  const ladder = <View className="min-w-0"><RankLadder /></View>;
  return (
    <Section title={ME.rating.title} testID="profile-rating">
      {desk ? <Grid min={440} fit>{now}{ladder}</Grid> : <View className="gap-3">{now}{ladder}</View>}
    </Section>
  );
}

function Stats() {
  const st = useProfileStats();
  const { failed, retry } = useStatsFailed();
  const desk = useDesktop();
  const tile = cn('p-1.5', desk ? 'w-1/4' : 'w-1/2');
  const items: [string | number, string][] = st ? [
    [st.exams, ME.tiles.exams], [st.examsMcq, ME.tiles.examsMcq], [st.examsWritten, ME.tiles.examsWritten],
    [st.answered, ME.tiles.answered], [`${st.accPct}%`, ME.tiles.accPct], [`${st.cover}%`, ME.tiles.cover],
    [st.streak, ME.tiles.streak], [st.activeDays, ME.tiles.activeDays], [st.bookmarks, ME.tiles.bookmarks],
    [st.mastered, ME.tiles.mastered], [`${st.bestPct}%`, ME.tiles.bestPct], [st.wgraded, ME.tiles.wgraded],
  ] : [];
  const tiles = (
    <View className="-m-1.5 flex-row flex-wrap">
      {st ? items.map(([value, label]) => (
        <View key={label} className={tile}>
          <Card className="gap-0.5" testID="stat">
            <T v="title" b tone="blue" testID="stat-value">{String(value)}</T>
            <T v="caption" tone="sub">{label}</T>
          </Card>
        </View>
      )) : Array.from({ length: 12 }, (_, i) => (
        <View key={i} className={tile}><Skeleton width="100%" height={76} radius={12} /></View>
      ))}
    </View>
  );
  return (
    <Section title={ME.stats} testID="profile-stats">
      {failed && !st ? <ErrorState onRetry={retry} testID="profile-stats-error" /> : tiles}
      {st?.since ? <T v="label" tone="sub" testID="joined">{ME.joined(st.since)}</T> : null}
    </Section>
  );
}

/* the Me tab: the account (or the local name), the rating, the stats, then Exam History, Settings and (for the admin) Admin */
export function Profile() {
  const acc = useAccount();
  const local = useProgress(s => s.mode) === 'local';
  const name = displayName(useSettings().profileName, acc, local);
  const fallback = displayName('', acc, local);
  const shell = useShell();
  const desk = useDesktop();
  const links = [
    <ListRow key="history" icon="history" title={ME.history} meta={ME.historyNote} href={V4_RESULTS} testID="me-history" />,
    <ListRow key="settings" icon="gear" title={ME.settings} meta={ME.settingsNote} onPress={shell.openSettings} testID="me-settings" />,
    ...(shell.admin ? [<ListRow key="admin" icon="admin" title={ME.admin} meta={ME.adminNote} href={V4_ADMIN} testID="me-admin" />] : []),
  ];
  return (
    <>
      <PageHeader title={ME.profile} />
      {local ? <LocalBlock name={name} fallback={fallback} /> : <AccountBlock acc={acc} name={name} fallback={fallback} />}
      <RatingBlock />
      <Stats />
      <Section title={ME.more}>
        {desk
          ? <Grid min={300} fit testID="me-links">{links.map(l => <ListGroup key={l.key}>{l}</ListGroup>)}</Grid>
          : <ListGroup testID="me-links">{links}</ListGroup>}
      </Section>
    </>
  );
}
