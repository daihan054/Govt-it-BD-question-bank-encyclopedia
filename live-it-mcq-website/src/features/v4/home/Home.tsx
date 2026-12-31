import { useEffect, useState, type ReactNode } from 'react';
import { View } from 'react-native';
import { useIndex } from '@/data/queries';
import { useCourseTab } from '@/features/course/gate';
import { studyTiles } from '@/features/content/study';
import { fmtTime, ymd } from '@/lib/dates';
import { secondsLeft } from '@/lib/exam';
import type { RatingEntry } from '@/lib/rating';
import { examPath, wexamPath } from '@/lib/uiMode';
import {
  toV4, V4_COURSE, V4_MCQ_CUSTOM, V4_RESULTS, V4_SEARCH, V4_W_CUSTOM, V4_WEAK_MCQ, V4_WEAK_W, v4McqCare, v4McqJobs, v4McqRead, v4Result, v4WCare, v4WJobs, v4WRead, v4WResult,
} from '@/lib/v4paths';
import type { Tick } from '@/lib/wcover';
import { running, wRunning } from '@/state/session';
import { useProgress } from '@/state/store';
import { Btn, Card, ErrorState, Icon, ListGroup, ListRow, Section, Skeleton, T, Title, useDesktop, type IconName } from '../kit';
import { RankIcon, RankText, RatingHero, signed, useMyName, useRating } from '../rating';
import { NO_TICKS, WithTicks, type SectionTicks } from '../shell/ticks';
import type { ScreenProps } from '../shell/types';
import { HOME } from './copy';
import { FlashHomeCard } from './FlashHomeCard';

/* /v4: the greeting with the user's rank, Exam History and the rating, then Continue (running exams), the Flashcards
   reminder, the MCQ and Written
   sections with their Subject Care and Reading mode ticks and Custom Exam, the Library, and Search / Video course.
   One column on phones, two from 1024 px. */

/* "Hi! Candidate Master Daihan": the page's H1, the rank and the name in the rank's colour */
function Greeting() {
  const rank = useRating()?.rank;
  const name = useMyName();
  const desk = useDesktop();
  const size = desk ? 40 : 32;
  return (
    <View className="mb-4 flex-row items-center gap-3" testID="rating-greeting">
      <View style={{ width: size, height: size }}>{rank ? <RankIcon rank={rank.key} size={size} /> : null}</View>
      <Title level={1} testID="v4-h1" className="min-w-0 flex-1">
        {HOME.hi}
        {rank ? <RankText v="h1" b rank={rank.key}>{`${rank.name} ${name}`}</RankText> : name}
      </Title>
    </View>
  );
}

const RECENT = 3;

/* one of the last exams: title, date and score, and the points it paid */
function RecentRow({ e, score }: { e: RatingEntry; score: string }) {
  return (
    <ListRow href={(e.kind === 'written' ? v4WResult : v4Result)(e.file)} testID="v4-home-recent" chevron={false}
      title={<T b numberOfLines={1}>{e.title}</T>}
      meta={(
        <View className="flex-row flex-wrap gap-x-3">
          <T v="caption" tone="sub">{ymd(new Date(e.at))}</T>
          <T v="caption" tone="sub">{score}</T>
        </View>
      )}
      right={e.rated
        ? <T v="label" b tone={e.delta > 0 ? 'ok' : e.delta < 0 ? 'no' : 'sub'} testID="v4-home-recent-delta" className="shrink-0 tabular-nums">{HOME.pts(signed(e.delta))}</T>
        : <T v="caption" tone="sub" testID="v4-home-recent-delta" className="shrink-0">{HOME.unrated}</T>} />
  );
}

/* Exam History, first on the page: the link with the count, then the last exams */
function HistoryCard() {
  const results = useProgress(s => s.results);
  const written = useProgress(s => s.writtenResults);
  const rating = useRating();
  const n = results.length + written.length;
  const last = rating ? rating.entries.slice(-RECENT).reverse() : [];
  const scoreOf = (e: RatingEntry) => {
    const r = (e.kind === 'written' ? written : results).find(x => x.file === e.file);
    return r ? `${r.score}/${r.max_score}` : '';
  };
  return (
    <ListGroup testID="v4-home-history-card" className="grow">
      <ListRow title={HOME.history} meta={rating ? HOME.exams(n) : HOME.loading} href={V4_RESULTS} icon="history" testID="v4-home-history" />
      {rating ? last.map(e => <RecentRow key={`${e.kind} ${e.file}`} e={e} score={scoreOf(e)} />)
        : Array.from({ length: RECENT }, (_, i) => (
          <View key={i} className="h-[68px] justify-center gap-2 px-4"><Skeleton width="60%" height={14} /><Skeleton width="35%" height={10} /></View>
        ))}
      {rating && !last.length ? <View className="px-4 py-4"><T v="label" tone="sub">{HOME.noExams}</T></View> : null}
    </ListGroup>
  );
}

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
  const course = useCourseTab();
  return (
    <Section title={HOME.more} testID="v4-home-more">
      <ListGroup>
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
  /* phone: Exam History stays first, then the running exam (its clock is ticking), the Flashcards reminder, then the
     rating; desktop shows it all at once */
  const cont = exam || wexam ? (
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
  ) : null;
  return (
    <View testID="v4-home">
      <Greeting />
      {/* both cards of the row are as high as the higher one */}
      <View className={desk ? 'mb-6 flex-row items-stretch gap-6' : 'mb-6 gap-3'} testID="v4-home-top">
        <View className={desk ? 'min-w-0 flex-1' : ''}><HistoryCard /></View>
        {desk ? null : cont}
        {desk ? null : <FlashHomeCard />}
        <View className={desk ? 'min-w-0 flex-1' : ''}><RatingHero /></View>
      </View>
      {desk ? cont : null}
      {desk ? <FlashHomeCard className="mb-6" /> : null}
      <T v="body" tone="sub" className="mb-5">{HOME.intro}</T>
      <WithTicks render={ticks => (
        <Columns left={<ModeSection kind="mcq" ticks={ticks} />} right={<ModeSection kind="w" ticks={ticks} />} />
      )} />
      <Columns left={<Library />} right={<More />} />
    </View>
  );
}
