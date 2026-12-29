import type { Href } from 'expo-router';
import { useMemo, useState } from 'react';
import { Text, View } from 'react-native';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { Grid } from '@/components/Grid';
import { Page } from '@/components/Page';
import { ProgressBar } from '@/components/ProgressBar';
import { Row } from '@/components/Row';
import { Skeleton, SkeletonTiles } from '@/components/Skeleton';
import { Heading, Muted, Txt } from '@/components/Txt';
import { useIndex } from '@/data/queries';
import { mcqTopicCounts, writtenTopicCounts } from '@/data/select';
import { GENERAL, tn } from '@/lib/bn';
import { days, ymd } from '@/lib/dates';
import { ALL_QUESTIONS, scopeOf } from '@/lib/exam';
import { dueToday } from '@/lib/history';
import { activityDays, homeCounts, streakDays } from '@/lib/stats';
import { wDone, wLastOpen, wNextLabel, wNextPick, wSubName, wTopicTally } from '@/lib/wcover';
import { writtenDue } from '@/lib/written';
import { running, wRunning } from '@/state/session';
import { useProgress, useSettings } from '@/state/store';
import { useHist, useIdMaps, useSource, visibleIn } from '@/features/mcq/data';
import { ALL_SEGMENT, subHref } from '@/features/mcq/routes';
import { coverOf, useCovered } from '@/features/mcq/ticks';
import { useScopeCover, useStartScoped, v2WrittenPath } from '@/features/written/cover';
import { useWrittenProg } from '@/features/written/data';

type Step = { key: string; icon: string; title: string; note: string; href?: string; onPress?: () => void; action: string; done?: boolean };

function StepRow({ s }: { s: Step }) {
  return (
    <View testID={`v2t-step-${s.key}`} className="flex-row items-center gap-3 border-b border-line py-3 last:border-b-0">
      <View className={`h-10 w-10 items-center justify-center rounded-full ${s.done ? 'bg-okbg' : 'bg-soft'}`}>
        <Text className="text-[1.15rem]">{s.done ? '✓' : s.icon}</Text>
      </View>
      <View className="flex-1">
        <Txt b tone={s.done ? 'text-ok' : 'text-ink'}>{s.title}</Txt>
        <Muted size="text-[0.85rem]">{s.note}</Muted>
      </View>
      <Button size="sm" variant={s.done ? 'default' : 'primary'} href={s.href as Href | undefined} onPress={s.onPress} testID={`v2t-go-${s.key}`}>{s.action}</Button>
    </View>
  );
}

function Meter({ label, done, total, href, testID }: { label: string; done: number; total: number; href: string; testID: string }) {
  const pct = total ? Math.round(done / total * 100) : 0;
  return (
    <Card testID={testID}>
      <Row between><Txt b>{label}</Txt><Txt tone="text-mut">{pct}%</Txt></Row>
      <View className="my-2"><ProgressBar value={total ? done / total : 0} /></View>
      <Row between><Muted size="text-[0.85rem]">{done}/{total}</Muted><Button size="xs" href={href as Href}>Open</Button></Row>
    </Card>
  );
}

/* /v2: one screen that says what to do today — revision, the subject loops (MCQ and written) and the daily tests */
export function TodayScreen() {
  const index = useIndex().data;
  const maps = useIdMaps();
  const src = useSource();
  const s = useSettings();
  const hist = useHist();
  const cov = useCovered();
  const results = useProgress(st => st.results);
  const practice = useProgress(st => st.practice);
  const written = useProgress(st => st.written);
  const writtenResults = useProgress(st => st.writtenResults);
  const wprog = useWrittenProg();
  const start = useStartScoped();
  const [exam] = useState(() => !!running());
  const [wexam] = useState(() => !!wRunning());
  const today = ymd();

  const counts = useMemo(() => homeCounts({ results, practice }, today), [results, practice, today]);
  const streak = useMemo(() => streakDays(activityDays({ results, practice, written, writtenResults }), today), [results, practice, written, writtenResults, today]);
  const due = useMemo(() => (maps ? dueToday(hist, maps.mcq, visibleIn(maps.mcq, src), today).length : 0), [maps, hist, src, today]);
  const wdue = useMemo(() => (maps ? writtenDue(wprog, maps.written, today).length : 0), [maps, wprog, today]);
  const tally = useMemo(() => (maps ? wTopicTally(maps.written, wprog) : null), [maps, wprog]);

  const mcq = useMemo(() => {
    if (!index || !cov.pool) return null;
    let total = 0, done = 0;
    mcqTopicCounts(index, src).forEach(({ key }) => {
      const c = coverOf(cov, key, '');
      if (c) { total += c.total; done += c.done; }
    });
    const open = [...results].sort((a, b) => (a.submitted_at < b.submitted_at ? 1 : -1))
      .map(r => scopeOf(r)).filter((x): x is NonNullable<typeof x> => !!x)
      .map(x => ({ x, c: coverOf(cov, x.topic, x.sub) })).find(o => o.c && o.c.left.length);
    return { total, done, open };
  }, [index, cov, src, results]);

  const openScope = useMemo(() => wLastOpen(writtenResults)[0] ?? null, [writtenResults]);
  const { list: openList, cover: openCover } = useScopeCover(openScope);

  if (!index || !maps || !tally) {
    return <Page><Card><Skeleton width="40%" height={22} /><View className="mt-2"><Skeleton width="70%" /></View></Card><SkeletonTiles count={4} /></Page>;
  }

  const wCounts = writtenTopicCounts(index);
  const wTotal = wCounts.reduce((a, c) => a + c.n, 0);
  let wDoneN = 0;
  tally.forEach(v => { wDoneN += v.done; });
  const nextSubject = wCounts.filter(c => !GENERAL.includes(c.key)).find(c => (tally.get(c.key)?.done || 0) < c.n);
  const left = s.examDate ? days(today, s.examDate) : null;

  const steps: Step[] = [];
  if (due) steps.push({ key: 'mcq-rev', icon: '🔁', title: `Revise ${due} MCQ`, note: 'Questions due for revision today', href: '/wrong', action: 'Revise' });
  if (wdue) steps.push({ key: 'w-rev', icon: '🔁', title: `Revise ${wdue} written`, note: 'Written answers due for revision today', href: '/wdue', action: 'Revise' });
  if (mcq?.open?.c) {
    const { x, c } = mcq.open;
    steps.push({ key: 'mcq-cover', icon: '📚', title: `Subject Care: ${tn(x.topic)} › ${x.sub || ALL_QUESTIONS}`, note: `${c.left.length} left — ${c.done}/${c.total} correct in exams`,
      href: subHref(x.topic, x.sub || ALL_SEGMENT), action: 'Continue' });
  } else steps.push({ key: 'mcq-cover', icon: '📚', title: 'Subject Care (MCQ)', note: 'Pick a subtopic and take its exam until it earns the green ✓', href: '/v2/practice', action: 'Start' });
  if (openScope && openCover && openList && !wDone(openCover)) {
    const pick = wNextPick(openCover, 5);
    steps.push({ key: 'w-cover', icon: '✍️', title: `Written: ${tn(openScope.topic)} › ${wSubName(openScope.sub)}`,
      note: `${wNextLabel(pick)} · ${openCover.done}/${openCover.total} got right`, onPress: () => start(openScope, pick.ids, openList, true), action: 'Start' });
  } else if (nextSubject) {
    const t = tally.get(nextSubject.key);
    steps.push({ key: 'w-cover', icon: '✍️', title: `Written: ${tn(nextSubject.key)}`, note: `${t?.done || 0}/${nextSubject.n} got right — pick a subtopic`,
      href: v2WrittenPath(nextSubject.key), action: 'Open' });
  }
  const daily = counts.done.has('daily-' + today);
  steps.push({ key: 'daily', icon: '📝', title: "Today's IT Model Test", note: '50 questions · 40 min', href: '/preset/daily', action: daily ? 'Again' : 'Start', done: daily });
  steps.push({ key: 'w-daily', icon: '🖊️', title: 'Daily Written Exam', note: '5 IT questions · 45 min · mark it yourself or with AI', href: '/wexam/daily', action: 'Start' });

  return (
    <Page>
      {wexam && <Card><Row between><Txt b>A written exam is in progress</Txt><Button variant="primary" href="/wrunning">Go back</Button></Row></Card>}
      {exam && <Card><Row between><Txt b>An exam is in progress</Txt><Button variant="primary" href="/exam">Go back</Button></Row></Card>}
      <Card testID="v2t-head">
        <Row between className="flex-wrap">
          <View className="shrink">
            <Heading>Today</Heading>
            <Muted testID="v2t-line">
              {left !== null && left >= 0 ? `${left} day${left === 1 ? '' : 's'} to your exam · ` : ''}{streak}-day streak · {counts.examsToday} exam{counts.examsToday === 1 ? '' : 's'} today
            </Muted>
          </View>
          {left === null || left < 0 ? <Button size="sm" href="/routine" testID="v2t-date">Set exam date</Button> : null}
        </Row>
      </Card>
      <Card testID="v2t-plan">
        <Heading level={2}>Today's plan</Heading>
        {steps.map(st => <StepRow key={st.key} s={st} />)}
      </Card>
      <Grid min={240}>
        {mcq ? <Meter testID="v2t-mcq" label="MCQ correct in exams" done={mcq.done} total={mcq.total} href="/v2/practice" /> : <Card><Skeleton width="60%" /></Card>}
        <Meter testID="v2t-written" label="Written got right" done={wDoneN} total={wTotal} href="/v2/written" />
      </Grid>
    </Page>
  );
}
