import { useRouter } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { Grid } from '@/components/Grid';
import { Check, Input } from '@/components/Input';
import { Page } from '@/components/Page';
import { Row } from '@/components/Row';
import { SkeletonTiles } from '@/components/Skeleton';
import { Muted, Txt } from '@/components/Txt';
import { fetchTopics, useIndex } from '@/data/queries';
import { mcqTopicCounts } from '@/data/select';
import { tn } from '@/lib/bn';
import { customExam } from '@/lib/exam';
import { progress } from '@/lib/history';
import { examMinutes, examPool, perQSec, visibleBank } from '@/lib/settings';
import { tell } from '@/state/dialog';
import { getSettings, progressStore, useSettings } from '@/state/store';
import { Field } from '@/features/mcq/Field';
import { useSource } from '@/features/mcq/data';
import { startExam } from '@/features/mcq/startExam';
import { H1, P } from '@/features/mcq/Blocks';

export default function Custom() {
  const router = useRouter();
  const index = useIndex().data;
  const src = useSource();
  const s = useSettings();
  const [n, setN] = useState('25');
  const [picked, setPicked] = useState<Set<string>>(() => new Set());
  const [busy, setBusy] = useState(false);
  const count = Math.max(1, +n || 25);

  if (!index) return <Page><H1>Custom Exam</H1><SkeletonTiles count={12} /></Page>;
  const list = mcqTopicCounts(index, src);

  const toggle = (t: string, on: boolean) => setPicked(p => {
    const x = new Set(p);
    if (on) x.add(t); else x.delete(t);
    return x;
  });

  const go = async () => {
    const chosen = list.map(t => t.key).filter(t => picked.has(t));
    if (!chosen.length) { void tell('Pick at least one topic.'); return; }
    setBusy(true);
    try {
      const st = getSettings(), p = progressStore.getState();
      const pool = examPool(visibleBank(await fetchTopics(chosen), st));
      startExam(customExam(chosen, count, pool, progress(p.results, p.practice)), router);
    } finally {
      setBusy(false);
    }
  };

  return (
    <Page>
      <H1>Custom Exam</H1>
      <Card>
        <Row className="mb-2.5">
          <Field label="Questions"><Input number testID="n" value={n} onChangeText={setN} keyboardType="numeric" /></Field>
          <P testID="thint">⏱ Time: ~{Math.round(examMinutes(count, s))} min ({perQSec(s)}s × questions)</P>
        </Row>
        <Grid>
          {list.map(({ key, n: c }) => (
            <Check key={key} testID={`ct-${key}`} checked={picked.has(key)} onChange={v => toggle(key, v)}
              label={<Txt>{tn(key)} <Muted>({c})</Muted></Txt>} />
          ))}
        </Grid>
        <View className="mt-3"><Button variant="primary" testID="go" disabled={busy} onPress={go}>Start</Button></View>
      </Card>
    </Page>
  );
}
