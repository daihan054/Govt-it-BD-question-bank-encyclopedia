import { Button, TextLink } from '@/components/Button';
import { Card } from '@/components/Card';
import { Page } from '@/components/Page';
import { ProgressBar } from '@/components/ProgressBar';
import { Table, Td, Tr } from '@/components/Table';
import { B, Txt } from '@/components/Txt';
import { tn } from '@/lib/bn';
import { ymd } from '@/lib/dates';
import { type HistRow, useHistory } from '@/features/mcq/useHistory';
import { H1, P } from '@/features/mcq/Blocks';

const Mut = ({ children }: { children: string }) => <Txt size="text-[0.9rem]" tone="text-mut">{children}</Txt>;

export default function Results() {
  const { mcq, written: wHist, weak, del } = useHistory();

  const rows = (list: HistRow[], written: boolean, empty: string, testID: string) => (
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
        {rows(mcq, false, 'No exams taken yet.', 'mcqHist')}
      </Card>
      <Card>
        <H1 level={2}>Written exams</H1>
        {rows(wHist, true, 'No written exams taken yet.', 'wHist')}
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
