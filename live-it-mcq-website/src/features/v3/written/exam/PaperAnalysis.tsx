import { useMemo } from 'react';
import { View } from 'react-native';
import { Card } from '@/components/Card';
import { ProgressBar } from '@/components/ProgressBar';
import { StatTiles } from '@/components/StatTiles';
import { Table, Td, Tr } from '@/components/Table';
import { Heading, Muted, Txt } from '@/components/Txt';
import { tn } from '@/lib/bn';
import { analysePaper, rowsOfResult, type PaperRow } from '@/lib/wanalysis';

/* The whole-paper analysis, worked out on the device from the per-question results (no extra AI call). The missing
   points are AI text: plain Txt only. */
export function PaperAnalysis({ rows, testID = 'v3x-analysis' }: { rows: PaperRow[]; testID?: string }) {
  const s = useMemo(() => analysePaper(rows), [rows]);
  if (!rows.length) return null;
  return (
    <Card testID={testID}>
      <Heading level={2}>Paper analysis</Heading>
      <StatTiles items={[
        { value: `${s.total}/${s.max}`, label: 'Marks' },
        { value: `${s.pct}%`, label: 'Score' },
        { value: s.answered, label: 'Answered' },
        { value: s.unanswered, label: 'Not answered' },
        { value: s.flagged, label: 'Flagged' },
      ]} />
      {s.weakest.length > 0 && (
        <View className="mt-2" testID={`${testID}-weak`}>
          <Txt semi>Weakest topics</Txt>
          <Table>
            {s.weakest.map(t => (
              <Tr key={t.topic}>
                <Td>{tn(t.topic)}</Td>
                <Td del>{`${t.got}/${t.max}`}</Td>
                <Td><ProgressBar value={t.max ? t.got / t.max : 0} /></Td>
              </Tr>
            ))}
          </Table>
        </View>
      )}
      {s.repeated.length > 0 && (
        <View className="mt-2" testID={`${testID}-missing`}>
          <Txt semi>Missing again and again</Txt>
          {s.repeated.map((m, k) => <Txt key={k} className="[overflow-wrap:anywhere]">{`• ${m.text} (${m.n} answers)`}</Txt>)}
        </View>
      )}
      <Muted className="mt-2 block">Worked out from the marks above. AI marks are an estimate — a real examiner may mark differently.</Muted>
    </Card>
  );
}

/* the same analysis on a saved written result (for the result page) */
export function ResultAnalysis({ answers, testID }: {
  answers: { topic: string; marks: number; got: number; ai?: { miss?: string[]; flags?: string[] } }[]; testID?: string;
}) {
  const rows = useMemo(() => rowsOfResult(answers), [answers]);
  return <PaperAnalysis rows={rows} testID={testID} />;
}
