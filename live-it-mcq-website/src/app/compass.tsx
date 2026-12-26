import { View } from 'react-native';
import { Card } from '@/components/Card';
import { Grid } from '@/components/Grid';
import { Page } from '@/components/Page';
import { Row } from '@/components/Row';
import { SkeletonTiles } from '@/components/Skeleton';
import { StatTiles } from '@/components/StatTiles';
import { Heading, Muted } from '@/components/Txt';
import { HeatCell, WeakPill } from '@/features/account/HeatCell';
import { useCompass } from '@/features/account/useStats';
import { tn } from '@/lib/bn';

export default function Compass() {
  const c = useCompass();
  const name = (t: string) => c?.names.get(t) || tn(t);
  return (
    <Page>
      <View>
        <Heading>প্রস্তুতি (Compass)</Heading>
        <Muted>তোমার নিজের উত্তরের হিসাব থেকে — কোন topic শক্ত, কোনটা দুর্বল। রঙ যত সবুজ, তত ভালো।</Muted>
        <Card>
          {c ? (
            <StatTiles items={[
              { value: `${c.acc}%`, label: 'সঠিকের হার' },
              { value: `${c.cover}%`, label: 'bank কভার' },
              { value: c.attempted, label: 'প্রশ্ন ছোঁয়া' },
              { value: c.due, label: 'আজ revision' },
            ]} />
          ) : <SkeletonTiles count={4} min={110} />}
          <Muted>readiness = কতটা শুদ্ধভাবে পারো (সঠিকের হার) × কতখানি দেখেছ (কভার)। দুটোই বাড়াও।</Muted>
        </Card>
        {c && c.weak.length > 0 && (
          <Card testID="weak5">
            <Heading level={2}>সবচেয়ে দুর্বল ৫টি</Heading>
            <Row>{c.weak.map(t => <WeakPill key={t.topic} t={t} name={name(t.topic)} />)}</Row>
          </Card>
        )}
        <Heading level={2}>IT বিষয় — heat map</Heading>
        {c ? <Grid min={150} gap={8} testID="heat-it">{c.it.map(t => <HeatCell key={t.topic} t={t} name={name(t.topic)} />)}</Grid>
          : <SkeletonTiles count={8} min={150} />}
        <Heading level={2} className="mt-3.5">General — heat map</Heading>
        {c ? <Grid min={150} gap={8} testID="heat-gen">{c.general.map(t => <HeatCell key={t.topic} t={t} name={name(t.topic)} />)}</Grid>
          : <SkeletonTiles count={4} min={150} />}
        <Muted className="mt-2.5">কোনো cell-এ click করলে সেই topic-এ practice শুরু হবে।</Muted>
      </View>
    </Page>
  );
}
