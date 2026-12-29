import type { Href } from 'expo-router';
import { useState, type ReactNode } from 'react';
import { View } from 'react-native';
import { Band } from '@/components/Band';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { Page } from '@/components/Page';
import { ProgressBar } from '@/components/ProgressBar';
import { Row } from '@/components/Row';
import { Skeleton } from '@/components/Skeleton';
import { Heading, Muted, Txt } from '@/components/Txt';
import { tn } from '@/lib/bn';
import { ALL_QUESTIONS, subLabel } from '@/lib/exam';
import { V3_WEAK_MCQ, V3_WEAK_W, v3McqCare, v3WCare } from '@/lib/v3paths';
import { wSubName } from '@/lib/wcover';
import { weakLine, type WeakReport, type WeakRow } from '@/lib/weakness';

/* the Weakness Analyzer pages' shared parts: heading, MCQ/Written switch, one card per weak subtopic, empty state */

export type WeakKind = 'mcq' | 'written';

const subName = (kind: WeakKind, sub: string) => (kind === 'mcq' ? (sub ? subLabel(sub) : ALL_QUESTIONS) : wSubName(sub));
export const rowTitle = (kind: WeakKind, r: { topic: string; sub: string }) => `${subName(kind, r.sub)} (${tn(r.topic)})`;

function Switch({ kind }: { kind: WeakKind }) {
  return (
    <Row className="mb-3" testID="weak-switch">
      <Button size="sm" href={V3_WEAK_MCQ as Href} variant={kind === 'mcq' ? 'primary' : 'default'} testID="weak-tab-mcq" aria-pressed={kind === 'mcq'}>MCQ</Button>
      <Button size="sm" href={V3_WEAK_W as Href} variant={kind === 'written' ? 'primary' : 'default'} testID="weak-tab-written" aria-pressed={kind === 'written'}>Written</Button>
    </Row>
  );
}

export function WeakCard({ kind, row, testID, onRetake, list }: {
  kind: WeakKind; row: WeakRow; testID: string; onRetake: (r: WeakRow) => void; list: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const n = row.stillWrong.length;
  return (
    <Card testID={testID} className="gap-2">
      <Txt b testID="weak-title">{rowTitle(kind, row)}</Txt>
      <Row between className="flex-wrap">
        <Txt testID="weak-nums" className="flex-1">{weakLine(row)}</Txt>
        <Txt b tone="text-no" testID="weak-pct">{`${row.pct}%`}</Txt>
      </Row>
      <ProgressBar value={row.pct / 100} fill="bg-no" testID="weak-bar" />
      <Row className="mt-1 flex-wrap">
        {n > 0 && <Button variant="primary" size="sm" testID="weak-retake" onPress={() => onRetake(row)}>{`Retake still-wrong (${n})`}</Button>}
        {n > 0 && (
          <Button size="sm" testID="weak-show" onPress={() => setOpen(o => !o)} aria-expanded={open}>
            {open ? 'Hide questions' : 'Show questions'}
          </Button>
        )}
      </Row>
      {open && <View className="lm-fade mt-1" testID="weak-list">{list}</View>}
    </Card>
  );
}

export function Report({ kind, report, onRetake, listOf }: {
  kind: WeakKind; report: WeakReport; onRetake: (r: WeakRow) => void; listOf: (r: WeakRow) => ReactNode;
}) {
  const card = (r: WeakRow, testID: string) => (
    <WeakCard key={r.topic + '\u0000' + r.sub} kind={kind} row={r} testID={testID} onRetake={onRetake} list={listOf(r)} />
  );
  return (
    <>
      {!report.rows.length && (
        <Card testID="weak-none"><Txt>{report.few.length ? 'No subtopic has 5 or more answers with mistakes yet.' : 'No mistakes so far in your Subject Care exams.'}</Txt></Card>
      )}
      {report.rows.map(r => card(r, 'weak-row'))}
      {report.few.length > 0 && (
        <>
          <Band>Not enough data yet</Band>
          <Muted className="mb-2">Fewer than 5 answered questions here, so the rate may change a lot.</Muted>
          {report.few.map(r => card(r, 'weak-few'))}
        </>
      )}
      {report.clean > 0 && <Muted testID="weak-clean" className="mt-1">{`${report.clean} subtopic${report.clean === 1 ? '' : 's'} with no mistakes`}</Muted>}
    </>
  );
}

export function Shell({ kind, children }: { kind: WeakKind; children: ReactNode }) {
  return (
    <Page>
      <Heading testID="weak-h1">{kind === 'mcq' ? 'Weakness Analyzer: MCQ' : 'Weakness Analyzer: Written'}</Heading>
      <Muted className="mb-2.5" testID="weak-how">
        {kind === 'mcq'
          ? 'Counts only your Subject Care MCQ exams. Untouched questions are not counted, only the ones you answered. Weakest subtopics first, by error rate.'
          : 'Counts only your Subject Care written exams. Ungraded questions are not counted; Partly counts as half wrong. Weakest subtopics first, by error rate.'}
      </Muted>
      <Switch kind={kind} />
      {children}
    </Page>
  );
}

export function Empty({ kind }: { kind: WeakKind }) {
  return (
    <Card testID="weak-empty" className="gap-2">
      <Txt>{`You have not taken a ${kind === 'mcq' ? 'Subject Care MCQ' : 'Subject Care written'} exam yet. Take one and your weak subtopics show up here.`}</Txt>
      <Row><Button variant="primary" href={(kind === 'mcq' ? v3McqCare() : v3WCare()) as Href} testID="weak-care">Open Subject Care</Button></Row>
    </Card>
  );
}

export const Loading = () => <Card testID="weak-loading" className="gap-3"><Skeleton /><Skeleton /><Skeleton /></Card>;
