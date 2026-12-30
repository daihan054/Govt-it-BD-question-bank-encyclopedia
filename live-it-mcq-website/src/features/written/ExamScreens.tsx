import { useRouter } from 'expo-router';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Platform, View } from 'react-native';
import { BottomBar, Timer } from '@/components/BottomBar';
import { Button, TextLink } from '@/components/Button';
import { Card } from '@/components/Card';
import { Details } from '@/components/Details';
import { Grid } from '@/components/Grid';
import { Check, Input } from '@/components/Input';
import { Page } from '@/components/Page';
import { Pill } from '@/components/Pill';
import { ProgressBar } from '@/components/ProgressBar';
import { Row } from '@/components/Row';
import { SkeletonCard, SkeletonText } from '@/components/Skeleton';
import { StatTiles } from '@/components/StatTiles';
import { Table, Td, Tr } from '@/components/Table';
import { Heading, Muted, Txt } from '@/components/Txt';
import { fetchWrittenTopics, useIndex } from '@/data/queries';
import { writtenTopicCounts } from '@/data/select';
import { shownWritten, useWSource } from '@/features/v3/written/data';
import { tn } from '@/lib/bn';
import { fmtTime, r2 } from '@/lib/dates';
import {
  finishWritten, GRADES, gradeFromInput, gradeMarks, pickWritten, presetWrittenExam, writtenProgress, writtenTimeUsed, WPRESETS, wTopics,
} from '@/lib/written';
import { getMode } from '@/lib/uiMode';
import { cancelExit } from '@/lib/v3paths';
import { ask, tell } from '@/state/dialog';
import { dropWRunning, wRunning } from '@/state/session';
import { progressStore, useProgress } from '@/state/store';
import type { AiSummary, Grade, RunningWritten } from '@/state/types';
import { AiEntry } from './ai/AiEntry';
import { WrittenRetryCard } from './cover';
import { ResultAnalysis } from '@/features/v3/written/exam/PaperAnalysis';
import { modelAnswer, useAllWritten, useWrittenByIds } from './data';
import { startWritten } from './start';
import { useWResult } from './useWResult';
import { Expl, qCount, QBox, QHead } from './ui';
import { WMarkdown } from './WMarkdown';

/* app.js writtenCustom(topic); with a source setting the topics and counts are those of its questions */
export function WrittenCustom({ topic }: { topic?: string }) {
  const router = useRouter();
  const src = useWSource();
  const index = useIndex().data;
  const all = useAllWritten(src !== 'both').data;
  const list = useMemo(() => {
    if (src === 'both') return index ? writtenTopicCounts(index) : [];
    return all ? wTopics(shownWritten(all, src) ?? []).map(([key, n]) => ({ key, n })) : [];
  }, [index, all, src]);
  const ready = src === 'both' ? !!index : !!all;
  const [n, setN] = useState('5');
  const [min, setMin] = useState('45');
  const [mk, setMk] = useState('10');
  const [picked, setPicked] = useState<Set<string>>(() => new Set(topic ? [topic] : []));
  const [busy, setBusy] = useState(false);
  const go = async () => {
    const chosen = list.map(c => c.key).filter(t => picked.has(t));
    if (!chosen.length) return tell('Pick at least one topic.');
    setBusy(true);
    try {
      const written = shownWritten(await fetchWrittenTopics(chosen), src) ?? [];
      const prog = writtenProgress(progressStore.getState().written);
      await startWritten({
        id: 'w-custom', title: 'Written: ' + chosen.map(tn).join(', '),
        minutes: Math.max(5, +min || 45), marks: Math.max(1, +mk || 10),
        questions: pickWritten(Math.max(1, +n || 5), chosen, written, prog),
      }, router);
    } finally {
      setBusy(false);
    }
  };
  return (
    <Page>
      <Heading className="block">Custom Written Exam</Heading>
      <Card>
        <Row className="mb-2.5">
          <Row gap="gap-1.5"><Txt>Questions</Txt><Input number value={n} onChangeText={setN} testID="wc-n" /></Row>
          <Row gap="gap-1.5"><Txt>Minutes</Txt><Input number value={min} onChangeText={setMin} testID="wc-min" /></Row>
          <Row gap="gap-1.5"><Txt>Marks per question</Txt><Input number value={mk} onChangeText={setMk} testID="wc-mk" /></Row>
        </Row>
        {ready ? (
          <Grid>
            {list.map(({ key, n: c }) => (
              <Check key={key} testID={`wc-${key}`} checked={picked.has(key)}
                onChange={v => setPicked(p => { const s = new Set(p); if (v) s.add(key); else s.delete(key); return s; })}
                label={<Txt>{tn(key)} <Muted>({c})</Muted></Txt>} />
            ))}
          </Grid>
        ) : <SkeletonText lines={6} />}
        <View className="mt-3">
          <Button variant="primary" onPress={go} disabled={busy} testID="wc-go">Start</Button>
        </View>
      </Card>
    </Page>
  );
}

/* #/wexam/<key>: a preset written exam (app.js route()), drawn from the questions of the written source setting */
export function WrittenPreset({ which }: { which: string }) {
  const router = useRouter();
  const src = useWSource();
  const all = useAllWritten().data;
  const hydrated = useProgress(s => s.hydrated);
  const started = useRef(false);
  useEffect(() => {
    if (!WPRESETS[which]) {
      router.replace('/');
      return;
    }
    if (!all || !hydrated || started.current) return;
    started.current = true;
    const exam = presetWrittenExam(which, shownWritten(all, src) ?? [], writtenProgress(progressStore.getState().written));
    startWritten(exam, router, true).then(ok => { if (!ok) router.replace('/written'); });
  }, [which, all, hydrated, router, src]);
  return <Page><SkeletonCard options={0} /></Page>;
}

function useRunning(): RunningWritten | null {
  const [S] = useState(() => wRunning());
  return S;
}

function useGoWrittenIfIdle(S: RunningWritten | null) {
  const router = useRouter();
  useEffect(() => { if (!S) router.replace('/written'); }, [S, router]);
}

/* cancel the running written exam after asking, and go back where it came from (v3: its subtopic page) */
async function cancelWritten(router: ReturnType<typeof useRouter>, examId: string) {
  const yes = await ask({
    title: 'Cancel this exam?', message: 'Nothing will be saved.', ok: 'Cancel exam', cancel: 'Keep going', danger: true,
  });
  if (!yes) return;
  dropWRunning();
  router.replace(cancelExit('written', getMode(), null, examId) as never);
}

const PRINT_CSS = `@media print{[data-testid="top"],[data-testid="bar"],.lm-noprint,[data-testid="star"]{display:none!important}
html,body,#root,#root *{overflow:visible!important;height:auto!important;max-height:none!important}}`;

function usePrintStyle() {
  useEffect(() => {
    if (Platform.OS !== 'web') return;
    const el = document.createElement('style');
    el.textContent = PRINT_CSS;
    document.head.appendChild(el);
    return () => el.remove();
  }, []);
}

/* app.js writtenPaper(): the question paper with the timer */
export function WrittenPaper() {
  const router = useRouter();
  const S = useRunning();
  useGoWrittenIfIdle(S);
  usePrintStyle();
  const qs = useWrittenByIds(S?.ids);
  const left = () => (S ? S.minutes * 60 - (Date.now() - S.startedAt) / 1000 : 0);
  const [secs, setSecs] = useState(left);
  useEffect(() => {
    if (!S) return;
    const tick = () => {
      const l = left();
      setSecs(l);
      if (l <= 0) {
        clearInterval(id);
        router.replace('/wgrade');
      }
    };
    const id = setInterval(tick, 500);
    tick();
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [S, router]);
  if (!S) return <Page />;
  const cancel = () => cancelWritten(router, S.id);
  const count = qs?.length ?? S.ids.length;
  return (
    <>
      <Page>
        <View className="items-center">
          <Heading className="text-center">{S.title}</Heading>
          <Muted className="text-center">Full marks {count * S.marks} · Time {S.minutes} min · {S.marks} marks each</Muted>
          <View className="lm-noprint"><Muted className="text-center">Write your answers on paper. When time is up, mark them yourself, or photograph your answer sheet and let AI mark it.</Muted></View>
        </View>
        {qs ? qs.map((q, i) => (
          <QBox key={q.id} testID="wpaper-q" className="[break-inside:avoid]">
            <QHead><Txt b>{i + 1}.</Txt><Pill>{S.marks}</Pill></QHead>
            <WMarkdown text={q.q} />
          </QBox>
        )) : <><SkeletonCard options={0} /><SkeletonCard options={0} /></>}
      </Page>
      <BottomBar>
        <Timer low={secs < 300}>{fmtTime(secs)}</Timer>
        <Muted>{qCount(count)}</Muted>
        <Button variant="primary" onPress={() => router.push('/wgrade')} testID="wsubmit">Submit and mark yourself</Button>
        <Button onPress={() => Platform.OS === 'web' && window.print()} testID="wprint">Print</Button>
        <Button onPress={cancel} testID="wcancel">Cancel</Button>
      </BottomBar>
    </>
  );
}

/* app.js writtenGrade(): model answers next to the questions, the student marks each one */
export function WrittenGrade() {
  const router = useRouter();
  const S = useRunning();
  useGoWrittenIfIdle(S);
  const qs = useWrittenByIds(S?.ids);
  const drafts = useProgress(s => s.drafts);
  const [used] = useState(() => (S ? writtenTimeUsed(S) : 0));
  const [answers, setAnswers] = useState<string[] | null>(null);
  const [got, setGot] = useState<(number | null)[]>([]);
  const [grades, setGrades] = useState<(Grade | null)[]>([]);
  const [typed, setTyped] = useState<string[]>([]);
  const [btn, setBtn] = useState<(Grade | null)[]>([]);
  const [ai, setAi] = useState<(AiSummary | null)[]>([]);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!qs) return;
    let live = true;
    setGot(qs.map(() => null));
    setGrades(qs.map(() => null));
    setTyped(qs.map(() => ''));
    setBtn(qs.map(() => null));
    setAi(qs.map(() => null));
    Promise.all(qs.map(modelAnswer)).then(a => live && setAnswers(a));
    return () => { live = false; };
  }, [qs]);

  if (!S) return <Page />;
  const marks = gradeMarks(S.marks);
  const n = qs?.length ?? 0;
  const done = got.filter(x => x !== null).length;
  const total = r2(got.reduce<number>((a, b) => a + (b || 0), 0));
  const qMinutes = Math.max(1, Math.round(S.minutes / Math.max(1, n)));

  const setAt = <T,>(xs: T[], i: number, v: T) => xs.map((x, k) => (k === i ? v : x));
  const press = (i: number, g: Grade, m: number) => {
    setGot(x => setAt(x, i, m));
    setGrades(x => setAt(x, i, g));
    setTyped(x => setAt(x, i, ''));
    setBtn(x => setAt(x, i, g));
  };
  const type = (i: number, value: string) => {
    const { got: v, grade } = gradeFromInput(value, S.marks);
    setTyped(x => setAt(x, i, value));
    setBtn(x => setAt(x, i, null));
    setGot(x => setAt(x, i, v));
    setGrades(x => setAt(x, i, grade));
  };
  const finish = async () => {
    if (!qs || saving) return;
    if (got.some(x => x === null) && !(await ask({
      title: 'Some questions have no marks', message: 'They will count as 0. Finish anyway?', ok: 'Finish',
    }))) return;
    const res = finishWritten(S, qs, got, grades, used, undefined, ai);
    const store = progressStore.getState();
    qs.forEach((q, i) => {
      const summary = ai[i];
      if (summary) store.gradeWritten(q.id, grades[i] || 'no', S.id, summary);
      else store.gradeWritten(q.id, grades[i] || 'no', S.id);
    });
    setSaving(true);
    let file: string;
    try {
      file = await store.saveWrittenResult(res);
    } catch {
      setSaving(false);
      return;
    }
    dropWRunning();
    router.replace(`/wresult/${encodeURIComponent(file)}`);
  };

  return (
    <Page>
      <Heading className="block">Mark your answers</Heading>
      <Muted className="block">Compare each answer with the model answer and mark yourself honestly. Time taken: {fmtTime(used)}.</Muted>
      {qs && answers ? qs.map((q, i) => (
        <QBox key={q.id} testID="wgrade-q">
          <QHead>
            <Row className="shrink content-center"><Txt b>{i + 1}.</Txt><Pill>{tn(q.topic)}</Pill><Pill>{S.marks} marks</Pill></Row>
          </QHead>
          <WMarkdown text={q.q} />
          {(drafts || {})[q.id] ? (
            <Details summary="Your notes" testID="wdraft">
              <View className="rounded-lg bg-soft p-2.5"><Txt className="whitespace-pre-wrap">{drafts[q.id]}</Txt></View>
            </Details>
          ) : null}
          <Details summary="Model answer" defaultOpen testID="wmodel">
            <Expl top="mt-0"><WMarkdown text={answers[i]} variant="expl" /></Expl>
          </Details>
          <AiEntry q={q} draft={(drafts || {})[q.id]} label="📷 Upload your answer sheet for AI marking" testID={`wai-${i}`}
            fixedMarks={S.marks} minutes={qMinutes} useLabel="Use these marks"
            onResult={(_, summary) => setAi(x => setAt(x, i, summary))}
            onUse={r => type(i, String(r.marks))} />
          <Row className="mt-2.5">
            <Txt>Marks:</Txt>
            {(Object.entries(GRADES) as [Grade, string][]).map(([k, label], j) => (
              <Button key={k} testID={`wg-${i}-${k}`} onPress={() => press(i, k, marks[j])}
                variant={btn[i] === k ? 'primary' : 'default'}>
                {`${label} (${marks[j]})`}
              </Button>
            ))}
            <Input number placeholder="Own" value={typed[i] ?? ''} onChangeText={v => type(i, v)} testID={`wn-${i}`} />
          </Row>
        </QBox>
      )) : <Txt tone="text-mut" className="block p-[60px] text-center">Loading model answers…</Txt>}
      <Card>
        <Row between>
          <Txt b testID="wtot">Total {total} / {n * S.marks} · Marked {done} / {n}</Txt>
          <Row>
            <Button onPress={() => cancelWritten(router, S.id)} disabled={saving} testID="wgcancel">Cancel</Button>
            <Button variant="primary" onPress={finish} disabled={saving} testID="wdone">Finish and see result</Button>
          </Row>
        </Row>
      </Card>
    </Page>
  );
}

/* app.js writtenResult(file) */
export function WrittenResult({ file }: { file: string }) {
  const view = useWResult(file);
  if (!view) return <Page><SkeletonCard options={0} /></Page>;
  const { res, cut, pct, count, topics } = view;
  return (
    <Page>
      <Card>
        <Heading>{res.exam_title}</Heading>
        <Muted>{new Date(res.submitted_at).toLocaleString()}</Muted>
        <StatTiles items={[
          { value: `${res.score}/${res.max_score}`, label: 'Marks' },
          { value: `${pct}%`, label: 'Score' },
          { value: count('ok'), label: 'Good' },
          { value: count('part'), label: 'Partial' },
          { value: count('no'), label: 'Missed' },
          { value: fmtTime(res.time_used_sec), label: 'Time' },
        ]} />
        <Txt><Txt b>{pct >= cut ? '✅ Target reached' : '❌ Below target'}</Txt> — target {cut}%</Txt>
      </Card>
      <WrittenRetryCard res={res} />
      <ResultAnalysis answers={res.answers} testID="wres-analysis" />
      <Card>
        <Heading level={2}>By topic</Heading>
        <Table testID="wres-topics">
          {topics.map(([t, v]) => (
            <Tr key={t}>
              <Td><TextLink href={`/w/${encodeURIComponent(t)}`}>{tn(t)}</TextLink></Td>
              <Td>{`${v.got}/${v.max}`}</Td>
              <Td><ProgressBar value={v.got / v.max} /></Td>
            </Tr>
          ))}
        </Table>
      </Card>
      <Card>
        <Heading level={2}>By question</Heading>
        <Table testID="wres-qs">
          {res.answers.map(a => (
            <Tr key={a.n}>
              <Td>{`${a.n}. ${(a.q || '').split('\n')[0].slice(0, 70)}`}</Td>
              <Td>{a.ai ? <Row gap="gap-1.5"><Txt>{GRADES[a.grade]}</Txt><Pill testID={`wres-aipill-${a.n}`}>AI</Pill></Row> : GRADES[a.grade]}</Td>
              <Td>{`${a.got}/${a.marks}`}</Td>
            </Tr>
          ))}
        </Table>
        {res.answers.map(({ n, ai }) => (ai ? (
          <Details key={n} summary={`${n}. AI feedback (${ai.got}/${ai.of})`} testID={`wres-ai-${n}`}>
            {ai.note ? <Txt className="whitespace-pre-wrap [overflow-wrap:anywhere]">{ai.note}</Txt> : null}
            {ai.miss && ai.miss.length ? (
              <View className="mt-1">
                <Txt semi>What was missing</Txt>
                {ai.miss.map((m, k) => <Txt key={k} className="[overflow-wrap:anywhere]">{`• ${m}`}</Txt>)}
              </View>
            ) : null}
            <Muted className="block">AI marks are an estimate — a real examiner may mark differently.</Muted>
          </Details>
        ) : null))}
      </Card>
      <View className="mb-3"><Button href="/written">Written home</Button></View>
    </Page>
  );
}
