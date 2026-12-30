import { useEffect, useState, type ReactNode } from 'react';
import { View } from 'react-native';
import { useIndex } from '@/data/queries';
import { useCourseTab } from '@/features/course/gate';
import { studyTiles } from '@/features/content/study';
import { fmtTime } from '@/lib/dates';
import { secondsLeft } from '@/lib/exam';
import { examPath, wexamPath } from '@/lib/uiMode';
import {
  toV4, V4_COURSE, V4_MCQ_CUSTOM, V4_RESULTS, V4_SEARCH, V4_W_CUSTOM, V4_WEAK_MCQ, V4_WEAK_W, v4McqCare, v4McqJobs, v4McqRead, v4WCare, v4WJobs, v4WRead,
} from '@/lib/v4paths';
import type { Tick } from '@/lib/wcover';
import { running, wRunning } from '@/state/session';
import { useProgress } from '@/state/store';
import { Btn, Card, ErrorState, Icon, ListGroup, ListRow, Section, T, useDesktop, type IconName } from '../kit';
import { PageHeader } from '../shell/PageHeader';
import { NO_TICKS, WithTicks, type SectionTicks } from '../shell/ticks';
import type { ScreenProps } from '../shell/types';
import { HOME } from './copy';

/* /v4: Continue (running exams) first, then the MCQ and Written sections with their Subject Care and Reading mode ticks and Custom Exam,
   the Library, and Exam History / Search / Video course. One column on phones, two from 1024 px. */

interface Run { minutes: number; startedAt: number; title: string }

/* the time left of a running exam, ticking each second */
function TimeLeft({ run, testID }: { run: Run; testID: string }) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  return (
    <View className="flex-row items-center gap-1.5">
      <Icon name="clock" size={16} tone="sub" />
      <T v="caption" tone="sub" testID={testID} className="tabular-nums">{HOME.left(fmtTime(secondsLeft(run, now)))}</T>
    </View>
  );
}

/* a stored running exam worth a Continue card: a broken record (no ids, no answers, a time that is not a number) would
   show "NaN:NaN left", so it gets no card */
const fin = (x: unknown): boolean => typeof x === 'number' && Number.isFinite(x);
function runOk<R extends object>(r: R | null, answers: boolean): R | null {
  const o = r as Record<string, unknown> | null;
  if (!o || typeof o !== 'object' || !Array.isArray(o.ids) || !fin(o.minutes) || !fin(o.startedAt)) return null;
  if (answers && (!o.answers || typeof o.answers !== 'object')) return null;
  return r;
}

function RunningCard({ run, text, href, testID }: { run: Run; text: string; href: string; testID: string }) {
  return (
    <Card testID={testID} className="flex-row flex-wrap items-center justify-between gap-3">
      <View className="min-w-0 flex-1 gap-1" style={{ minWidth: 160 }}>
        <T v="label" tone="sub">{text}</T>
        <T v="body" b numberOfLines={2}>{run.title}</T>
        <TimeLeft run={run} testID={`${testID}-left`} />
      </View>
      <Btn variant="primary" icon="chevron" href={href} testID={`${testID}-resume`}>{HOME.resume}</Btn>
    </Card>
  );
}

/* the status of a tick row: nothing until the tick hooks have loaded */
const tickStatus = (t: Tick, loaded: boolean) => (loaded ? { done: t.done, progress: t.done ? null : t.progress } : null);

type Kind = 'mcq' | 'w';

function ModeSection({ kind, ticks }: { kind: Kind; ticks: SectionTicks }) {
  const loaded = ticks !== NO_TICKS;
  const t = kind === 'mcq' ? ticks.mcq : ticks.written;
  const n = HOME.notes[kind];
  const links = kind === 'mcq'
    ? { care: v4McqCare(), read: v4McqRead(), jobs: v4McqJobs(), custom: V4_MCQ_CUSTOM, weak: V4_WEAK_MCQ }
    : { care: v4WCare(), read: v4WRead(), jobs: v4WJobs(), custom: V4_W_CUSTOM, weak: V4_WEAK_W };
  const id = `v4-home-${kind}`;
  return (
    <Section title={kind === 'mcq' ? HOME.mcq : HOME.written} testID={id}>
      <ListGroup>
        <ListRow title={HOME.care} meta={n.care} href={links.care} status={tickStatus(t.care, loaded)} icon="grid" testID={`${id}-care`} />
        <ListRow title={HOME.read} meta={n.read} href={links.read} status={tickStatus(t.read, loaded)} icon="library" testID={`${id}-read`} />
        <ListRow title={HOME.jobs} meta={n.jobs} href={links.jobs} icon="jobs" testID={`${id}-jobs`} />
        <ListRow title={HOME.custom} meta={n.custom} href={links.custom} icon="plus" testID={`${id}-custom`} />
        <ListRow title={HOME.weak} meta={n.weak} href={links.weak} icon="weak" testID={`${id}-weak`} />
      </ListGroup>
    </Section>
  );
}

const STUDY_ICON: Record<string, IconName> = { hn: 'written', sg: 'star', vv: 'me' };

function Library() {
  const index = useIndex();
  const tiles = studyTiles(index.data);
  if (index.isError) {
    return <Section title={HOME.library} testID="v4-home-library"><ErrorState onRetry={() => { index.refetch(); }} /></Section>;
  }
  if (!tiles.length) return null;
  return (
    <Section title={HOME.library} testID="v4-home-library">
      <ListGroup>
        {tiles.map(t => (
          <ListRow key={t.key} title={t.title} meta={t.note} href={toV4(t.href)} icon={STUDY_ICON[t.key]} testID={`v4-home-${t.key}`} />
        ))}
      </ListGroup>
    </Section>
  );
}

function More() {
  const results = useProgress(s => s.results.length + s.writtenResults.length);
  const course = useCourseTab();
  return (
    <Section title={HOME.more} testID="v4-home-more">
      <ListGroup>
        <ListRow title={HOME.history} meta={HOME.exams(results)} href={V4_RESULTS} icon="history" testID="v4-home-history" />
        <ListRow title={HOME.search} meta={HOME.searchNote} href={V4_SEARCH} icon="search" testID="v4-home-search" />
        {course.show ? <ListRow title={HOME.course} meta={HOME.courseNote} href={V4_COURSE} icon="course" testID="v4-home-course" /> : null}
      </ListGroup>
    </Section>
  );
}

function Columns({ left, right }: { left: ReactNode; right: ReactNode }) {
  const desk = useDesktop();
  if (!desk) return <View>{left}{right}</View>;
  return (
    <View className="flex-row items-start gap-6">
      <View className="min-w-0 flex-1">{left}</View>
      <View className="min-w-0 flex-1">{right}</View>
    </View>
  );
}

export function Home(_: ScreenProps) {
  const [exam] = useState(() => runOk(running(), true));
  const [wexam] = useState(() => runOk(wRunning(), false));
  const desk = useDesktop();
  return (
    <View testID="v4-home">
      <PageHeader title={HOME.title} crumbs={false} />
      {exam || wexam ? (
        <Section title={HOME.cont} testID="v4-home-continue">
          <View className={desk ? 'flex-row gap-6' : 'gap-3'}>
            {exam ? (
              <View className={desk ? 'min-w-0 flex-1' : ''}>
                <RunningCard run={exam} text={HOME.mcqRunning} href={examPath('v4')} testID="v4-home-running" />
              </View>
            ) : null}
            {wexam ? (
              <View className={desk ? 'min-w-0 flex-1' : ''}>
                <RunningCard run={wexam} text={HOME.wRunning} href={wexamPath('v4')} testID="v4-home-wrunning" />
              </View>
            ) : null}
            {/* one running exam keeps to the left column instead of stretching over the page */}
            {desk && !(exam && wexam) ? <View className="min-w-0 flex-1" /> : null}
          </View>
        </Section>
      ) : null}
      <T v="body" tone="sub" className="mb-5">{HOME.intro}</T>
      <WithTicks render={ticks => (
        <Columns left={<ModeSection kind="mcq" ticks={ticks} />} right={<ModeSection kind="w" ticks={ticks} />} />
      )} />
      <Columns left={<Library />} right={<More />} />
    </View>
  );
}
