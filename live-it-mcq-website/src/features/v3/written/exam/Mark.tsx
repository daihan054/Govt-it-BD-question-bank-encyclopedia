import { useRouter, type Href } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import { View } from 'react-native';
import { BottomBar } from '@/components/BottomBar';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { Details } from '@/components/Details';
import { ExamHeader } from '@/components/ExamHeader';
import { Input } from '@/components/Input';
import { Page } from '@/components/Page';
import { Pill } from '@/components/Pill';
import { ProgressBar } from '@/components/ProgressBar';
import { Row } from '@/components/Row';
import { SkeletonText } from '@/components/Skeleton';
import { Heading, Muted, Txt } from '@/components/Txt';
import type { WrittenQuestion } from '@/data/types';
import { tn } from '@/lib/bn';
import { fmtTime, r2 } from '@/lib/dates';
import type { AiConfig, AiReview } from '@/lib/aiTypes';
import { V3_HOME } from '@/lib/v3paths';
import type { PaperRow } from '@/lib/wanalysis';
import { answered, backToAi, itemOf, markedCount, withSelf, type WItem, type WRun } from '@/lib/wqueue';
import { gradeFromInput, gradeMarks } from '@/lib/written';
import type { Grade } from '@/state/types';
import { modelAnswer } from '@/features/written/data';
import { Expl, QBox, QHead } from '@/features/written/ui';
import { WMarkdown } from '@/features/written/WMarkdown';
import type { AiMod } from './aiModule';
import { Consent, GateNote, type Gate } from './Notes';
import { PaperAnalysis } from './PaperAnalysis';
import { SlotFor, type PhaseProps } from './Paper';
import type { Queue } from './useQueue';

const SELF: [Grade, string, number][] = [['ok', 'Good', 2], ['part', 'Partial', 1], ['no', 'Missed', 0]];

const STATUS_TEXT: Record<WItem['status'], string> = {
  none: 'Not sent', queued: 'Waiting for AI', done: 'Marked by AI', flagged: 'Check this one', failed: 'Not marked', self: 'Your marks',
};

function useNow(on: boolean): number {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (!on) return;
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [on]);
  return now;
}

/* phase 3: AI marks the photographed answers one by one; every answer can also be marked by the student */
export function Mark({ S, qs, run, ai, slot, memOnly, used, gate, config, queue, setRun, saving, onCancel, onSave }: PhaseProps & {
  used: number; gate: Gate; config: AiConfig | null; queue: Queue; setRun: (f: (r: WRun) => WRun) => void; saving: boolean; onSave: () => void;
}) {
  const router = useRouter();
  const order = useMemo(() => qs.map(q => q.id), [qs]);
  const [answers, setAnswers] = useState<string[] | null>(null);
  useEffect(() => {
    let live = true;
    Promise.all(qs.map(modelAnswer)).then(a => live && setAnswers(a));
    return () => { live = false; };
  }, [qs]);

  const { halt, retry, sending } = queue;
  const cooling = halt?.kind === 'cool' && (halt.until || 0) > Date.now();
  const now = useNow(!!retry || cooling);
  const secsTo = (t: number) => Math.max(0, Math.ceil((t - now) / 1000));
  const { marked, total } = markedCount(order, run.items);
  const score = r2(order.reduce((a, id) => { const it = run.items[id]; return a + (it && answered(it) ? it.got || 0 : 0); }, 0));
  const aiUsable = gate === 'ready' && !!ai && halt?.kind !== 'self' && halt?.kind !== 'later';
  const queued = order.some(id => run.items[id]?.status === 'queued');

  const rows: PaperRow[] = useMemo(() => qs.map(q => {
    const it = run.items[q.id];
    return {
      topic: q.topic, marks: S.marks, got: it && answered(it) ? it.got || 0 : 0, answered: answered(it),
      flagged: it?.status === 'flagged', miss: it?.summary?.miss,
    };
  }), [qs, run.items, S.marks]);

  return (
    <>
      <ExamHeader title={S.title}><Muted>{`Time used ${fmtTime(used)}`}</Muted></ExamHeader>
      <Page>
        <Card testID="v3x-mark">
          <Heading>Marking</Heading>
          <Muted>{`${S.title} · time used ${fmtTime(used)}`}</Muted>
          {total > 0 && (
            <View className="mt-2 gap-1">
              <Txt b testID="v3x-progress">{`${marked}/${total} marked`}</Txt>
              <ProgressBar value={total ? marked / total : 0} />
            </View>
          )}
          {sending && (
            <Txt className="mt-2 block" testID="v3x-sending">
              {`AI is marking answer ${order.indexOf(sending) + 1}… usually 20–40 seconds`}
            </Txt>
          )}
          {retry && ai && <Txt tone="text-warn" className="block" testID="v3x-retry">{ai.retryText(retry, secsTo(retry.until))}</Txt>}
          {gate === 'ready' && <Consent ai={ai} />}
          <GateNote gate={gate} msg={config?.msg} />
          {halt && halt.kind === 'later' && (
            <View className="mt-2 gap-2 rounded-lg border border-warn bg-card p-2.5" testID="v3x-later">
              <Txt>{halt.msg}</Txt>
              <Txt>Everything is kept on this device. Open this exam again later to let AI mark the rest, or mark it yourself now.</Txt>
              <Row>
                <Button variant="primary" onPress={() => router.replace(V3_HOME as Href)} testID="v3x-later-btn">Mark later with AI (after ~2 PM)</Button>
                <Button onPress={queue.markMyself} testID="v3x-self-btn">Mark it myself</Button>
              </Row>
            </View>
          )}
          {halt && halt.kind === 'cool' && (
            <View className="mt-2 gap-2 rounded-lg border border-warn bg-card p-2.5" testID="v3x-cool">
              <Txt>{halt.msg}</Txt>
              <Row>
                <Button variant="primary" onPress={queue.resume} disabled={cooling} testID="v3x-continue">Continue</Button>
                {cooling && <Muted testID="v3x-cool-secs">{`You can continue in ${secsTo(halt.until || 0)} s`}</Muted>}
                <Button onPress={queue.markMyself} testID="v3x-self-btn">Mark it myself</Button>
              </Row>
            </View>
          )}
          {halt && halt.kind === 'retry' && (
            <View className="mt-2 gap-2 rounded-lg border border-no bg-card p-2.5" testID="v3x-error">
              <Txt>{halt.msg}</Txt>
              <Row>
                <Button variant="primary" onPress={queue.resume} testID="v3x-tryagain">Try again</Button>
                <Button onPress={queue.markMyself} testID="v3x-self-btn">Mark it myself</Button>
              </Row>
            </View>
          )}
          {halt && halt.kind === 'self' && <Txt tone="text-warn" className="mt-2 block" testID="v3x-selfonly">{`${halt.msg} Mark your answers yourself.`}</Txt>}
          {aiUsable && (queued || sending) && !halt && (
            <Row className="mt-2">
              <Button size="sm" onPress={queue.markMyself} testID="v3x-selfall">Stop AI and mark the whole paper myself</Button>
            </Row>
          )}
          {memOnly && <Muted className="mt-2 block">Photos are kept only until this page is closed.</Muted>}
        </Card>

        {qs.map((q, i) => (
          <MarkCard key={q.id} i={i} q={q} it={itemOf(run, q.id)} marks={S.marks} ai={ai} slot={slot} answer={answers ? answers[i] : null}
            review={queue.reviews[q.id]} err={queue.lastErr[q.id]} sending={sending === q.id} anySending={!!sending}
            aiUsable={aiUsable} cooling={cooling}
            onSelf={(got, grade) => setRun(r => withSelf(r, q.id, got, grade))} onUseAi={() => setRun(r => backToAi(r, q.id))}
            onSend={() => queue.send(q.id)} onRegrade={t => queue.regrade(q.id, t)} />
        ))}

        <PaperAnalysis rows={rows} />
      </Page>
      <BottomBar>
        <Txt b testID="v3x-total">{`Total ${score} / ${qs.length * S.marks}`}</Txt>
        <Button variant="primary" onPress={onSave} disabled={saving} testID="v3x-save">Save result</Button>
        <Button onPress={onCancel} disabled={saving} testID="v3x-cancel">Cancel</Button>
      </BottomBar>
    </>
  );
}

function MarkCard({ i, q, it, marks, ai, slot, answer, review, err, sending, anySending, aiUsable, cooling, onSelf, onUseAi, onSend, onRegrade }: {
  i: number; q: WrittenQuestion; it: WItem; marks: number; ai: AiMod | null; slot: PhaseProps['slot']; answer: string | null;
  review: AiReview | undefined; err: string | undefined; sending: boolean; anySending: boolean; aiUsable: boolean; cooling: boolean;
  onSelf: (got: number, grade: Grade) => void; onUseAi: () => void; onSend: () => void; onRegrade: (t: string) => void;
}) {
  const [typed, setTyped] = useState('');
  const [retake, setRetake] = useState(false);
  const shots = slot.shots[q.id] || [];
  const s = it.summary;
  const values = gradeMarks(marks);
  const status = sending ? 'Marking…' : STATUS_TEXT[it.status];
  const canSend = aiUsable && shots.length > 0 && !sending && it.status !== 'queued' && !cooling;
  const showSlot = retake || it.status === 'flagged' || it.status === 'failed' || (it.status === 'none' && !s);
  const self = it.status === 'self';
  return (
    <QBox testID={`v3x-q-${i}`}>
      <QHead>
        <Row className="shrink content-center">
          <Txt b>{`${i + 1}.`}</Txt><Pill>{tn(q.topic)}</Pill><Pill>{`${marks} marks`}</Pill>
        </Row>
        <Pill tone={it.status === 'flagged' || it.status === 'failed' ? 'warn' : it.status === 'done' || self ? 'ok' : 'default'} testID={`v3x-status-${i}`}>
          {status}
        </Pill>
      </QHead>
      <WMarkdown text={q.q} />

      {!shots.length && !self && <Muted className="mt-2 block" testID={`v3x-nophoto-${i}`}>No photo — mark it yourself, or add a photo below.</Muted>}
      {sending && <SkeletonText lines={2} className="mt-2" />}
      {it.status === 'flagged' && (
        <Txt tone="text-warn" className="mt-2 block" testID={`v3x-flag-${i}`}>
          {err || 'AI could not really mark this answer — take a clearer photo and send it again, or mark it yourself.'}
        </Txt>
      )}
      {it.status === 'failed' && err && <Txt tone="text-no" className="mt-2 block" testID={`v3x-fail-${i}`}>{err}</Txt>}

      {s && (
        <View className="mt-2 gap-1 rounded-lg border border-line bg-card p-2.5" testID={`v3x-ai-${i}`}>
          <Row className="items-baseline">
            <Txt b size="text-[1.6rem]" testID={`v3x-marks-${i}`}>{`${s.got} / ${s.of}`}</Txt>
            <Pill>AI</Pill>
            {self && <Muted testID={`v3x-overridden-${i}`}>{`You gave ${it.got ?? 0} instead`}</Muted>}
          </Row>
          {s.flags && s.flags.length > 0 && ai && (
            <Row gap="gap-1.5">{s.flags.map(f => <Pill key={f} tone="warn">{(ai.FLAG_TEXT as Record<string, string>)[f] || f}</Pill>)}</Row>
          )}
          {s.miss && s.miss.length > 0 && (
            <View testID={`v3x-miss-${i}`}>
              <Txt semi>What was missing</Txt>
              {s.miss.map((m, k) => <Txt key={k} className="[overflow-wrap:anywhere]">{`• ${m}`}</Txt>)}
            </View>
          )}
        </View>
      )}

      {showSlot && <SlotFor slot={slot} q={q.id} i={i} hint={false} />}
      {canSend && (showSlot || it.status === 'none') && (
        <Row className="mt-2">
          <Button variant="expl" size="sm" onPress={() => { setRetake(false); onSend(); }} disabled={anySending && !sending} testID={`v3x-send-${i}`}>
            {s || it.status === 'flagged' || it.status === 'failed' ? '📷 Send again to AI' : '📷 Send to AI'}
          </Button>
        </Row>
      )}

      <Details summary="Model answer" testID={`v3x-model-${i}`}>
        {answer === null ? <SkeletonText lines={3} /> : <Expl top="mt-0"><WMarkdown text={answer} variant="expl" /></Expl>}
      </Details>
      {s && (
        <Details summary="Full AI feedback" testID={`v3x-feedback-${i}`}>
          {review && ai ? (
            <ai.ResultCard review={review} photo={review.pages > 0} shots={review.pages > 0 ? shots : []} useLabel="Use AI marks"
              used={!self} busy={anySending} onUse={onUseAi} onRegrade={onRegrade} onReset={() => setRetake(true)} />
          ) : s.note ? (
            <Txt className="whitespace-pre-wrap [overflow-wrap:anywhere]">{s.note}</Txt>
          ) : <Muted>—</Muted>}
          <Muted className="mt-1 block">AI marks are an estimate — a real examiner may mark differently.</Muted>
        </Details>
      )}

      <Row className="mt-2.5">
        <Txt>{s ? 'Your own marks:' : 'Mark it yourself:'}</Txt>
        {SELF.map(([g, label, j]) => (
          <Button key={g} size="sm" testID={`v3x-g-${i}-${g}`} variant={self && it.grade === g && !typed ? 'primary' : 'default'}
            onPress={() => { setTyped(''); onSelf(values[j], g); }}>
            {`${label} (${values[j]})`}
          </Button>
        ))}
        <Input number placeholder="Own" value={typed} testID={`v3x-own-${i}`}
          onChangeText={v => { setTyped(v); if (v.trim() === '') return; const { got, grade } = gradeFromInput(v, marks); onSelf(got, grade); }} />
        {self && s && <Button size="sm" onPress={() => { setTyped(''); onUseAi(); }} testID={`v3x-useai-${i}`}>Use AI marks</Button>}
      </Row>
    </QBox>
  );
}
