import { useLocalSearchParams } from 'expo-router';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { Page } from '@/components/Page';
import { ProgressBar } from '@/components/ProgressBar';
import { Row } from '@/components/Row';
import { StatTiles } from '@/components/StatTiles';
import { Table, Td, Tr } from '@/components/Table';
import { B, Txt } from '@/components/Txt';
import { tn } from '@/lib/bn';
import { fmtTime } from '@/lib/dates';
import type { Result } from '@/state/types';
import { RetryCard } from '@/features/mcq/RetryCard';
import { ExplainProvider } from '@/features/mcq/explain';
import { McqAnswer, McqCard, statNow } from '@/features/mcq/McqCard';
import { RESULT_FILTERS, useResultByFile, useResultView } from '@/features/mcq/useResultView';
import { H1, P } from '@/features/mcq/Blocks';

export default function ResultScreen() {
  const { file } = useLocalSearchParams<{ file: string }>();
  const res = useResultByFile(file);
  if (!res) return null;
  return <ExplainProvider><ResultView res={res} /></ExplainProvider>;
}

function ResultView({ res }: { res: Result }) {
  const { cut, sizes, byId, filter, setFilter, pct, list, limit, topics } = useResultView(res);

  return (
    <Page>
      <Card>
        <H1>{res.exam_title}</H1>
        <P>{new Date(res.submitted_at).toLocaleString()}{res.auto_submitted ? ' · auto-submitted when time ran out' : ''}</P>
        <StatTiles items={[
          { value: `${res.score}/${res.max_score}`, label: 'Score' },
          { value: res.correct, label: 'Correct' },
          { value: res.wrong, label: 'Wrong' },
          { value: res.skipped, label: 'Skipped' },
          { value: fmtTime(res.time_used_sec), label: 'Time' },
        ]} />
        <Txt testID="target"><B>{pct >= cut ? '✅ Target reached' : '❌ Below target'}</B> · You {pct}%, target {cut}%</Txt>
      </Card>
      <RetryCard res={res} byId={byId} />
      <Card>
        <H1 level={2}>By topic (weakest first)</H1>
        <Table>
          {topics.map(([t, v]) => (
            <Tr key={t}>
              <Td>{tn(t)}</Td>
              <Td>{`${v.ok}/${v.n}`}</Td>
              <Td><ProgressBar value={v.ok / v.n} /></Td>
            </Tr>
          ))}
        </Table>
      </Card>
      <Row className="mb-2.5">
        {RESULT_FILTERS.map(([f, label]) => (
          <Button key={f} testID={`rf-${f}`} variant={filter === f ? 'primary' : 'default'} onPress={() => setFilter(f)}>{label}</Button>
        ))}
      </Row>
      {list.length ? list.slice(0, limit).map(({ a, q }, i) => (
        <McqCard key={a.id + '-' + a.n} q={q} n={a.n} sizes={sizes} reveal chosen={a.chosen} locked testID={`q${i}`}
          after={<McqAnswer q={q} stat={statNow(q.id)} />} />
      )) : <P>Nothing here.</P>}
    </Page>
  );
}
