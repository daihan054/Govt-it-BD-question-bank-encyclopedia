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
import { ask } from '@/state/dialog';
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

  const del = async (r: Row, written: boolean) => {
    const date = ymd(new Date(r.submitted_at));
    const yes = await ask({ title: 'Delete this exam?', message: `"${r.exam_title}" (${date}) will be removed from Exam History. This can't be undone.`, ok: 'Delete', danger: true });
    if (!yes) return;
    deleteResults(written ? [] : [r.file], written ? [r.file] : []).catch(() => {});
  };

  const rows = (list: Row[], written: boolean, empty: string, testID: string) => (
    <Table testID={testID}>
      {list.length ? list.map(r => (
        <Tr key={r.file} testID="hist-row">
          <Td><TextLink href={(written ? `/wresult/${encodeURIComponent(r.file)}` : `/result/${encodeURIComponent(r.file)}`) as never}>{r.exam_title}</TextLink></Td>
          <Td>{ymd(new Date(r.submitted_at))}</Td>
          <Td><Txt><B>{String(r.score)}</B>/{r.max_score}</Txt></Td>
          <Td del><Button variant="danger" size="sm" testID="del" accessibilityHint="Delete this exam" onPress={() => del(r, written)}>Delete</Button></Td>
        </Tr>
      )) : <Tr><Td><Mut>{empty}</Mut></Td></Tr>}
    </Table>
  );

  return (
    <Page>
      <H1>Exam History: results and progress</H1>
      <Card>
        <H1 level={2}>MCQ exams</H1>
        {rows(newestFirst(results), false, 'No exams taken yet.', 'mcqHist')}
      </Card>
      <Card>
        <H1 level={2}>Written exams</H1>
        {rows(newestFirst(writtenResults || []), true, 'No written exams taken yet.', 'wHist')}
      </Card>
      <Card>
        <H1 level={2}>MCQ accuracy by topic (weakest first)</H1>
        <Table>
          {weak.length ? weak.map(([t, p, n]) => (
            <Tr key={t}>
              <Td><TextLink href={`/topic/${t}`}>{tn(t)}</TextLink></Td>
              <Td>{`${p}%`}</Td>
              <Td><Mut>{`${n} time${n === 1 ? '' : 's'}`}</Mut></Td>
              <Td><ProgressBar value={p / 100} /></Td>
            </Tr>
          )) : <Tr><Td><Mut>No data yet.</Mut></Td></Tr>}
        </Table>
      </Card>
    </Page>
  );
}
