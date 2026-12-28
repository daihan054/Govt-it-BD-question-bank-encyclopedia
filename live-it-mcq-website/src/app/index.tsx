import { useMemo, useState } from 'react';
import { View } from 'react-native';
import { Band } from '@/components/Band';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { Grid } from '@/components/Grid';
import { Page } from '@/components/Page';
import { Skeleton, SkeletonTiles } from '@/components/Skeleton';
import { Tile } from '@/components/Tile';
import { B, Heading, Muted, Txt } from '@/components/Txt';
import { useIndex } from '@/data/queries';
import { visibleMcqCount } from '@/data/select';
import { tn } from '@/lib/bn';
import { courseDone } from '@/lib/course';
import { days, ymd } from '@/lib/dates';
import { dueToday } from '@/lib/history';
import { examMinutes } from '@/lib/settings';
import { activityDays, homeCounts, streakDays } from '@/lib/stats';
import { writtenDue, writtenProgress } from '@/lib/written';
import { running, wRunning } from '@/state/session';
import { useProgress, useSettings } from '@/state/store';
import { useCourseVideos } from '@/features/course/gate';
import { useHist, useIdMaps, useSavedExams, useSource, visibleIn } from '@/features/mcq/data';
import { LESSONS } from '@/features/mcq/lessons';
import { courseClasses, routineDays } from '@/features/mcq/routinePlan';

function RunningCard({ text, href }: { text: string; href: string }) {
  return (
    <Card className="flex-row flex-wrap items-center justify-between gap-2.5">
      <Txt b>{text}</Txt>
      <Button variant="primary" href={href as never}>Go back</Button>
    </Card>
  );
}

export default function Home() {
  const index = useIndex().data;
  const maps = useIdMaps();
  const s = useSettings();
  const src = useSource();
  const hist = useHist();
  const results = useProgress(st => st.results);
  const practice = useProgress(st => st.practice);
  const written = useProgress(st => st.written);
  const writtenResults = useProgress(st => st.writtenResults);
  const bookmarks = useProgress(st => st.bookmarks);
  const course = useProgress(st => st.course);
  const saved = useSavedExams();
  const withVideo = !!useCourseVideos();
  const [exam] = useState(() => !!running());
  const [wexam] = useState(() => !!wRunning());
  const today = ymd();

  const counts = useMemo(() => homeCounts({ results, practice }, today), [results, practice, today]);
  const streak = useMemo(() => streakDays(activityDays({ results, practice, written, writtenResults }), today),
    [results, practice, written, writtenResults, today]);
  const due = useMemo(() => (maps ? dueToday(hist, maps.mcq, visibleIn(maps.mcq, src), today).length : 0), [maps, hist, src, today]);
  const wdue = useMemo(() => (maps ? writtenDue(writtenProgress(written), maps.written, today).length : 0), [maps, written, today]);
  const plan = useMemo(() => (index ? routineDays(s, index) : null), [index, s]);

  if (!index || !maps) {
    return (
      <Page>
        <Card><Skeleton width="40%" height={22} /><View className="mt-2"><Skeleton width="80%" /></View></Card>
        <SkeletonTiles count={7} />
      </Page>
    );
  }

  const now = plan && plan.find(p => p.date === today);
  const left = s.examDate ? days(today, s.examDate) : null;
  const classes = courseClasses();
  const notes = index.handnotes.reduce((a, g) => a + g.docs.length, 0);
  const done = counts.done;

  return (
    <Page>
      {wexam && <RunningCard text="A written exam is in progress" href="/wrunning" />}
      {exam && <RunningCard text="An exam is in progress" href="/exam" />}
      <Card>
        <View className="flex-row flex-wrap items-center justify-between gap-2.5">
          <View className="shrink">
            <Heading>Today's tasks</Heading>
            <Muted testID="today-line">
              Exams taken {counts.examsToday} · Practised {counts.practised} · MCQ revision {due} · Written revision {wdue}
              {left !== null && left >= 0 ? <> · <B>{left}</B> day{left === 1 ? '' : 's'} to the exam</> : null}
            </Muted>
          </View>
          {now
            ? <Button variant="primary" href="/routine">{`Today (day ${now.day}): ${now.units.length ? now.units.map(u => (withVideo && u.v ? 'Class ' + u.v + ' · ' : '') + u.it).join(' + ') : 'Revision + Full Model Test'}`}</Button>
            : <Button href="/routine">Make a routine</Button>}
        </View>
      </Card>

      <Band>Exam Section</Band>
      <Grid>
        <Tile href="/preset/daily" title={'Today\'s IT Model Test' + (done.has('daily-' + today) ? ' ✓' : '')} note="50 questions · 40 min" />
        <Tile href="/preset/general" title={'Today\'s General Test' + (done.has('general-' + today) ? ' ✓' : '')} note="GK, Bangla, English, Math · 30 questions" />
        <Tile href="/preset/bbad" title="Full Model Test (BB AD)" note="100 questions · 100 min" />
        <Tile href="/preset/mixed" title="Full Model Test (Govt IT)" note="100 questions · 90 min" />
        {saved.map(e => (
          <Tile key={e.id} href={`/saved/${encodeURIComponent(e.id)}`} title={e.title + (done.has(e.id) ? ' ✓' : '')}
            note={`Checked and saved · ${e.ids.length} questions · ${Math.round(examMinutes(e.ids.length, s))} min`} />
        ))}
        <Tile href="/quiz" title="Quiz Master" note="Build your own quiz by subject and subtopic" />
        <Tile href="/custom" title="Custom Exam" note="Quick: just pick topics" />
      </Grid>

      <Band>Study Section</Band>
      <Grid>
        <Tile href="/subjects" title="Subject Care" note="Practice by topic and subtopic" />
        <Tile href="/jobs" title="Job Solutions" note="Questions from specific past exams" />
        <Tile href="/wrong" title="Wrong and skipped" note={`Revision today: ${due}`} />
        <Tile href="/favorites" title="Favourite questions" note={`${bookmarks.length} question${bookmarks.length === 1 ? '' : 's'}`} />
        <Tile href="/routine" title="Routine" note="A study plan built around your exam date" />
        {withVideo && <Tile href="/course" title="Video course" note={`${courseDone(course, LESSONS)}/${classes.length} classes done · pick up where you left off`} />}
        <Tile href="/search" title="Smart Search" note={`Search ${visibleMcqCount(index, src)} questions`} />
        <Tile href="/results" title="Exam History (results and progress)" note={`${results.length} exam${results.length === 1 ? '' : 's'}`} />
      </Grid>

      <Band>Progress & Info</Band>
      <Grid>
        <Tile href="/compass" title="Compass" note="Topic heat map and readiness" />
        <Tile href="/awards" title="Awards" note={`${streak}-day streak · badges`} />
        <Tile href="/info" title="Info Panel" note="Current affairs and quick facts" />
      </Grid>

      <Band>Written Section</Band>
      <Grid>
        <Tile href="/wexam/daily" title="Daily Written Exam" note="5 IT questions · 45 min · write on paper, mark it yourself" />
        {now && now.topic
          ? <Tile href={`/w/${now.topic}/*` as never} title="Today's written practice" note={tn(now.topic)} />
          : <Tile href="/wsubjects" title="Written practice" note="By topic" />}
        <Tile href="/wdue" title="Written revision" note={wdue + ' due today'} />
        <Tile href="/written" title="All Written" note={index.written.count + ' questions with model answers'} />
      </Grid>

      <Band>Notes, Suggestions & Viva</Band>
      <Grid>
        <Tile href="/handnotes" title="Hand Notes" note={`${notes} topics, explained in detail`} />
        <Tile href="/suggestions" title="Suggestions" note={`${index.suggestions.length} job-wise MCQ and written suggestion packs`} />
        <Tile href="/viva" title="Viva Experience" note={`${index.viva.items.length} questions and answers`} />
      </Grid>
    </Page>
  );
}
