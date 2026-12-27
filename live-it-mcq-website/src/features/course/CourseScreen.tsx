import { useRouter, type Href } from 'expo-router';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Platform, Pressable, useWindowDimensions, View } from 'react-native';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { CourseItem } from '@/components/CourseItem';
import { Page } from '@/components/Page';
import { ProgressBar } from '@/components/ProgressBar';
import { Row } from '@/components/Row';
import { Skeleton } from '@/components/Skeleton';
import { B, Heading, Muted, Txt } from '@/components/Txt';
import { useIndex } from '@/data/queries';
import { tn } from '@/lib/bn';
import { classPct, courseDone, courseLessons, coursePct, courseSections, cstat, resumeLesson } from '@/lib/course';
import { progressStore, useProgress, useSettings } from '@/state/store';
import { ChipLink, topicHref } from './ChipLink';
import { useCourseAccess, type CourseVideos } from './access';
import { CourseLock } from './CourseLock';
import { CoursePlayer, driveId } from './CoursePlayer';
import { courseVideos } from './gate';
import type { Lesson } from './lessons';
import { lessonUnits, mcqCounts, writtenCounts, type UnitItem } from './routine';
import { useLessons } from './useLessons';

const href = (v: number) => `/course/${v}` as Href;

function toggleClass(v: number) {
  const s = progressStore.getState();
  const now = !cstat(s.course, v).done;
  s.markClass(v, now ? { done: true } : { done: false, t: 0 });
  s.saveCourse(true);
}

function Section({ name, list, cur, initiallyOpen }: { name: string; list: Lesson[]; cur: Lesson; initiallyOpen: boolean }) {
  const [open, setOpen] = useState(initiallyOpen);
  const course = useProgress(s => s.course);
  const done = list.filter(l => cstat(course, l.v as number).done).length;
  return (
    <View className="mt-2.5 border-b border-line" testID="csection">
      <Pressable onPress={() => setOpen(!open)} role="button" aria-expanded={open}
        className="flex-row justify-between gap-2 bg-soft px-3.5 py-2.5 web:cursor-pointer">
        <Txt b className="flex-1">{name}</Txt>
        <Txt size="text-[0.83rem]" className="leading-[1.55rem]">{done}/{list.length}</Txt>
      </Pressable>
      {open && list.map(l => {
        const s = cstat(course, l.v as number), p = classPct(s);
        return (
          <CourseItem key={l.v} href={href(l.v as number)} on={l === cur} done={!!s.done} testID={l === cur ? 'citem-on' : 'citem'}
            title={<><B>Class {l.v}</B> · {l.video}</>}
            onToggle={() => toggleClass(l.v as number)}
            toggleLabel={`Class ${l.v} ${s.done ? 'সম্পন্ন' : 'সম্পন্ন হয়নি'}`}
            note={!s.done && p ? `${p}% দেখা হয়েছে` : undefined} pct={!s.done && p ? p : undefined} />
        );
      })}
    </View>
  );
}

function Chips({ items, written }: { items: UnitItem[]; written?: boolean }) {
  return (
    <View className="flex-row flex-wrap">
      {items.map((x, i) => (
        <ChipLink key={i} href={topicHref(x.t, x.s, written)} written={written} count={x.n}>
          {x.s || tn(x.t) + ' — সব প্রশ্ন'}
        </ChipLink>
      ))}
    </View>
  );
}

type LessonsData = NonNullable<ReturnType<typeof useLessons>>;

const Loading = () => <Page wide><Skeleton width="100%" height={300} radius={12} /></Page>;

/* without the video list of an approved user only the lock card is shown: no lesson title, no player */
export function CourseScreen({ n }: { n?: string }) {
  const access = useCourseAccess();
  const videos = courseVideos(access);
  return videos ? <CourseLessons n={n} videos={videos} /> : <CourseLock access={access} />;
}

function CourseLessons({ n, videos }: { n?: string; videos: CourseVideos }) {
  const data = useLessons();
  return data ? <CourseView n={n} data={data} videos={videos} /> : <Loading />;
}

function CourseView({ n, data, videos }: { n?: string; data: LessonsData; videos: CourseVideos }) {
  const { LESSONS } = data;
  const LIST = useMemo(() => courseLessons(LESSONS), [LESSONS]);
  const SECTIONS = useMemo(() => courseSections(LESSONS), [LESSONS]);
  const router = useRouter();
  const hydrated = useProgress(s => s.hydrated);
  const course = useProgress(s => s.course);
  const { questionSource } = useSettings();
  const index = useIndex().data;
  const { width } = useWindowDimensions();
  const scroll = useRef<{ scrollTo(o: { y: number; animated: boolean }): void } | null>(null);
  const [ends, setEnds] = useState(0);
  const cur = LIST.find(l => l.v === +(n ?? NaN));

  useEffect(() => {
    if (!cur && hydrated) router.replace(href(resumeLesson(LESSONS, progressStore.getState().course).v as number));
  }, [cur, hydrated, router, LESSONS]);

  useEffect(() => {
    if (!cur || !hydrated) return;
    progressStore.getState().markClass(cur.v as number, {});
    progressStore.getState().saveCourse();
  }, [cur, hydrated, ends]);

  useEffect(() => { scroll.current?.scrollTo({ y: 0, animated: false }); }, [cur]);

  const unit = useMemo(() => {
    if (!index || !cur) return null;
    return lessonUnits(LESSONS, mcqCounts(index, questionSource), writtenCounts(index)).find(u => u.v === cur.v) || { m: [], wr: [] };
  }, [index, questionSource, cur, LESSONS]);

  if (!cur) return <Loading />;

  const total = LIST.length, i = LIST.indexOf(cur), prev = LIST[i - 1], next = LIST[i + 1], st = cstat(course, cur.v as number);
  const done = courseDone(course, LESSONS), pct = coursePct(done, total);
  const drive = driveId(cur, videos);
  const narrow = width <= 900;

  const toggleDone = () => {
    const s = progressStore.getState();
    const now = !cstat(s.course, cur.v as number).done;
    s.markClass(cur.v as number, { done: now });
    s.saveCourse(true);
    if (now && next) router.push(href(next.v as number));
    else { s.markClass(cur.v as number, {}); s.saveCourse(); }
  };

  const main = (
    <View className="min-w-0 flex-1" testID="cmain">
      <CoursePlayer key={`${cur.v}-${ends}`} lesson={cur} src={videos} onEnded={() => setEnds(e => e + 1)} />
      <View className="mb-2 mt-3.5 flex-row flex-wrap items-end justify-between gap-3">
        <View className="shrink">
          <Muted>Class {cur.v} / {total} · {cur.it}</Muted>
          <Txt b role="heading" aria-level={1} size="text-[1.35rem]" className="mt-0.5">{cur.video}</Txt>
        </View>
        <Row className="max-w-full shrink">
          {prev && <Button href={href(prev.v as number)} testID="cprev">← আগের</Button>}
          <Button variant={st.done ? 'ok' : 'default'} onPress={toggleDone} testID="cdone">
            {st.done ? '✓ সম্পন্ন' : 'সম্পন্ন হিসেবে চিহ্নিত করুন'}
          </Button>
          {next && <Button variant="primary" href={href(next.v as number)} testID="cnext">পরের class →</Button>}
        </Row>
      </View>
      {drive && <Muted className="mb-[6px]" testID="cdone-note">ভিডিও কতটুকু দেখা হলো তা Google Drive জানায় না, তাই দেখা শেষ হলে নিজে "সম্পন্ন" চাপুন বা তালিকায় টিক দিন।</Muted>}
      {unit && (unit.m.length > 0 || unit.wr.length > 0) && (
        <Card>
          <Heading level={2}>এই class-এর পর practice</Heading>
          {unit.m.length > 0 && <><Txt b>MCQ</Txt><Chips items={unit.m} /></>}
          {unit.wr.length > 0 && <><Txt b>Written</Txt><Chips items={unit.wr} written /></>}
        </Card>
      )}
    </View>
  );

  const sideStyle = narrow || Platform.OS !== 'web' ? undefined
    : ({ position: 'sticky', top: 12, maxHeight: 'calc(100vh - 90px)', overflow: 'auto' } as unknown as object);
  const progStyle = Platform.OS === 'web' ? ({ position: 'sticky', top: 0, zIndex: 1 } as unknown as object) : undefined;
  const side = (
    <View testID="cside" className={narrow ? 'w-full overflow-hidden rounded-xl border border-line bg-card' : 'w-[320px] flex-none rounded-xl border border-line bg-card'} style={sideStyle}>
      <View className="border-b border-line bg-card p-3.5" style={progStyle} testID="cprog">
        <Txt b>Course progress</Txt>
        <ProgressBar value={pct / 100} className="mb-1 mt-2" />
        <Muted>{done}/{total} class সম্পন্ন · {pct}%</Muted>
      </View>
      <View key={cur.v}>
        {SECTIONS.map(sec => <Section key={sec.name + sec.list[0].v} name={sec.name} list={sec.list} cur={cur} initiallyOpen={sec.list.includes(cur)} />)}
      </View>
    </View>
  );

  return (
    <Page wide scrollRef={scroll as never}>
      <View className={narrow ? 'gap-[18px]' : 'flex-row items-start gap-[18px]'} testID="course">
        {main}
        {side}
      </View>
    </Page>
  );
}
