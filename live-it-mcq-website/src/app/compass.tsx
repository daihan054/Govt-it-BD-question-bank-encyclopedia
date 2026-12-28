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
        <Heading>Compass</Heading>
        <Muted>Based on your own answers: which topics are strong and which are weak. The greener, the better.</Muted>
        <Card>
          {c ? (
            <StatTiles items={[
              { value: `${c.acc}%`, label: 'accuracy' },
              { value: `${c.cover}%`, label: 'bank covered' },
              { value: c.attempted, label: 'questions tried' },
              { value: c.due, label: 'revision today' },
            ]} />
          ) : <SkeletonTiles count={4} min={110} />}
          <Muted>readiness = how accurately you answer (accuracy) × how much you have seen (coverage). Raise both.</Muted>
        </Card>
        {c && c.weak.length > 0 && (
          <Card testID="weak5">
            <Heading level={2}>5 weakest topics</Heading>
            <Row>{c.weak.map(t => <WeakPill key={t.topic} t={t} name={name(t.topic)} />)}</Row>
          </Card>
        )}
        <Heading level={2}>IT topics: heat map</Heading>
        {c ? <Grid min={150} gap={8} testID="heat-it">{c.it.map(t => <HeatCell key={t.topic} t={t} name={name(t.topic)} />)}</Grid>
          : <SkeletonTiles count={8} min={150} />}
        <Heading level={2} className="mt-3.5">General — heat map</Heading>
        {c ? <Grid min={150} gap={8} testID="heat-gen">{c.general.map(t => <HeatCell key={t.topic} t={t} name={name(t.topic)} />)}</Grid>
          : <SkeletonTiles count={4} min={150} />}
        <Muted className="mt-2.5">Click a cell to start practising that topic.</Muted>
      </View>
    </Page>
  );
}
