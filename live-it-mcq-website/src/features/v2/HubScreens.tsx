import type { Href } from 'expo-router';
import { View } from 'react-native';
import { Band } from '@/components/Band';
import { Card } from '@/components/Card';
import { Grid } from '@/components/Grid';
import { Page } from '@/components/Page';
import { SkeletonTiles } from '@/components/Skeleton';
import { StatTiles } from '@/components/StatTiles';
import { Tile } from '@/components/Tile';
import { Heading, Muted } from '@/components/Txt';
import { useIndex } from '@/data/queries';
import { findMcqTopic, mcqTopicCounts, visibleMcqCount, type Count } from '@/data/select';
import { GENERAL, tn } from '@/lib/bn';
import { courseDone } from '@/lib/course';
import { ymd } from '@/lib/dates';
import { examMinutes } from '@/lib/settings';
import { homeCounts } from '@/lib/stats';
import { useProgress, useSettings } from '@/state/store';
import { useAccount } from '@/state/useSync';
import { AccountCard, displayName, LocalNameCard } from '@/features/account/AccountCard';
import { SettingsForm } from '@/features/account/SettingsForm';
import { useProfileStats } from '@/features/account/useStats';
import { useCourseTab, useCourseVideos } from '@/features/course/gate';
import { useSavedExams, useSource } from '@/features/mcq/data';
import { LESSONS } from '@/features/mcq/lessons';
import { courseClasses } from '@/features/mcq/routinePlan';
import { progressOf, topicDone, useCovered } from '@/features/mcq/ticks';

/* /v2/practice: Subject Care (MCQ) with its ✓ and % badges, then the other ways to study */
export function V2Practice() {
  const index = useIndex().data;
  const src = useSource();
  const cov = useCovered();
  const bookmarks = useProgress(s => s.bookmarks.length);
  const course = useProgress(s => s.course);
  const withVideo = !!useCourseVideos();
  if (!index) return <Page><SkeletonTiles count={12} /></Page>;
  const list = mcqTopicCounts(index, src);
  const notes = index.handnotes.reduce((a, g) => a + g.docs.length, 0);
  const group = (title: string, rows: Count[]) => (
    <>
      <Band>{title}</Band>
      <Grid testID="v2p-subjects">
        {rows.map(({ key, n }) => (
          <Tile key={key} href={`/topic/${key}` as Href} title={tn(key)} note={`${n} question${n === 1 ? '' : 's'}`} testID={`v2p-${key}`}
            done={topicDone(findMcqTopic(index, key), src, cov)} progress={progressOf(cov, key, '')} />
        ))}
      </Grid>
    </>
  );
  return (
    <Page>
      <Card>
        <Heading>Practice</Heading>
        <Muted>Subject Care: open a subject, take a subtopic exam, then retake the wrong and unanswered until it shows a green ✓.</Muted>
      </Card>
      {group('Subject Care · IT', list.filter(t => !GENERAL.includes(t.key)))}
      {group('Subject Care · General', list.filter(t => GENERAL.includes(t.key)))}
      <Band>More ways to study</Band>
      <Grid>
        <Tile href="/wrong" title="Wrong and skipped" note="Your mistakes and today's revision" />
        <Tile href="/favorites" title="Favourite questions" note={`${bookmarks} question${bookmarks === 1 ? '' : 's'}`} />
        <Tile href="/search" title="Smart Search" note={`Search ${visibleMcqCount(index, src)} questions`} />
        <Tile href="/jobs" title="Job Solutions" note="Questions from specific past exams" />
        <Tile href="/handnotes" title="Hand Notes" note={`${notes} topics, explained in detail`} />
        <Tile href="/suggestions" title="Suggestions" note={`${index.suggestions.length} job-wise suggestion packs`} />
        <Tile href="/viva" title="Viva Experience" note={`${index.viva.items.length} questions and answers`} />
        <Tile href="/routine" title="Routine" note="A study plan built around your exam date" />
        {withVideo && <Tile href="/course" title="Video course" note={`${courseDone(course, LESSONS)}/${courseClasses().length} classes done`} />}
        <Tile href="/info" title="Info Panel" note="Current affairs and quick facts" />
      </Grid>
    </Page>
  );
}

/* /v2/mock: every exam in one place */
export function V2Mock() {
  const results = useProgress(s => s.results);
  const practice = useProgress(s => s.practice);
  const s = useSettings();
  const saved = useSavedExams();
  const today = ymd();
  const done = homeCounts({ results, practice }, today).done;
  return (
    <Page>
      <Card>
        <Heading>Mock exams</Heading>
        <Muted>Timed papers with your own marking rules (Settings: marks, negative marking, time per question).</Muted>
      </Card>
      <Band>MCQ model tests</Band>
      <Grid testID="v2m-mcq">
        <Tile href="/preset/daily" title="Today's IT Model Test" note="50 questions · 40 min" done={done.has('daily-' + today)} doneLabel="Taken today" />
        <Tile href="/preset/general" title="Today's General Test" note="GK, Bangla, English, Math · 30 questions" done={done.has('general-' + today)} doneLabel="Taken today" />
        <Tile href="/preset/bbad" title="Full Model Test (BB AD)" note="100 questions · 100 min" />
        <Tile href="/preset/mixed" title="Full Model Test (Govt IT)" note="100 questions · 90 min" />
        {saved.map(e => (
          <Tile key={e.id} href={`/saved/${encodeURIComponent(e.id)}` as Href} title={e.title} done={done.has(e.id)} doneLabel="Taken"
            note={`${e.ids.length} questions · ${Math.round(examMinutes(e.ids.length, s))} min`} />
        ))}
        <Tile href="/custom" title="Custom Exam" note="Quick: just pick topics" />
        <Tile href="/quiz" title="Quiz Master" note="Build your own quiz by subject and subtopic" />
      </Grid>
      <Band>Written exams</Band>
      <Grid>
        <Tile href="/wexam/daily" title="Daily Written" note="5 IT questions · 45 min · 50 marks" />
        <Tile href="/wexam/half" title="Half Written Test" note="8 questions · 90 min · 80 marks" />
        <Tile href="/wexam/full" title="Full Written Test" note="10 questions · 3 hours · 100 marks" />
        <Tile href="/wcustom" title="Custom Written Exam" note="Your own topics, question count and time" />
      </Grid>
      <Band>Results</Band>
      <Grid>
        <Tile href="/results" title="Exam History" note={`${results.length} exam${results.length === 1 ? '' : 's'} · results and progress`} />
        <Tile href="/compass" title="Compass" note="Topic heat map and readiness" />
      </Grid>
    </Page>
  );
}

/* /v2/me: account, stats and the same global settings as the ⚙ drawer */
export function V2Me() {
  const acc = useAccount();
  const local = useProgress(s => s.mode) === 'local';
  const name = displayName(useSettings().profileName, acc, local);
  const st = useProfileStats();
  const course = useCourseTab();
  return (
    <Page>
      <Heading className="block">Me</Heading>
      {local ? <LocalNameCard name={name} /> : <AccountCard acc={acc} name={name} />}
      <Card testID="v2me-stats">
        <Heading level={2}>Stats</Heading>
        {st ? (
          <StatTiles items={[
            { value: st.exams, label: 'total exams' },
            { value: `${st.accPct}%`, label: 'accuracy' },
            { value: `${st.cover}%`, label: 'bank covered' },
            { value: st.streak, label: 'day streak 🔥' },
            { value: st.wgraded, label: 'written graded' },
            { value: st.mastered, label: 'topics mastered' },
          ]} />
        ) : <SkeletonTiles count={6} min={110} />}
      </Card>
      <Grid>
        <Tile href="/results" title="Exam History" note="All results in detail" />
        <Tile href="/awards" title="Awards" note="Streak and badges" />
        <Tile href="/compass" title="Compass" note="Topic heat map and readiness" />
        {course.admin && <Tile href="/admin" title="Admin" note="Course requests" />}
      </Grid>
      <View className="mt-3.5">
        <Heading level={2} className="mb-2 block">Settings</Heading>
        <SettingsForm />
      </View>
    </Page>
  );
}
