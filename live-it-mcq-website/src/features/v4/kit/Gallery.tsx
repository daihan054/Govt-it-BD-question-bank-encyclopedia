import { useState } from 'react';
import { View } from 'react-native';
import { V4_HOME, V4_KIT } from '@/lib/v4paths';
import { ExamFrame, NavGrid, TimerPill } from '../shell/ExamFrame';
import { PageHeader } from '../shell/PageHeader';
import type { ScreenProps } from '../shell/types';
import { Btn, IconBtn } from './Btn';
import { Card, Section } from './Card';
import { Chip, SourceChip, Tag } from './Chip';
import { CountSheet } from './CountSheet';
import { Disclosure } from './Disclosure';
import { Icon, ICONS } from './Icon';
import { ListGroup, ListRow } from './ListRow';
import { MemoToggle } from './MemoToggle';
import { Meter } from './Meter';
import { Pager } from './Pager';
import { McqQuestion, WrittenQuestion } from './Question';
import { SearchField } from './SearchField';
import { Segmented } from './Segmented';
import { Sheet } from './Sheet';
import { EmptyState, ErrorState, SkeletonCard, SkeletonRows } from './States';
import { StatusBadge } from './StatusBadge';
import { StickyActionBar } from './StickyActionBar';
import { T } from './T';
import { toast } from './Toast';
import type { TVariant } from './tokens';

const VARIANTS: TVariant[] = ['caption', 'label', 'body', 'read', 'titleS', 'title', 'h1', 'display'];
const OPTS = ['Random access memory', 'Read only memory', 'A cache line', 'None of these'];

/* /v4/dev/kit: every kit component, live (the v4 twin of /dev/components) */
export function Gallery(_: ScreenProps) {
  const [seg, setSeg] = useState<'new' | 'old' | 'added'>('new');
  const [q, setQ] = useState('');
  const [page, setPage] = useState(2);
  const [sel, setSel] = useState<number | null>(null);
  const [exam, setExam] = useState<number | null>(1);
  const [sheet, setSheet] = useState(false);
  const [count, setCount] = useState(false);
  const [open, setOpen] = useState(false);
  return (
    <View testID="v4-kit">
      <PageHeader title="Kit" />
      <Section title="Type">
        {VARIANTS.map(v => <T key={v} v={v} b={v !== 'body' && v !== 'read' && v !== 'caption'}>{`${v}: আমি বাংলায় পড়ি · Reading`}</T>)}
        <T tone="sub">sub: secondary text that passes AA</T>
      </Section>
      <Section title="Buttons">
        <View className="flex-row flex-wrap gap-2">
          <Btn variant="primary">Primary</Btn>
          <Btn>Secondary</Btn>
          <Btn variant="ghost">Ghost</Btn>
          <Btn variant="danger" icon="trash">Danger</Btn>
          <Btn variant="primary" size="lg">Large</Btn>
          <Btn disabled>Disabled</Btn>
          <Btn href={V4_HOME} icon="home">Link</Btn>
          <IconBtn icon="search" label="Search" />
          <IconBtn icon="star" label="Star" tone="warn" selected />
        </View>
      </Section>
      <Section title="Icons">
        <View className="flex-row flex-wrap gap-3">{ICONS.map(n => <View key={n} accessibilityLabel={n}><Icon name={n} /></View>)}</View>
      </Section>
      <Section title="Status">
        <View className="flex-row items-center gap-4">
          <StatusBadge testID="kit-status-none" />
          <StatusBadge progress={0.45} testID="kit-status-partial" />
          <StatusBadge done testID="kit-status-done" />
          <StatusBadge done size="sm" />
        </View>
        <Meter value={12 / 40} label="12/40 memorized" valueText="12/40" />
        <Meter value={1} label="Got all right" tone="ok" />
      </Section>
      <Section title="Rows">
        <ListGroup>
          <ListRow title="C Programming" meta="7/10 subtopics" status={{ progress: 0.7 }} href={V4_KIT} />
          <ListRow title="Database" meta="10/10 subtopics" status={{ done: true }} href={V4_KIT} />
          <ListRow title="Networking" meta="Not started" status={{}} onPress={() => toast('Pressed')} />
        </ListGroup>
      </Section>
      <Section title="Controls">
        <Segmented label="Sort" value={seg} onChange={setSeg}
          options={[{ value: 'new', label: 'Newest first' }, { value: 'old', label: 'Oldest first' }, { value: 'added', label: 'Recently added' }]} />
        <SearchField value={q} onChangeText={setQ} label="Search jobs" testID="kit-find" />
        <Pager page={page} pages={5} onPage={setPage} />
        <View className="flex-row flex-wrap gap-2">
          <Chip label="Wrong" selected /><Chip label="Skipped" /><Tag label="BCS 44" /><Tag label="Practice" tone="warn" />
          <SourceChip kind="mcq" /><SourceChip kind="written" />
        </View>
      </Section>
      <Section title="Cards">
        <McqQuestion n={1} mode="practice" question="What does **RAM** stand for?" options={OPTS} answer={0} selected={sel} reveal={sel !== null}
          onSelect={setSel} tags={['BCS 44']} testID="kit-practice" />
        <McqQuestion n={2} mode="exam" question="Exam mode: choose one" options={OPTS} selected={exam} onSelect={i => setExam(exam === i ? null : i)} testID="kit-exam" />
        <McqQuestion n={3} mode="read" question="Reading mode: the options are static" options={OPTS} answer={0}
          footer={<MemoToggle id="kit-demo-memo" />} testID="kit-read" />
        <McqQuestion n={4} mode="review" question="Review: right and chosen-wrong" options={OPTS} answer={0} chosen={2} testID="kit-review" />
        <McqQuestion n={6} mode="review" question="Five short options: pairs on desktop" options={[...OPTS, 'All of these']} answer={4} chosen={1} testID="kit-five" />
        <McqQuestion n={7} mode="read" question="One long option: a single column" answer={0} testID="kit-long"
          options={['A memory that keeps its content after the power is switched off, such as ROM or flash', ...OPTS.slice(0, 3)]} />
        <WrittenQuestion n={5} question="Explain the OSI model." tags={<><Tag label="BCS 44" /><Tag label="Asked 3×" /></>}
          answer={<T v="read">The OSI model has seven layers ...</T>} footer={<MemoToggle id="kit-demo-wmemo" quiet />} />
        <Card><T>A plain card</T></Card>
        <Disclosure title="Explanation" open={open} onToggle={setOpen}><T v="read">Hidden until opened.</T></Disclosure>
      </Section>
      <Section title="States">
        <EmptyState note="No questions here." />
        <ErrorState onRetry={() => toast('Retrying')} />
        <SkeletonRows rows={2} />
        <SkeletonCard options={2} />
      </Section>
      <Section title="Sheets and toasts">
        <View className="flex-row flex-wrap gap-2">
          <Btn onPress={() => setSheet(true)} testID="kit-sheet-open">Open sheet</Btn>
          <Btn onPress={() => setCount(true)} testID="kit-count-open">Count sheet</Btn>
          <Btn onPress={() => toast('Settings saved', 'ok')} testID="kit-toast">Toast</Btn>
        </View>
        <Sheet visible={sheet} onClose={() => setSheet(false)} title="A sheet"><T>Sheet content</T></Sheet>
        <CountSheet visible={count} onClose={() => setCount(false)} total={40} initial={20}
          timeLabel={n => `Time: ${n} questions × 36 s = ${Math.round(n * 0.6 * 10) / 10} min`} onConfirm={n => { setCount(false); toast(`Start ${n}`); }} />
      </Section>
      <Section title="Exam parts">
        <View className="flex-row items-center gap-3"><TimerPill text="12:34" testID="kit-timer" /><TimerPill text="01:20" low testID="kit-timer-low" /></View>
        <NavGrid total={12} answered={i => i % 3 === 0} current={4} onJump={i => toast(`Question ${i + 1}`)} testID="kit-qnav" />
        <View style={{ height: 360 }} className="overflow-hidden rounded-xl border border-line">
          <ExamFrame title="MCQ: C Programming › Pointers" timer={{ text: '18:00' }} onCancel={() => toast('Cancel')} answered={3} total={20}
            onOpenNav={() => toast('Navigator')} onSubmit={() => toast('Submit')}>
            <T>The questions go here.</T>
          </ExamFrame>
        </View>
        <StickyActionBar><Btn variant="primary" full>Take an exam with these</Btn></StickyActionBar>
      </Section>
    </View>
  );
}
