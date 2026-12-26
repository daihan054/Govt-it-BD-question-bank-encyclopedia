import { useMemo } from 'react';
import { Button, TextLink } from '@/components/Button';
import { Card } from '@/components/Card';
import { Page } from '@/components/Page';
import { ProgressBar } from '@/components/ProgressBar';
import { Table, Td, Tr } from '@/components/Table';
import { B, Txt } from '@/components/Txt';
import { tn } from '@/lib/bn';
import { ymd } from '@/lib/dates';
import { weakTopics } from '@/lib/history';
import { useProgress } from '@/state/store';
import { useHist, useIdMaps } from '@/features/mcq/data';
import { H1, P } from '@/features/mcq/Blocks';

const Mut = ({ children }: { children: string }) => <Txt size="text-[0.9rem]" tone="text-mut">{children}</Txt>;

type Row = { file: string; exam_title: string; submitted_at: string; score: number; max_score: number };
const newestFirst = <R extends Row>(list: R[]) => list.slice().sort((a, b) => (a.submitted_at < b.submitted_at ? 1 : -1));

export default function Results() {
  const results = useProgress(s => s.results);
  const writtenResults = useProgress(s => s.writtenResults);
  const deleteResults = useProgress(s => s.deleteResults);
  const hist = useHist();
  const maps = useIdMaps();
  const weak = useMemo(() => (maps ? weakTopics(hist, maps.mcq) : []), [hist, maps]);

  const del = (r: Row, written: boolean) => {
    const date = ymd(new Date(r.submitted_at));
    if (!window.confirm(`"${r.exam_title}" (${date}) পরীক্ষাটা মুছে ফেলবেন? এটা ফেরানো যাবে না।`)) return;
    deleteResults(written ? [] : [r.file], written ? [r.file] : []).catch(() => {});
  };

  const rows = (list: Row[], written: boolean, empty: string, testID: string) => (
    <Table testID={testID}>
      {list.length ? list.map(r => (
        <Tr key={r.file} testID="hist-row">
          <Td><TextLink href={(written ? `/wresult/${encodeURIComponent(r.file)}` : `/result/${encodeURIComponent(r.file)}`) as never}>{r.exam_title}</TextLink></Td>
          <Td>{ymd(new Date(r.submitted_at))}</Td>
          <Td><Txt><B>{String(r.score)}</B>/{r.max_score}</Txt></Td>
          <Td del><Button variant="danger" size="sm" testID="del" accessibilityHint="এই পরীক্ষাটা মুছুন" onPress={() => del(r, written)}>মুছুন</Button></Td>
        </Tr>
      )) : <Tr><Td><Mut>{empty}</Mut></Td></Tr>}
    </Table>
  );

  return (
    <Page>
      <H1>Exam History — রেজাল্ট ও অগ্রগতি</H1>
      <Card>
        <H1 level={2}>MCQ পরীক্ষা</H1>
        {rows(newestFirst(results), false, 'এখনো কোনো পরীক্ষা দেননি।', 'mcqHist')}
      </Card>
      <Card>
        <H1 level={2}>Written পরীক্ষা</H1>
        {rows(newestFirst(writtenResults || []), true, 'এখনো কোনো written পরীক্ষা দেননি।', 'wHist')}
      </Card>
      <Card>
        <H1 level={2}>MCQ topic অনুযায়ী সঠিকের হার (দুর্বলটা আগে)</H1>
        <Table>
          {weak.length ? weak.map(([t, p, n]) => (
            <Tr key={t}>
              <Td><TextLink href={`/topic/${t}`}>{tn(t)}</TextLink></Td>
              <Td>{`${p}%`}</Td>
              <Td><Mut>{`${n} বার`}</Mut></Td>
              <Td><ProgressBar value={p / 100} /></Td>
            </Tr>
          )) : <Tr><Td><Mut>তথ্য নেই।</Mut></Td></Tr>}
        </Table>
      </Card>
    </Page>
  );
}
