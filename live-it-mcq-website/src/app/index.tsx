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
      <Button variant="primary" href={href as never}>ফিরে যান</Button>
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
      {wexam && <RunningCard text="একটি written পরীক্ষা চলছে" href="/wrunning" />}
      {exam && <RunningCard text="একটি পরীক্ষা চলছে" href="/exam" />}
      <Card>
        <View className="flex-row flex-wrap items-center justify-between gap-2.5">
          <View className="shrink">
            <Heading>আজকের কাজ</Heading>
            <Muted testID="today-line">
              পরীক্ষা দিয়েছেন {counts.examsToday} টি · practice {counts.practised} টি · MCQ revision {due} টি · written revision {wdue} টি
              {left !== null && left >= 0 ? <> · পরীক্ষার বাকি <B>{left}</B> দিন</> : null}
            </Muted>
          </View>
          {now
            ? <Button variant="primary" href="/routine">{`আজ (দিন ${now.day}): ${now.units.length ? now.units.map(u => (withVideo && u.v ? 'Class ' + u.v + ' · ' : '') + u.it).join(' + ') : 'Revision + Full Model Test'}`}</Button>
            : <Button href="/routine">রুটিন বানান</Button>}
        </View>
      </Card>

      <Band>Exam Section</Band>
      <Grid>
        <Tile href="/preset/daily" title={'আজকের IT Model Test' + (done.has('daily-' + today) ? ' ✓' : '')} note="৫০ প্রশ্ন · ৪০ মিনিট" />
        <Tile href="/preset/general" title={'আজকের General Test' + (done.has('general-' + today) ? ' ✓' : '')} note="GK, বাংলা, English, গণিত · ৩০ প্রশ্ন" />
        <Tile href="/preset/bbad" title="Full Model Test (BB AD)" note="১০০ প্রশ্ন · ১০০ মিনিট" />
        <Tile href="/preset/mixed" title="Full Model Test (Govt IT)" note="১০০ প্রশ্ন · ৯০ মিনিট" />
        {saved.map(e => (
          <Tile key={e.id} href={`/saved/${encodeURIComponent(e.id)}`} title={e.title + (done.has(e.id) ? ' ✓' : '')}
            note={`যাচাই করে সেভ করা · ${e.ids.length} প্রশ্ন · ${Math.round(examMinutes(e.ids.length, s))} মিনিট`} />
        ))}
        <Tile href="/quiz" title="Quiz Master" note="সাবজেক্ট ও সাবটপিক ধরে নিজের কুইজ" />
        <Tile href="/custom" title="Custom Exam" note="শুধু topic বেছে দ্রুত" />
      </Grid>

      <Band>Study Section</Band>
      <Grid>
        <Tile href="/subjects" title="সাবজেক্ট কেয়ার" note="topic ও subtopic ধরে practice" />
        <Tile href="/jobs" title="জব সল্যুশন" note="আগের নির্দিষ্ট পরীক্ষার প্রশ্ন" />
        <Tile href="/wrong" title="ভুল ও বাদ দেওয়া" note={`আজ revision: ${due} টি`} />
        <Tile href="/favorites" title="পছন্দের প্রশ্ন" note={`${bookmarks.length} টি`} />
        <Tile href="/routine" title="রুটিন" note="পরীক্ষার তারিখ ধরে পড়ার পরিকল্পনা" />
        {withVideo && <Tile href="/course" title="Video course" note={`${courseDone(course, LESSONS)}/${classes.length} class সম্পন্ন · যেখানে থেমেছিলেন সেখান থেকে`} />}
        <Tile href="/search" title="স্মার্ট সার্চ" note={`${visibleMcqCount(index, src)} টি প্রশ্নে খুঁজুন`} />
        <Tile href="/results" title="Exam History (রেজাল্ট ও অগ্রগতি)" note={`${results.length} টি পরীক্ষা`} />
      </Grid>

      <Band>অগ্রগতি ও তথ্য</Band>
      <Grid>
        <Tile href="/compass" title="প্রস্তুতি (Compass)" note="topic heat map ও readiness" />
        <Tile href="/awards" title="অর্জন (Awards)" note={`streak ${streak} দিন · badges`} />
        <Tile href="/info" title="তথ্য প্যানেল" note="কারেন্ট অ্যাফেয়ার্স ও দ্রুত তথ্য" />
      </Grid>

      <Band>Written Section</Band>
      <Grid>
        <Tile href="/wexam/daily" title="দৈনিক Written পরীক্ষা" note="৫টি IT প্রশ্ন · ৪৫ মিনিট · খাতায় লিখে নিজে নম্বর" />
        {now && now.topic
          ? <Tile href={`/w/${now.topic}/*` as never} title="আজকের written practice" note={tn(now.topic)} />
          : <Tile href="/wsubjects" title="Written practice" note="topic ধরে" />}
        <Tile href="/wdue" title="Written revision" note={wdue + ' টি আজ'} />
        <Tile href="/written" title="সব Written" note={index.written.count + ' টি প্রশ্ন ও মডেল উত্তর'} />
      </Grid>

      <Band>নোট, সাজেশন ও ভাইভা</Band>
      <Grid>
        <Tile href="/handnotes" title="হ্যান্ড নোট" note={`${notes} টি টপিক — বিস্তারিত পড়ে বোঝার জন্য`} />
        <Tile href="/suggestions" title="সাজেশন" note={`${index.suggestions.length} টি চাকরির MCQ ও Written সাজেশন প্যাক`} />
        <Tile href="/viva" title="ভাইভা অভিজ্ঞতা" note={`${index.viva.items.length} টি প্রশ্নোত্তর`} />
      </Grid>
    </Page>
  );
}
