import { useMemo, useState, type ReactNode } from 'react';
import { useRouter } from 'expo-router';
import { View } from 'react-native';
import { cn } from '@/components/cn';
import { Grid } from '@/components/Grid';
import { Markdown } from '@/components/Markdown';
import { useTopicMcq } from '@/data/queries';
import type { Question, WrittenQuestion as WQ } from '@/data/types';
import { useWeakWritten } from '@/features/v3/weak/useWeakWritten';
import { rowTitle, useWeakMcq, type WeakKind } from '@/features/v3/weak/useWeakMcq';
import { v4McqCare, v4WCare, v4WRead, V4_WEAK_MCQ, V4_WEAK_W } from '@/lib/v4paths';
import { weakLine, type WeakReport, type WeakRow } from '@/lib/weakness';
import { Btn, Card, Disclosure, ErrorState, LETTERS, Meter, Section, Segmented, SkeletonText, SourceChip, T, useDesktop } from '../../kit';
import { PageHeader } from '../../shell/PageHeader';
import type { ScreenProps } from '../../shell/types';
import { TCOPY } from './copy';

const C = TCOPY.weak;
const NONE_SRC = (src: string) =>
  `No answers yet to ${src === 'practice' ? 'practice' : 'previous-year'} questions in your Subject Care exams. The question source is set in Profile > Settings.`;

function WeakCard4({ kind, row, testID, onRetake, list }: {
  kind: WeakKind; row: WeakRow; testID: string; onRetake: (r: WeakRow) => void; list: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const desk = useDesktop();
  const n = row.stillWrong.length;
  return (
    <Card testID={testID} className={cn('gap-2', desk ? 'self-start' : 'mb-3')}>
      <T b testID="weak-title">{rowTitle(kind, row)}</T>
      <View className="flex-row flex-wrap items-baseline justify-between gap-2">
        <T v="label" tone="sub" testID="weak-nums" className="flex-1">{weakLine(row)}</T>
        <T b tone="no" testID="weak-pct">{`${row.pct}%`}</T>
      </View>
      <Meter value={row.pct / 100} tone="no" label={C.rate} valueText={`${row.pct}%`} testID="weak-bar" />
      {n > 0 ? (
        <View className="mt-1 flex-row flex-wrap gap-2">
          <Btn variant="primary" testID="weak-retake" onPress={() => onRetake(row)}>{C.retake(n)}</Btn>
          <Btn testID="weak-show" onPress={() => setOpen(o => !o)} aria-expanded={open}>{open ? C.hide : C.show}</Btn>
        </View>
      ) : null}
      {open ? <View className="lm-fade mt-1" testID="weak-list">{list}</View> : null}
    </Card>
  );
}

/* desktop: two columns when there is room; a card keeps its own height, so opening one does not stretch its neighbour */
function Cards4({ children }: { children: ReactNode }) {
  return useDesktop() ? <Grid min={400} fit className="mb-3">{children}</Grid> : <>{children}</>;
}

function Report4({ kind, report, src, onRetake, listOf }: {
  kind: WeakKind; report: WeakReport; src: string; onRetake: (r: WeakRow) => void; listOf: (r: WeakRow) => ReactNode;
}) {
  const nothing = !report.rows.length && !report.few.length && !report.clean;
  const card = (r: WeakRow, testID: string) => (
    <WeakCard4 key={r.topic + '\u0000' + r.sub} kind={kind} row={r} testID={testID} onRetake={onRetake} list={listOf(r)} />
  );
  return (
    <>
      {!report.rows.length ? (
        <Card testID="weak-none" className="mb-3"><T>{report.few.length ? C.noneFew : nothing && src !== 'both' ? NONE_SRC(src) : C.none}</T></Card>
      ) : null}
      {report.rows.length ? <Cards4>{report.rows.map(r => card(r, 'weak-row'))}</Cards4> : null}
      {report.few.length > 0 ? (
        <Section title={C.fewTitle} testID="weak-few-sec">
          <T v="label" tone="sub" className="mb-2">{C.fewNote}</T>
          <Cards4>{report.few.map(r => card(r, 'weak-few'))}</Cards4>
        </Section>
      ) : null}
      {report.clean > 0 ? <T v="label" tone="sub" testID="weak-clean" className="mt-1">{C.clean(report.clean)}</T> : null}
    </>
  );
}

function Empty4({ kind }: { kind: WeakKind }) {
  return (
    <Card testID="weak-empty" className="gap-3">
      <T>{C.empty(kind === 'mcq')}</T>
      <Btn variant="primary" href={kind === 'mcq' ? v4McqCare() : v4WCare()} testID="weak-care">{C.openCare}</Btn>
    </Card>
  );
}

const Loading4 = () => <Card testID="weak-loading"><SkeletonText /></Card>;

function QBox({ n, q, children }: { n: number; q: string; children: ReactNode }) {
  return (
    <View testID="weak-q" className="mb-2.5 rounded-[10px] border border-line p-3">
      <View className="flex-row items-start gap-1.5">
        <T b>{`${n}.`}</T>
        <View className="v4-read min-w-0 flex-1"><Markdown text={q} /></View>
      </View>
      {children}
    </View>
  );
}

function McqList4({ row }: { row: WeakRow }) {
  const data = useTopicMcq(row.topic);
  const qs = useMemo(() => {
    const byId = new Map((data.data ?? []).map(q => [q.id, q]));
    return row.stillWrong.map(id => byId.get(id)).filter((q): q is Question => !!q);
  }, [data.data, row.stillWrong]);
  if (!data.data && data.isError) return <ErrorState onRetry={() => { void data.refetch(); }} testID="weak-list-error" />;
  if (data.isPending) return <SkeletonText />;
  if (!qs.length) return <T tone="sub">{C.gone}</T>;
  return (
    <>
      {qs.map((q, i) => {
        const has = q.answer !== null && !!q.options[q.answer];
        return (
          <QBox key={q.id} n={i + 1} q={q.q}>
            <View className="mt-1.5 flex-row items-start gap-1.5">
              <T b tone="ok">{has ? `${C.answer} ${LETTERS[q.answer as number]})` : C.answer}</T>
              <View className="min-w-0 flex-1" testID="weak-answer"><Markdown text={has ? q.options[q.answer as number] : q.answerText || '—'} variant="opt" /></View>
            </View>
          </QBox>
        );
      })}
    </>
  );
}

function WList4({ row, byId }: { row: WeakRow; byId: Map<string, WQ> }) {
  const qs = row.stillWrong.map(id => byId.get(id)).filter((q): q is WQ => !!q);
  if (!qs.length) return <T tone="sub">{C.gone}</T>;
  return (
    <>
      {qs.map((q, i) => (
        <QBox key={q.id} n={i + 1} q={q.q}>
          <View className="mt-1.5"><Btn variant="ghost" href={v4WRead(q.topic, q.sub)} testID="weak-read">{C.readAnswer}</Btn></View>
        </QBox>
      ))}
    </>
  );
}

function McqBody() {
  const { scoped, report, retake, src, failed, retry } = useWeakMcq();
  if (!scoped.length) return <Empty4 kind="mcq" />;
  if (failed) return <ErrorState onRetry={retry} testID="weak-error" />;
  if (!report) return <Loading4 />;
  return <Report4 kind="mcq" report={report} src={src} onRetake={r => void retake(r)} listOf={r => <McqList4 row={r} />} />;
}

function WrittenBody() {
  const { scoped, report, byId, retake, src, failed, retry } = useWeakWritten();
  if (!scoped.length) return <Empty4 kind="written" />;
  if (failed) return <ErrorState onRetry={retry} testID="weak-error" />;
  if (!report) return <Loading4 />;
  return <Report4 kind="written" report={report} src={src} onRetake={retake} listOf={r => <WList4 row={r} byId={byId} />} />;
}

/* /v4/weak/mcq|written: the Weakness Analyzer (v3 useWeakMcq / useWeakWritten, same order and retake) */
export function Weak4({ params }: ScreenProps) {
  const kind: WeakKind = params.kind === 'written' ? 'written' : 'mcq';
  const mcq = kind === 'mcq';
  const router = useRouter();
  return (
    <>
      <PageHeader title={C.title(mcq)} chip={<SourceChip kind={kind} />} testID="weak-h1-head" />
      <View className="mb-3" testID="weak-switch">
        <Segmented<WeakKind> label={C.switch} value={kind} testID="weak-tab"
          onChange={v => router.replace((v === 'mcq' ? V4_WEAK_MCQ : V4_WEAK_W) as never)}
          options={[{ value: 'mcq', label: 'MCQ', testID: 'weak-tab-mcq' }, { value: 'written', label: 'Written', testID: 'weak-tab-written' }]} />
      </View>
      <Disclosure title={C.how} className="mb-3" testID="weak-how-box">
        <T v="label" tone="sub" className="max-w-[860px]" testID="weak-how">{mcq ? C.howMcq : C.howW}</T>
      </Disclosure>
      {mcq ? <McqBody key="m" /> : <WrittenBody key="w" />}
    </>
  );
}
