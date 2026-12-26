import { useFocusEffect } from 'expo-router';
import { useCallback, useMemo, useState } from 'react';
import { View } from 'react-native';
import { Band } from '@/components/Band';
import { Button, TextLink } from '@/components/Button';
import { Card } from '@/components/Card';
import { Grid } from '@/components/Grid';
import { Page } from '@/components/Page';
import { Pill } from '@/components/Pill';
import { ProgressBar } from '@/components/ProgressBar';
import { Row } from '@/components/Row';
import { Skeleton, SkeletonText, SkeletonTiles } from '@/components/Skeleton';
import { Table, Td, Tr } from '@/components/Table';
import { Tile } from '@/components/Tile';
import { Heading, Muted, Txt } from '@/components/Txt';
import { useIndex, useWrittenTopic } from '@/data/queries';
import { writtenTopicCounts } from '@/data/select';
import { GENERAL, tn } from '@/lib/bn';
import { ymd } from '@/lib/dates';
import { writtenSubRows } from '@/lib/written';
import { wRunning } from '@/state/session';
import { ALL_SUBS, useWrittenIds, useWrittenProg } from './data';

export const wPath = (topic: string, sub?: string) => `/w/${encodeURIComponent(topic)}` + (sub === undefined ? '' : '/' + encodeURIComponent(sub || ALL_SUBS));
export const wReadPath = (topic: string, sub?: string) => `/wread/${encodeURIComponent(topic)}` + (sub ? '/' + encodeURIComponent(sub) : '');

function useRunningWritten(): boolean {
  const [on, setOn] = useState(() => !!wRunning());
  useFocusEffect(useCallback(() => setOn(!!wRunning()), []));
  return on;
}

export function RunningCard() {
  if (!useRunningWritten()) return null;
  return (
    <Card testID="wrunning-card">
      <Row between>
        <Txt b>একটি written পরীক্ষা চলছে</Txt>
        <Button variant="primary" href="/wrunning">ফিরে যান</Button>
      </Row>
    </Card>
  );
}

/* app.js writtenHome() */
export function WrittenHome() {
  const index = useIndex().data;
  const topicOf = useWrittenIds();
  const prog = useWrittenProg();
  const counts = useMemo(() => {
    if (!index || !topicOf) return null;
    const today = ymd();
    let seen = 0, weak = 0, due = 0;
    for (const [id, h] of prog) {
      if (!topicOf.has(id)) continue;
      seen++;
      if (h.grade !== 'ok') weak++;
      if (h.due && h.due <= today) due++;
    }
    return { total: index.written.count, repeat: index.written.repeat, seen, weak, due };
  }, [index, topicOf, prog]);

  return (
    <Page>
      <RunningCard />
      <Card>
        <Heading>Written</Heading>
        {counts ? (
          <Muted testID="wsummary">
            {counts.total} টি বিগত বছরের written প্রশ্ন, প্রতিটিতে মডেল উত্তর।
            {' '}দেখেছেন {counts.seen} টি · এখনো দুর্বল {counts.weak} টি · আজ revision {counts.due} টি
          </Muted>
        ) : <SkeletonText lines={1} />}
      </Card>
      <Band>Written Exam</Band>
      <Grid>
        <Tile href="/wexam/daily" title="দৈনিক Written" note="৫টি IT প্রশ্ন · ৪৫ মিনিট · ৫০ নম্বর" />
        <Tile href="/wexam/half" title="Half Written Test" note="৮ প্রশ্ন · ৯০ মিনিট · ৮০ নম্বর" />
        <Tile href="/wexam/full" title="Full Written Test" note="১০ প্রশ্ন · ৩ ঘণ্টা · ১০০ নম্বর · ২টি general" />
        <Tile href="/wcustom" title="Custom Written Exam" note="নিজের topic, প্রশ্ন সংখ্যা ও সময়" />
      </Grid>
      <Band>Written Study</Band>
      {counts ? (
        <Grid>
          <Tile href="/wsubjects" title="সাবজেক্ট কেয়ার" note="topic ধরে practice ও পড়া" />
          <Tile href="/wdue" title="আজকের revision" note={counts.due + ' টি প্রশ্ন'} />
          <Tile href="/wweak" title="দুর্বল প্রশ্ন" note={counts.weak + ' টি, যেগুলো এখনো পারেননি'} />
          <Tile href="/wrepeat" title="বারবার আসা প্রশ্ন" note={counts.repeat + ' টি একাধিক পরীক্ষায় এসেছে'} />
          <Tile href="/wnew" title="এখনো দেখিনি" note={(counts.total - counts.seen) + ' টি'} />
        </Grid>
      ) : <SkeletonTiles count={5} />}
    </Page>
  );
}

/* app.js writtenSubjects() */
export function WrittenSubjects() {
  const index = useIndex().data;
  if (!index) return <Page><SkeletonTiles count={12} /></Page>;
  const all = writtenTopicCounts(index);
  const block = (title: string, list: typeof all) => (
    <>
      <Band>{title}</Band>
      <Grid>{list.map(({ key, n }) => <Tile key={key} href={wPath(key)} title={tn(key)} note={n + ' টি প্রশ্ন'} />)}</Grid>
    </>
  );
  return (
    <Page>
      {block('IT বিষয়', all.filter(c => !GENERAL.includes(c.key)))}
      {block('General', all.filter(c => GENERAL.includes(c.key)))}
    </Page>
  );
}

/* app.js writtenTopic(topic) without a subtopic: the subtopic table */
export function WrittenTopic({ topic }: { topic: string }) {
  const index = useIndex().data;
  const known = !!index?.written.topics.some(t => t.topic === topic);
  const query = useWrittenTopic(known ? topic : undefined);
  const prog = useWrittenProg();
  const list = known ? query.data : index ? [] : undefined;
  const rows = useMemo(() => (list ? writtenSubRows(topic, list, prog) : []), [topic, list, prog]);
  return (
    <Page>
      <Heading className="block">{tn(topic)} — Written</Heading>
      {list ? (
        <Muted className="block">{list.length} টি প্রশ্ন। যে subtopic-এ প্রশ্ন বেশি, পরীক্ষায় সেখান থেকেই বেশি আসে — উপরেরগুলো আগে করুন।</Muted>
      ) : <Skeleton width="80%" />}
      <Row className="my-2.5">
        <Button variant="primary" href={wPath(topic, '')}>সব প্রশ্ন practice</Button>
        <Button href={wReadPath(topic)}>বই-এর মতো পড়ুন</Button>
        <Button href={`/wcustom/${encodeURIComponent(topic)}`}>এই topic-এ পরীক্ষা</Button>
      </Row>
      <Card>
        {list ? (
          <Table testID="wsubtable">
            <Tr>
              <Td head>Subtopic</Td><Td head>প্রশ্ন</Td><Td head>অগ্রগতি</Td><Td head /><Td head />
            </Tr>
            {rows.map(r => (
              <Tr key={r.sub}>
                <Td>
                  <Txt>
                    {r.top ? <><Pill tone="ok">বেশি আসে</Pill>{' '}</> : null}
                    <TextLink href={wPath(topic, r.sub)}>{r.sub || 'অন্যান্য'}</TextLink>
                  </Txt>
                </Td>
                <Td>{r.n}</Td>
                <Td><ProgressBar value={r.done / r.n} /></Td>
                <Td muted><Muted>{r.done}/{r.n}</Muted></Td>
                <Td><TextLink href={wReadPath(topic, r.sub)}>পড়ুন</TextLink></Td>
              </Tr>
            ))}
          </Table>
        ) : <View className="gap-3"><SkeletonText lines={6} /></View>}
      </Card>
    </Page>
  );
}
