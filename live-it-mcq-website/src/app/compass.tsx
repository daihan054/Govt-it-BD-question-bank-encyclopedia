import { Link } from 'expo-router';
import { useMemo } from 'react';
import { Pressable, View } from 'react-native';
import { Card } from '@/components/Card';
import { cn } from '@/components/cn';
import { Grid } from '@/components/Grid';
import { Page } from '@/components/Page';
import { Pill } from '@/components/Pill';
import { Row } from '@/components/Row';
import { SkeletonTiles } from '@/components/Skeleton';
import { StatTiles } from '@/components/StatTiles';
import { Txt } from '@/components/Txt';
import { tn } from '@/lib/bn';
import { ymd } from '@/lib/dates';
import { dueToday } from '@/lib/history';
import { compassStats, heatCls, type TopicMastery } from '@/lib/stats';
import { H1, P } from '@/features/mcq/Blocks';
import { useHist, useIdMaps, useSource, visibleIn } from '@/features/mcq/data';
import { useMastery } from '@/features/mcq/mastery';

const HEAT = {
  h0: 'border-line bg-soft',
  h1: 'border-no bg-nobg',
  h2: 'border-warn bg-[#fff6e5] dark:bg-[#3a2e12]',
  h3: 'border-ok bg-okbg',
};

function Cell({ t }: { t: TopicMastery }) {
  return (
    <Link href={`/topic/${t.topic}`} asChild>
      <Pressable testID="hcell" className={cn('rounded-[10px] border px-3 py-2.5 web:cursor-pointer', HEAT[heatCls(t.acc)])}>
        <Txt b size="text-[0.95rem]">{tn(t.topic)}</Txt>
        <Txt size="text-[0.78rem]">{t.acc === null ? 'এখনো দেখা হয়নি' : Math.round(t.acc * 100) + '% সঠিক'}</Txt>
        <Txt size="text-[0.78rem]" tone="text-mut">{t.attempted}/{t.total} প্রশ্ন ছোঁয়া</Txt>
      </Pressable>
    </Link>
  );
}

export default function Compass() {
  const m = useMastery();
  const maps = useIdMaps();
  const hist = useHist();
  const src = useSource();
  const due = useMemo(() => (maps ? dueToday(hist, maps.mcq, visibleIn(maps.mcq, src), ymd()).length : 0), [maps, hist, src]);
  const intro = <><H1>প্রস্তুতি (Compass)</H1><P>তোমার নিজের উত্তরের হিসাব থেকে — কোন topic শক্ত, কোনটা দুর্বল। রঙ যত সবুজ, তত ভালো।</P></>;
  if (!m) return <Page>{intro}<SkeletonTiles count={8} min={150} /></Page>;
  const c = compassStats(m, due);
  return (
    <Page>
      {intro}
      <Card>
        <StatTiles items={[
          { value: `${c.acc}%`, label: 'সঠিকের হার' }, { value: `${c.cover}%`, label: 'bank কভার' },
          { value: c.attempted, label: 'প্রশ্ন ছোঁয়া' }, { value: c.due, label: 'আজ revision' },
        ]} />
        <P>readiness = কতটা শুদ্ধভাবে পারো (সঠিকের হার) × কতখানি দেখেছ (কভার)। দুটোই বাড়াও।</P>
      </Card>
      {c.weak.length > 0 && (
        <Card>
          <H1 level={2}>সবচেয়ে দুর্বল ৫টি</H1>
          <Row>
            {c.weak.map(t => (
              <Link key={t.topic} href={`/topic/${t.topic}`} asChild>
                <Pressable className="web:cursor-pointer"><Pill tone="warn">{`${tn(t.topic)} · ${Math.round((t.acc as number) * 100)}%`}</Pill></Pressable>
              </Link>
            ))}
          </Row>
        </Card>
      )}
      <H1 level={2}>IT বিষয় — heat map</H1>
      <Grid min={150} gap={8}>{c.it.map(t => <Cell key={t.topic} t={t} />)}</Grid>
      <View className="mt-3.5"><H1 level={2}>General — heat map</H1></View>
      <Grid min={150} gap={8}>{c.general.map(t => <Cell key={t.topic} t={t} />)}</Grid>
      <View className="mt-2.5"><P>কোনো cell-এ click করলে সেই topic-এ practice শুরু হবে।</P></View>
    </Page>
  );
}
