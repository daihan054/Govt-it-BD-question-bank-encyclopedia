import type { Href } from 'expo-router';
import { useMemo, useState } from 'react';
import { View } from 'react-native';
import { Band } from '@/components/Band';
import { Button, TextLink } from '@/components/Button';
import { Card, CoverBox, CoverMeter } from '@/components/Card';
import { Grid } from '@/components/Grid';
import { Page } from '@/components/Page';
import { Pill } from '@/components/Pill';
import { ProgressBar } from '@/components/ProgressBar';
import { Row } from '@/components/Row';
import { Skeleton, SkeletonText, SkeletonTiles } from '@/components/Skeleton';
import { Tile } from '@/components/Tile';
import { Heading, Muted, Txt } from '@/components/Txt';
import { useIndex, useWrittenTopic } from '@/data/queries';
import { writtenTopicCounts } from '@/data/select';
import { GENERAL, tn } from '@/lib/bn';
import { ymd } from '@/lib/dates';
import { wDone, wLeftNote, wNextLabel, wNextPick, wProgress, writtenCoverage, wSubCovers, wSubName, wTopicTally, type WScope } from '@/lib/wcover';
import { writtenDue } from '@/lib/written';
import { v2WrittenPath, SizePicker, useStartScoped } from '@/features/written/cover';
import { useWrittenIds, useWrittenProg } from '@/features/written/data';
import { RunningCard, wPath, wReadPath } from '@/features/written/HomeScreens';

const qs = (n: number) => `${n} question${n === 1 ? '' : 's'}`;

/* /v2/written: every subject with how many of its questions are got right (latest grade "Got it") */
export function V2WrittenHome() {
  const index = useIndex().data;
  const topicOf = useWrittenIds();
  const prog = useWrittenProg();
  const tally = useMemo(() => (topicOf ? wTopicTally(topicOf, prog) : null), [topicOf, prog]);
  const due = useMemo(() => (topicOf ? writtenDue(prog, topicOf, ymd()).length : 0), [topicOf, prog]);
  if (!index || !tally) return <Page><Card><SkeletonText lines={2} /></Card><SkeletonTiles count={12} /></Page>;
  const counts = writtenTopicCounts(index);
  const total = counts.reduce((a, c) => a + c.n, 0);
  let done = 0, weak = 0;
  tally.forEach(v => { done += v.done; weak += v.weak; });
  const block = (title: string, list: typeof counts) => (
    <>
      <Band>{title}</Band>
      <Grid testID="v2w-subjects">
        {list.map(({ key, n }) => {
          const t = tally.get(key) || { done: 0, weak: 0 };
          const started = t.done + t.weak > 0;
          return (
            <Tile key={key} href={v2WrittenPath(key) as Href} title={tn(key)} testID={`v2w-${key}`}
              note={`${t.done}/${n} got right${t.weak ? ` · ${t.weak} weak` : ''}`}
              done={n > 0 && t.done >= n} progress={started && t.done < n ? t.done / n : null}
              doneLabel="Every question got right" progressLabel="Some questions weak or not read yet" />
          );
        })}
      </Grid>
    </>
  );
  return (
    <Page>
      <RunningCard />
      <Card testID="v2w-summary">
        <Heading>Written</Heading>
        <Muted>Goal: read and get every question right. A question counts once your latest mark for it is "Got it".</Muted>
        <View className="mt-2 gap-1.5">
          <Row between><Txt b>{done}/{total} got right</Txt><Txt tone="text-mut">{total ? Math.round(done / total * 100) : 0}%</Txt></Row>
          <ProgressBar value={total ? done / total : 0} />
        </View>
        <Row className="mt-2.5 flex-wrap">
          <Button href="/wdue" testID="v2w-due">{`Revision today (${due})`}</Button>
          <Button href="/wweak" testID="v2w-weak">{`Weak (${weak})`}</Button>
          <Button href="/wnew">{`Not read yet (${total - done - weak})`}</Button>
          <Button href="/wrepeat">Asked many times</Button>
        </Row>
      </Card>
      {block('IT subjects', counts.filter(c => !GENERAL.includes(c.key)))}
      {block('General', counts.filter(c => GENERAL.includes(c.key)))}
      <Band>Written exams</Band>
      <Grid>
        <Tile href="/wexam/daily" title="Daily Written" note="5 IT questions · 45 min · 50 marks" />
        <Tile href="/wexam/half" title="Half Written Test" note="8 questions · 90 min · 80 marks" />
        <Tile href="/wexam/full" title="Full Written Test" note="10 questions · 3 hours · 100 marks" />
        <Tile href="/wcustom" title="Custom Written Exam" note="Your own topics, question count and time" />
      </Grid>
    </Page>
  );
}

/* /v2/written/<topic>: its subtopics, biggest first, each with a ✓ once all got right */
export function V2WrittenTopic({ topic }: { topic: string }) {
  const index = useIndex().data;
  const known = !!index?.written.topics.some(t => t.topic === topic);
  const query = useWrittenTopic(known ? topic : undefined);
  const prog = useWrittenProg();
  const list = known ? query.data : index ? [] : undefined;
  const rows = useMemo(() => (list ? wSubCovers(topic, list, prog) : null), [topic, list, prog]);
  const scope = useMemo<WScope>(() => ({ topic, sub: null }), [topic]);
  const whole = useMemo(() => (list ? writtenCoverage(scope, list, prog) : null), [scope, list, prog]);
  const [size, setSize] = useState(5);
  const start = useStartScoped();
  if (!list || !rows || !whole) return <Page><Card><Skeleton width="50%" height={22} /><SkeletonText lines={2} /></Card><SkeletonTiles count={8} /></Page>;
  const pick = whole.left.length ? wNextPick(whole, size) : null;
  return (
    <Page>
      <Card testID="v2wt-head">
        <Heading>{tn(topic)} — Written</Heading>
        {whole.total ? (
          <>
            <CoverMeter label={`${whole.done}/${whole.total} got right`} cover={{ total: whole.total, done: whole.done, left: whole.left.length }} />
            {pick ? <Muted>{wLeftNote(whole)}</Muted> : <Txt b tone="text-ok">✓ Every question of this subject got right</Txt>}
            {pick ? <SizePicker value={size} onChange={setSize} max={whole.left.length} /> : null}
            <Row className="mt-1 flex-wrap">
              {pick ? <Button variant="primary" testID="v2wt-start" onPress={() => start(scope, pick.ids, list, whole.done + whole.weak.length > 0)}>{wNextLabel(pick)}</Button> : null}
              <Button href={wReadPath(topic) as Href}>Read like a book</Button>
              <Button href={wPath(topic, '') as Href}>Practise one by one</Button>
            </Row>
          </>
        ) : <Muted>No written questions in this subject.</Muted>}
      </Card>
      <Band>Subtopics</Band>
      <Muted className="mb-2 block">Subtopics with more questions come up more often in exams — start from the top.</Muted>
      <Grid testID="v2wt-subs">
        {rows.map(({ sub, cover }, i) => (
          <Tile key={sub} href={v2WrittenPath(topic, sub) as Href} testID="v2wt-sub"
            title={(i < 3 ? '🔥 ' : '') + wSubName(sub)}
            note={`${qs(cover.total)} · ${cover.done} got right${cover.weak.length ? ` · ${cover.weak.length} weak` : ''}`}
            done={wDone(cover)} progress={wProgress(cover)}
            doneLabel="Every question got right" progressLabel="Some questions weak or not read yet" />
        ))}
      </Grid>
    </Page>
  );
}

const STATUS: Record<'ok' | 'weak' | 'unread', { label: string; tone: 'ok' | 'warn' | 'default' }> = {
  ok: { label: 'Got it', tone: 'ok' }, weak: { label: 'Weak', tone: 'warn' }, unread: { label: 'Not read', tone: 'default' },
};

/* /v2/written/<topic>/<sub>: the subtopic loop — exam on the weak and unread questions until all are got right */
export function V2WrittenSub({ topic, sub }: { topic: string; sub: string }) {
  const query = useWrittenTopic(topic);
  const prog = useWrittenProg();
  const list = query.data ?? (query.isError ? [] : undefined);
  const scope = useMemo<WScope>(() => ({ topic, sub }), [topic, sub]);
  const cover = useMemo(() => (list ? writtenCoverage(scope, list, prog) : null), [scope, list, prog]);
  const [size, setSize] = useState(5);
  const start = useStartScoped();
  if (!list || !cover) return <Page><Card><Skeleton width="50%" height={22} /><SkeletonText lines={3} /></Card></Page>;
  const name = wSubName(sub);
  const done = wDone(cover);
  const pick = cover.left.length ? wNextPick(cover, size) : null;
  const items = list.filter(q => q.topic === topic && q.sub === sub);
  const status = (id: string) => (cover.unread.includes(id) ? 'unread' : cover.weak.includes(id) ? 'weak' : 'ok') as keyof typeof STATUS;
  const again = () => start(scope, items.slice(0, Math.max(1, size)).map(q => q.id), list, true);
  return (
    <Page>
      <Muted className="block"><TextLink href={v2WrittenPath(topic) as Href}>{tn(topic)}</TextLink> › {name}</Muted>
      <Heading className="block">{name}</Heading>
      {!cover.total ? <Card><Muted>No questions here.</Muted></Card> : (
        <CoverBox full={done} testID="v2ws-cover">
          {done
            ? <Txt b tone="text-ok" testID="v2ws-done">✓ All {cover.total} questions got right — this subtopic has its green ✓</Txt>
            : <CoverMeter label={`Got ${cover.done}/${cover.total} right`} cover={{ total: cover.total, done: cover.done, left: cover.left.length }} />}
          {pick ? <Txt testID="v2ws-left">{wLeftNote(cover)}</Txt> : null}
          <SizePicker value={size} onChange={setSize} max={pick ? cover.left.length : cover.total} />
          <Row className="flex-wrap">
            {pick
              ? <Button variant="primary" testID="v2ws-start" onPress={() => start(scope, pick.ids, list, cover.done + cover.weak.length > 0)}>{wNextLabel(pick)}</Button>
              : <Button variant="primary" testID="v2ws-again" onPress={again}>Exam again</Button>}
            {sub ? <Button href={wPath(topic, sub) as Href}>Practise one by one</Button> : null}
            {sub ? <Button href={wReadPath(topic, sub) as Href}>Read like a book</Button> : null}
            <Button href={v2WrittenPath(topic) as Href}>All subtopics</Button>
          </Row>
        </CoverBox>
      )}
      <Card testID="v2ws-list">
        {items.map((q, i) => {
          const st = STATUS[status(q.id)];
          return (
            <View key={q.id} className="flex-row items-start gap-2.5 border-b border-line py-2 last:border-b-0">
              <Txt tone="text-mut" className="w-7">{i + 1}.</Txt>
              <Txt className="flex-1 [overflow-wrap:anywhere]" numberOfLines={2}>{q.q.replace(/[#*_`>]/g, '').split('\n').find(l => l.trim()) || q.q}</Txt>
              <Pill tone={st.tone} testID={`v2ws-st-${status(q.id)}`}>{st.label}</Pill>
            </View>
          );
        })}
      </Card>
    </Page>
  );
}
