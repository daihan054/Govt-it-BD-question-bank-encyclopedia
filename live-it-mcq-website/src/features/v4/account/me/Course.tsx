import { Link, type Href } from 'expo-router';
import { useState, type ReactNode } from 'react';
import { Platform, Pressable, View, type GestureResponderEvent } from 'react-native';
import { cn } from '@/components/cn';
import { cancelCourseRequest, requestCourseAccess, useCourseAccess, type CourseAccess, type CourseVideos } from '@/features/course/access';
import { CoursePlayer, driveId } from '@/features/course/CoursePlayer';
import { courseVideos, isLocalCourse } from '@/features/course/gate';
import type { Lesson } from '@/features/course/lessons';
import type { UnitItem } from '@/features/course/routine';
import { toggleClass, useCourseView, type LessonsData } from '@/features/course/useCourseView';
import { useLessons } from '@/features/course/useLessons';
import { tn } from '@/lib/bn';
import { classPct, cstat } from '@/lib/course';
import { v4Course, v4McqCare, v4WCare } from '@/lib/v4paths';
import { useProgress } from '@/state/store';
import { signIn } from '@/state/useSync';
import { Btn, Card, Chip, Disclosure, Icon, Meter, SkeletonCard, SkeletonText, T, Title, useDesktop, type TTone } from '../../kit';
import { PageHeader } from '../../shell/PageHeader';
import { PageScroll } from '../../shell/PageScroll';
import type { ScreenProps } from '../../shell/types';
import { COURSE } from './copy';

const href = (v: number) => v4Course(v) as Href;
const chipHref = (x: UnitItem, written?: boolean) => (written ? v4WCare(x.t, x.s || '*') : v4McqCare(x.t, x.s));

/* /v4/course[/<n>]: without the video list of an approved user only the lock card, never a lesson title or a player */
export function Course({ params }: ScreenProps) {
  const access = useCourseAccess();
  const videos = courseVideos(access);
  return videos ? <Lessons n={params.n} videos={videos} /> : <PageScroll><Lock access={access} /></PageScroll>;
}

function Lock({ access }: { access: CourseAccess }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const run = (action: () => Promise<void>, failed: string) => {
    setBusy(true);
    setError('');
    action().catch(() => setError(failed)).finally(() => setBusy(false));
  };

  let body: ReactNode;
  if (isLocalCourse(access)) {
    body = <View testID="course-lock-local"><T>{COURSE.local}</T></View>;
  } else if (access.status === 'loading') {
    body = <SkeletonText lines={3} />;
  } else if (access.status === 'signed-out') {
    body = (
      <View className="gap-3" testID="course-lock-signedout">
        <T>{COURSE.byApproval}</T>
        <T tone="sub">{COURSE.signInFirst}</T>
        <Btn variant="primary" icon="me" onPress={() => signIn()} testID="course-signin">{COURSE.signIn}</Btn>
      </View>
    );
  } else if (access.status === 'none') {
    body = (
      <View className="gap-3" testID="course-lock-none">
        <T>{COURSE.byApproval}</T>
        <T tone="sub">{COURSE.requestNote}</T>
        <Btn variant="primary" disabled={busy} testID="course-request" onPress={() => run(requestCourseAccess, COURSE.requestFailed)}>
          {COURSE.request}
        </Btn>
      </View>
    );
  } else if (access.status === 'requested') {
    body = (
      <View className="gap-3" testID="course-lock-requested">
        <T b>{COURSE.requested}</T>
        <T tone="sub">{COURSE.requestedNote}</T>
        <Btn disabled={busy} testID="course-cancel" onPress={() => run(cancelCourseRequest, COURSE.cancelFailed)}>{COURSE.cancel}</Btn>
      </View>
    );
  } else {
    body = <T testID="course-lock-novideos">{access.isAdmin ? COURSE.noVideosAdmin : COURSE.noVideos}</T>;
  }

  return (
    <>
      <PageHeader title={COURSE.title} />
      <Card testID="course-lock" className="gap-2">
        {body}
        {error ? <T tone="no" role="alert" testID="course-lock-error">{error}</T> : null}
      </Card>
    </>
  );
}

function Lessons({ n, videos }: { n?: string; videos: CourseVideos }) {
  const data = useLessons();
  return data ? <CourseView n={n} data={data} videos={videos} /> : <Loading />;
}

const Loading = () => <PageScroll width="grid"><SkeletonCard /></PageScroll>;

function ClassRow({ l, on }: { l: Lesson; on: boolean }) {
  const course = useProgress(s => s.course);
  const v = l.v as number;
  const s = cstat(course, v), p = classPct(s);
  const toggle = (e: GestureResponderEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleClass(v);
  };
  return (
    <Link href={href(v)} asChild>
      <Pressable role="link" testID={on ? 'citem-on' : 'citem'} {...(on ? { 'aria-current': 'page' } as object : {})}
        className={cn('min-h-[56px] flex-row items-center gap-2 border-t border-line pr-3 hover:bg-soft web:cursor-pointer', on && 'bg-soft')}
        style={on ? { boxShadow: 'inset 3px 0 0 rgb(var(--blue))' } : undefined}>
        <Pressable onPress={toggle} role="checkbox" aria-checked={!!s.done} aria-label={COURSE.toggle(v, !!s.done)} testID="ccheck"
          className="h-11 w-11 flex-none items-center justify-center web:cursor-pointer">
          <View className={cn('h-5 w-5 items-center justify-center rounded border-2', s.done ? 'border-ok bg-ok' : 'border-sub')}>
            {s.done ? <Icon name="check" size={14} tone="onfill" strokeWidth={3} /> : null}
          </View>
        </Pressable>
        <View className="min-w-0 flex-1 py-2">
          <T v="label"><T v="label" b>{COURSE.cls(v)}</T> · {l.video}</T>
          {!s.done && p ? <T v="caption" tone="sub" testID="cpart">{COURSE.watched(p)}</T> : null}
        </View>
      </Pressable>
    </Link>
  );
}

function ClassSection({ name, list, cur }: { name: string; list: Lesson[]; cur: Lesson }) {
  const [open, setOpen] = useState(list.includes(cur));
  const course = useProgress(s => s.course);
  const done = list.filter(l => cstat(course, l.v as number).done).length;
  return (
    <View testID="csection">
      <Pressable onPress={() => setOpen(!open)} role="button" aria-expanded={open}
        className="min-h-[44px] flex-row items-center gap-2 border-t border-line bg-soft px-3 py-2 web:cursor-pointer">
        <View style={{ transform: [{ rotate: open ? '90deg' : '0deg' }] }}><Icon name="chevron" size={16} tone="blue" /></View>
        <T v="label" b className="flex-1">{name}</T>
        <T v="label" tone="sub">{done}/{list.length}</T>
      </Pressable>
      {open ? list.map(l => <ClassRow key={l.v} l={l} on={l === cur} />) : null}
    </View>
  );
}

function Chips({ items, written }: { items: UnitItem[]; written?: boolean }) {
  return (
    <View className="flex-row flex-wrap gap-x-1.5">
      {items.map((x, i) => (
        <Chip key={i} href={chipHref(x, written)} tone={written ? 'ok' : 'blue'} testID="chip"
          label={(x.s || COURSE.allOf(tn(x.t))) + (x.n ? ` ${x.n}` : '')} />
      ))}
    </View>
  );
}

function CourseView({ n, data, videos }: { n?: string; data: LessonsData; videos: CourseVideos }) {
  const { SECTIONS, cur, total, prev, next, st, done, pct, unit, ends, onEnded, scroll, toggleDone } = useCourseView(n, data, href);
  const desk = useDesktop();
  if (!cur || !st) return <Loading />;
  const v = cur.v as number;
  /* Previous, Done, Next share one row; on phones the labels use the smaller type so each stays on one line */
  const bar = cn('flex-1', !desk && 'px-2');
  const label = (text: string, tone: TTone) => <T v={desk ? 'body' : 'label'} b tone={tone} className="text-center">{text}</T>;

  const progress = (
    <View className="gap-1 p-3" testID="cprog">
      <Meter value={pct / 100} label={COURSE.progress} hideValue />
      <T v="caption" tone="sub">{COURSE.progressText(done, total, pct)}</T>
    </View>
  );
  const sections = (
    <View key={v}>
      {SECTIONS.map(sec => <ClassSection key={sec.name + sec.list[0].v} name={sec.name} list={sec.list} cur={cur} />)}
    </View>
  );
  const sticky = desk && Platform.OS === 'web'
    ? ({ position: 'sticky', top: 16, maxHeight: 'calc(100vh - 32px)', overflow: 'auto' } as unknown as object) : undefined;
  const side = desk ? (
    <View testID="cside" className="w-[30%] min-w-[260px] max-w-[320px] flex-none overflow-hidden rounded-xl border border-line bg-card" style={sticky}>
      {progress}
      {sections}
    </View>
  ) : (
    <View testID="cside" className="overflow-hidden rounded-xl border border-line bg-card">
      {progress}
      <Disclosure title={COURSE.classes} testID="cclasses" className="rounded-none border-0 border-t">
        <View className="-mx-3 -mb-3">{sections}</View>
      </Disclosure>
    </View>
  );

  const main = (
    <View className="min-w-0 flex-1 gap-4" testID="cmain">
      <CoursePlayer key={`${v}-${ends}`} lesson={cur} src={videos} onEnded={onEnded} />
      <View>
        <PageHeader title={cur.video || COURSE.cls(v)} overline={<T v="label" tone="sub">{COURSE.classOf(v, total, cur.it)}</T>} />
        <View className="flex-row gap-2">
          {prev ? <Btn href={v4Course(prev.v as number)} testID="cprev" className={bar}>{label(COURSE.prev, 'ink')}</Btn> : null}
          <Btn variant={st.done ? 'secondary' : 'primary'} onPress={toggleDone} testID="cdone" className={cn(bar, st.done && 'border-ok bg-okbg')}>
            {st.done ? label(COURSE.done, 'ok') : label(COURSE.markDone, 'onfill')}
          </Btn>
          {next ? <Btn variant="secondary" href={v4Course(next.v as number)} testID="cnext" className={bar}>{label(COURSE.next, 'ink')}</Btn> : null}
        </View>
      </View>
      {driveId(cur, videos) ? <T v="label" tone="sub" testID="cdone-note">{COURSE.driveNote}</T> : null}
      {unit && (unit.m.length > 0 || unit.wr.length > 0) ? (
        <Card className="gap-2" testID="cpractice">
          <Title level={2}>{COURSE.practice}</Title>
          {unit.m.length > 0 ? <><T b>{COURSE.mcq}</T><Chips items={unit.m} /></> : null}
          {unit.wr.length > 0 ? <><T b>{COURSE.written}</T><Chips items={unit.wr} written /></> : null}
        </Card>
      ) : null}
    </View>
  );

  return (
    <PageScroll width="grid" scrollRef={scroll as never}>
      <View className={desk ? 'flex-row items-start gap-6' : 'gap-5'} testID="course">
        {main}
        {side}
      </View>
    </PageScroll>
  );
}
