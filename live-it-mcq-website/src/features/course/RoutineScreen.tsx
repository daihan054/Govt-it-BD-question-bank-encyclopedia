import type { FlashListRef } from '@shopify/flash-list';
import { Link, type Href } from 'expo-router';
import { useMemo, useRef, useState, type ReactNode } from 'react';
import { Platform, Pressable, useWindowDimensions, View } from 'react-native';
import { Button } from '@/components/Button';
import { cn } from '@/components/cn';
import { Input } from '@/components/Input';
import { ListPage } from '@/components/ListPage';
import { Pill } from '@/components/Pill';
import { Row } from '@/components/Row';
import { SkeletonText } from '@/components/Skeleton';
import { B, Txt } from '@/components/Txt';
import { useIndex } from '@/data/queries';
import { tn } from '@/lib/bn';
import { courseDone, courseLessons, cstat } from '@/lib/course';
import { ymd } from '@/lib/dates';
import { progressStore, useProgress, useSettings } from '@/state/store';
import { H1, P } from '../content/text';
import { ChipLink, ChipText, topicHref } from './ChipLink';
import { useCourseVideos } from './gate';
import { loadLessons, useLessons } from './useLessons';
import { generalItems, lessonUnits, mcqCounts, routine, writtenCounts, type Day, type UnitItem } from './routine';

if (typeof window !== 'undefined') loadLessons();

const HEAD = 'rh';
type Item = Day | typeof HEAD;

function DateInput({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  if (Platform.OS === 'web') {
    return (
      <input type="date" value={value} onChange={e => onChange(e.target.value)} data-testid="date"
        style={{ font: 'inherit', fontSize: '1rem', color: 'rgb(var(--ink))', background: 'rgb(var(--card))', border: '1px solid rgb(var(--line))',
          borderRadius: 8, padding: '6px 10px', maxWidth: '100%', colorScheme: 'inherit' }} />
    );
  }
  return <Input value={value} onChangeText={onChange} placeholder="YYYY-MM-DD" />;
}

function Label({ children, show }: { children: ReactNode; show: boolean }) {
  if (!show) return null;
  return <Txt b size="text-[0.75rem]" tone="text-mut" className="mb-0.5 uppercase tracking-[0.03em]">{children}</Txt>;
}

function Chips({ children }: { children: ReactNode }) {
  return <View className="flex-row flex-wrap">{children}</View>;
}

const TIGHT = { lineHeight: 20.8 };

const dash = <Txt size="text-[0.9rem]" tone="text-mut">—</Txt>;

/* withVideo: the user has course access; without it no class, video title or link to /course is shown */
function DayRow({ p, today, narrow, withVideo }: { p: Day; today: string; narrow: boolean; withVideo: boolean }) {
  const course = useProgress(s => s.course);
  const isToday = p.date === today, past = p.date < today;
  const onCard = isToday;
  const chip = (href: Href, text: string, n: number, w: boolean, key: string | number) =>
    <ChipLink key={key} href={href} count={n || undefined} written={w} onCard={onCard}>{text}</ChipLink>;
  const sub = (x: UnitItem, w: boolean, key: number) => chip(topicHref(x.t, x.s, w), x.s ? x.s : tn(x.t) + ' — সব প্রশ্ন', x.n, w, key);
  const wrongChips = (k: number | string) => [chip('/wrong', 'ভুলগুলো revision', 0, false, `${k}a`), chip('/preset/bbad', 'Full Model Test', 0, false, `${k}b`)];
  const writtenChips = (k: number | string) => [chip('/wdue', 'Written revision', 0, true, `${k}c`), chip('/wexam/full', 'Full Written', 0, true, `${k}d`)];

  let it: ReactNode, mcq: ReactNode, wr: ReactNode;
  if (!p.units.length) {
    it = <Txt b style={TIGHT}>Revision + Full Model Test</Txt>;
    mcq = <Chips>{wrongChips('r')}</Chips>;
    wr = <Chips>{writtenChips('r')}</Chips>;
  } else {
    const video = !withVideo
      ? (p.again ? <Pill className="mt-[5px]">আগের দিনের topic চলবে</Pill> : null)
      : p.again
      ? <Pill className="mt-[5px]">আগের দিনের class চলবে</Pill>
      : p.units.map((u, i) => u.v
        ? (
          <Link key={i} href={`/course/${u.v}` as Href} asChild>
            <Pressable className="mt-[5px] web:cursor-pointer" testID="vid">
              <Txt semi size="text-[0.88rem]" tone="text-blue">{cstat(course, u.v).done ? '✓' : '▶'} Class {u.v}</Txt>
              <Txt size="text-[0.73rem]" tone="text-mut">{u.video}</Txt>
            </Pressable>
          </Link>
        )
        : <Pill key={i} tone="warn" className="mt-[5px]">ভিডিও নেই — নিজে পড়ুন</Pill>);
    it = (
      <>
        {p.units.map((u, i) => <Txt key={i} b style={TIGHT} className={i > 0 ? 'mt-[6px]' : undefined}>{u.it}</Txt>)}
        {video}
      </>
    );
    const m = p.units.flatMap((u, k) => u.kind === 'practice' ? wrongChips(k) : u.m.map((x, j) => sub(x, false, k * 1000 + j)));
    const w = p.units.flatMap((u, k) => u.kind === 'practice' || u.kind === 'revise' ? writtenChips(k) : u.wr.map((x, j) => sub(x, true, k * 1000 + j)));
    mcq = m.length ? <Chips>{m}</Chips> : dash;
    wr = w.length ? <Chips>{w}</Chips> : dash;
  }
  const general = (
    <Chips>
      {(p.general || []).map((x, i) => chip(topicHref(x.t, x.s, x.k === 'w'),
        `${tn(x.t)}: ${x.s}${x.part ? ` (${x.part})` : ''}`, 0, x.k === 'w', i))}
    </Chips>
  );

  const rowStyle = isToday ? ({ boxShadow: 'inset 3px 0 0 rgb(var(--blue))' } as object) : undefined;
  const date = (
    <View className={narrow ? 'flex-row flex-wrap items-baseline gap-2' : undefined} testID="rdate">
      <Txt b>দিন {p.day}</Txt>
      <Txt size="text-[0.82rem]" tone="text-mut">{p.date}</Txt>
      {isToday && <Pill tone="ok" className={narrow ? undefined : 'mt-1'}>আজ</Pill>}
    </View>
  );
  const cells = [
    <View key="it" className="min-w-0"><Label show={narrow}>IT topic</Label>{it}</View>,
    <View key="m" className="min-w-0"><Label show={narrow}>MCQ subtopic</Label>{mcq}</View>,
    <View key="w" className="min-w-0"><Label show={narrow}>Written subtopic</Label>{wr}</View>,
    <View key="g" className="min-w-0"><Label show={narrow}>General</Label>{general}</View>,
  ];
  if (narrow) {
    return (
      <View testID={isToday ? 'rrow-today' : 'rrow'} style={rowStyle}
        className={cn('my-2.5 gap-[6px] rounded-xl border p-3', isToday ? 'border-transparent bg-soft' : 'border-line', past && 'opacity-[0.55]')}>
        {date}
        {cells}
      </View>
    );
  }
  return (
    <View testID={isToday ? 'rrow-today' : 'rrow'} style={rowStyle}
      className={cn('flex-row items-start gap-3 border-b px-1.5 py-3', isToday ? 'rounded-[10px] border-transparent bg-soft' : 'border-line', past && 'opacity-[0.55]')}>
      <View className="w-[92px] flex-none">{date}</View>
      <View className="w-[190px] flex-none">{cells[0]}</View>
      <View className="min-w-0 flex-1">{cells[1]}</View>
      <View className="min-w-0 flex-1">{cells[2]}</View>
      <View className="min-w-0 flex-1">{cells[3]}</View>
    </View>
  );
}

function HeadRow({ withVideo }: { withVideo: boolean }) {
  const cell = (t: string, cls: string) => <View className={cls}><Txt b>{t}</Txt></View>;
  return (
    <View className="flex-row items-start gap-3 border-b border-line bg-card px-1.5 py-2" testID="rh">
      {cell('তারিখ', 'w-[92px] flex-none')}
      {cell(withVideo ? 'IT topic ও video' : 'IT topic', 'w-[190px] flex-none')}
      {cell('MCQ subtopic', 'min-w-0 flex-1')}
      {cell('Written subtopic', 'min-w-0 flex-1')}
      {cell('General', 'min-w-0 flex-1')}
    </View>
  );
}

export function RoutineScreen() {
  const s = useSettings();
  const course = useProgress(s => s.course);
  const index = useIndex().data;
  const LESSONS = useLessons()?.LESSONS;
  const withVideo = !!useCourseVideos();
  const narrow = useWindowDimensions().width <= 820;
  const [date, setDate] = useState<string | null>(null);
  const list = useRef<FlashListRef<Item>>(null);
  const headTop = useRef(0);
  const [stuck, setStuck] = useState(false);
  const today = ymd();

  const plan = useMemo(() => {
    if (!index || !LESSONS) return null;
    const mc = mcqCounts(index, s.questionSource), wc = writtenCounts(index);
    return routine(s.examDate, s.planStart, lessonUnits(LESSONS, mc, wc), generalItems(LESSONS, mc, wc), today);
  }, [index, LESSONS, s.questionSource, s.examDate, s.planStart, today]);

  const make = () => {
    const d = date ?? s.examDate ?? '';
    if (!d || d <= ymd()) { window.alert('আজকের পরের একটা তারিখ দিন।'); return; }
    progressStore.getState().saveSettings({ examDate: d, planStart: ymd() });
  };
  const drop = () => {
    if (!window.confirm('এই রুটিনটা মুছে ফেলবেন? পরে নতুন পরীক্ষার তারিখ দিয়ে আবার বানাতে পারবেন।')) return;
    setDate(null);
    progressStore.getState().saveSettings({ examDate: '', planStart: '' });
  };

  const items: Item[] = plan ? (narrow ? plan.days : [HEAD, ...plan.days]) : [];
  const jump = () => {
    const i = items.findIndex(x => x !== HEAD && x.date === today);
    if (i >= 0) list.current?.scrollToIndex({ index: i, animated: true, viewPosition: 0.5 });
  };
  const classes = plan ? new Set(plan.days.flatMap(p => p.units.filter(u => u.v).map(u => u.v))).size : 0;

  const header = (
    <View onLayout={e => { headTop.current = e.nativeEvent.layout.height; }}>
      <H1>রুটিন</H1>
      <Row className="mb-3 rounded-xl border border-line bg-card p-4" testID="routine-controls">
        <Row gap="gap-1.5" className="max-w-full">
          <Txt>পরীক্ষার তারিখ</Txt>
          <DateInput value={date ?? s.examDate ?? ''} onChange={setDate} />
        </Row>
        <Button variant="primary" onPress={make} testID="make">{plan ? 'আজ থেকে নতুন রুটিন বানান' : 'আজ থেকে রুটিন বানান'}</Button>
        {!!s.examDate && <Button variant="danger" onPress={drop} testID="drop">রুটিন মুছে ফেলুন</Button>}
        {withVideo && <Button href="/course">{`▶ Video course (${LESSONS ? courseDone(course, LESSONS) : 0}/${LESSONS ? courseLessons(LESSONS).length : 0} সম্পন্ন)`}</Button>}
      </Row>
      {(!index || !LESSONS) && <SkeletonText lines={4} />}
      {index && LESSONS && !plan && <P>পরীক্ষার তারিখ দিন (আজকের পরের কোনো দিন)।</P>}
      {plan && (
        <View className="rounded-t-xl border-x border-t border-line bg-card px-4 pt-4">
          {withVideo ? (
            <P>
              প্রতিদিন: আগে সেদিনের class video দেখুন → তারপর MCQ subtopic practice → written subtopic → একটু general → শেষে আজকের test। Video-র ক্রম (Class 1, 2, 3 …) ধরে চললে {classes} টি class-এর সাথে IT-র সব subtopic শেষ হবে; যে topic-এর video নেই সেগুলো শেষে "নিজে পড়ুন" দিনে আছে। শেষের {plan.days.length - plan.study} দিন revision ও full model test।{plan.packed && <B>{' '}দিন কম, তাই কিছু দিনে একাধিক class রাখা হয়েছে।</B>}
            </P>
          ) : (
            <P>
              প্রতিদিন: আগে সেদিনের IT topic পড়ুন → তারপর MCQ subtopic practice → written subtopic → একটু general → শেষে আজকের test। এই ক্রমে চললে IT-র সব subtopic শেষ হবে। শেষের {plan.days.length - plan.study} দিন revision ও full model test।{plan.packed && <B>{' '}দিন কম, তাই কিছু দিনে একাধিক topic রাখা হয়েছে।</B>}
            </P>
          )}
          <Row gap="gap-[6px]" className="my-2">
            <ChipText count="প্রশ্ন সংখ্যা">MCQ subtopic</ChipText>
            <ChipText count="প্রশ্ন সংখ্যা" written>Written subtopic</ChipText>
            {plan.days.some(p => p.date === today) && <Button onPress={jump} testID="jump">আজকের দিনে যান ↓</Button>}
          </Row>
          {!narrow && <View className="mt-1.5 border-t border-line" />}
        </View>
      )}
    </View>
  );

  /* app.css .rrow.rh is sticky; FlashList rows are positioned, so the stuck copy is an overlay shown once the table head scrolls past */
  const onScroll = (e: { nativeEvent: { contentOffset: { y: number } } }) => {
    const past = e.nativeEvent.contentOffset.y > headTop.current + 18;
    if (past !== stuck) setStuck(past);
  };

  return (
    <View className="flex-1">
    <ListPage<Item>
      listRef={list}
      data={items}
      keyExtractor={x => (x === HEAD ? HEAD : x.date)}
      getItemType={x => (x === HEAD ? 'head' : 'day')}
      onScroll={onScroll}
      scrollEventThrottle={16}
      extraData={[course, today, narrow, withVideo]}
      header={header}
      footer={plan ? <View className="mb-3 h-4 rounded-b-xl border-x border-b border-line bg-card" /> : null}
      renderItem={({ item }) => (
        <View className="border-x border-line bg-card px-4">
          {item === HEAD ? <HeadRow withVideo={withVideo} /> : <DayRow p={item} today={today} narrow={narrow} withVideo={withVideo} />}
        </View>
      )}
    />
    {stuck && !narrow && plan && (
      <View pointerEvents="box-none" className="absolute left-0 right-0 top-0" testID="rh-stuck">
        <View className="mx-auto w-full max-w-page px-3.5">
          <View className="border-x border-line bg-card px-4"><HeadRow withVideo={withVideo} /></View>
        </View>
      </View>
    )}
    </View>
  );
}
