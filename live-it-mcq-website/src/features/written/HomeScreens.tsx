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
import { shownWritten, useWSource } from '@/features/v3/written/data';
import { ALL_SUBS, useWrittenIds, useWrittenProg } from './data';
import { qCount } from './ui';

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
        <Txt b>A written exam is in progress</Txt>
        <Button variant="primary" href="/wrunning">Resume</Button>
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
            {counts.total} previous-year written questions, each with a model answer.
            {' '}Seen {counts.seen} · Still weak {counts.weak} · Revision today {counts.due}
          </Muted>
        ) : <SkeletonText lines={1} />}
      </Card>
      <Band>Written Exam</Band>
      <Grid>
        <Tile href="/wexam/daily" title="Daily Written" note="5 IT questions · 45 min · 50 marks" />
        <Tile href="/wexam/half" title="Half Written Test" note="8 questions · 90 min · 80 marks" />
        <Tile href="/wexam/full" title="Full Written Test" note="10 questions · 3 hours · 100 marks · 2 general" />
        <Tile href="/wcustom" title="Custom Written Exam" note="Your own topics, question count and time" />
      </Grid>
      <Band>Written Study</Band>
      {counts ? (
        <Grid>
          <Tile href="/wsubjects" title="Subject Care" note="Practise and read by topic" />
          <Tile href="/wdue" title="Today's revision" note={qCount(counts.due)} />
          <Tile href="/wweak" title="Weak questions" note={counts.weak + ' you have not got right yet'} />
          <Tile href="/wrepeat" title="Repeated questions" note={counts.repeat + ' asked in more than one exam'} />
          <Tile href="/wnew" title="Not seen yet" note={qCount(counts.total - counts.seen)} />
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
      <Grid>{list.map(({ key, n }) => <Tile key={key} href={wPath(key)} title={tn(key)} note={qCount(n)} />)}</Grid>
    </>
  );
  return (
    <Page>
      {block('IT subjects', all.filter(c => !GENERAL.includes(c.key)))}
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
  const src = useWSource();
  const list = useMemo(() => (known ? shownWritten(query.data, src) : index ? [] : undefined), [known, query.data, index, src]);
  const rows = useMemo(() => (list ? writtenSubRows(topic, list, prog) : []), [topic, list, prog]);
  return (
    <Page>
      <Heading className="block">{tn(topic)} — Written</Heading>
      {list ? (
        <Muted className="block">{qCount(list.length)}. Subtopics with more questions come up more often in exams — start from the top.</Muted>
      ) : <Skeleton width="80%" />}
      <Row className="my-2.5">
        <Button variant="primary" href={wPath(topic, '')}>Practise all questions</Button>
        <Button href={wReadPath(topic)}>Read like a book</Button>
        <Button href={`/wcustom/${encodeURIComponent(topic)}`}>Exam on this topic</Button>
      </Row>
      <Card>
        {list ? (
          <Table testID="wsubtable">
            <Tr>
              <Td head>Subtopic</Td><Td head>Questions</Td><Td head>Progress</Td><Td head /><Td head />
            </Tr>
            {rows.map(r => (
              <Tr key={r.sub}>
                <Td>
                  <Txt>
                    {r.top ? <><Pill tone="ok">Frequent</Pill>{' '}</> : null}
                    <TextLink href={wPath(topic, r.sub)}>{r.sub || 'Others'}</TextLink>
                  </Txt>
                </Td>
                <Td>{r.n}</Td>
                <Td><ProgressBar value={r.done / r.n} /></Td>
                <Td muted><Muted>{r.done}/{r.n}</Muted></Td>
                <Td><TextLink href={wReadPath(topic, r.sub)}>Read</TextLink></Td>
              </Tr>
            ))}
          </Table>
        ) : <View className="gap-3"><SkeletonText lines={6} /></View>}
      </Card>
    </Page>
  );
}
