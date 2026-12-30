import { useState } from 'react';
import { View } from 'react-native';
import type { WrittenQuestion as WQ } from '@/data/types';
import { tn } from '@/lib/bn';
import { backToAi, itemOf, withSelf, type WRun } from '@/lib/wqueue';
import { gradeMarks } from '@/lib/written';
import type { Grade, RunningWritten } from '@/state/types';
import { Markdown } from '@/components/Markdown';
import { markCardView, SELF, STATUS_TEXT } from '@/features/v3/written/exam/useMarkCards';
import type { WExamRun } from '@/features/v3/written/exam/useWExamRun';
import { Btn, Card, Disclosure, Segmented, SkeletonText, T, Tag, WrittenQuestion } from '../kit';
import { WX } from './copy';
import { ownMarks, selfShown } from './marks';
import { NumField, Photos } from './Parts';

/* one answer in the marking step: its status, the AI result (plain text), photos to send again, the model answer, the
   full AI feedback, and the self-grade */
export function MarkCard4({ i, q, S, w, answer, aiUsable, cooling, setRun }: {
  i: number; q: WQ; S: RunningWritten; w: WExamRun; answer: string | null; aiUsable: boolean; cooling: boolean;
  setRun: (f: (r: WRun) => WRun) => void;
}) {
  const { run, ai, slot, queue } = w;
  const it = itemOf(run, q.id);
  const marks = S.marks;
  /* the Own field while the student edits it; null = it shows the marks kept in the run */
  const [typed, setTyped] = useState<string | null>(null);
  const [retake, setRetake] = useState(false);
  const shots = slot.shots[q.id] || [];
  const sending = queue.sending === q.id;
  const anySending = !!queue.sending;
  const review = queue.reviews[q.id];
  const err = queue.lastErr[q.id];
  const s = it.summary;
  const values = gradeMarks(marks);
  const v = markCardView({ it, shots: shots.length, sending, aiUsable, cooling, retake });
  const onSelf = (got: number, grade: Grade) => setRun(r => withSelf(r, q.id, got, grade));
  const onUseAi = () => { setTyped(null); setRun(r => backToAi(r, q.id)); };
  const warn = it.status === 'flagged' || it.status === 'failed';
  const shown = selfShown(v.self, it.got, it.grade, marks);
  const picked: Grade | '' = typed ? '' : shown.picked;
  /* queued but the AI cannot mark now (signed out, turned off, today's quota): not "Waiting for AI" */
  const status = it.status === 'queued' && !sending && !aiUsable && w.gate !== 'loading' ? STATUS_TEXT.none : v.status;
  return (
    <WrittenQuestion n={i + 1} question={q.q} testID={`v3x-q-${i}`} tags={(
      <>
        <Tag label={tn(q.topic)} />
        <Tag label={WX.marks(marks)} />
        <Tag label={status} tone={warn ? 'warn' : it.status === 'done' || v.self ? 'ok' : 'neutral'} testID={`v3x-status-${i}`} />
      </>
    )}>
      {!shots.length && !v.self ? <T tone="sub" className="mt-3" testID={`v3x-nophoto-${i}`}>{WX.mark.noPhoto}</T> : null}
      {sending ? <View className="mt-3"><SkeletonText lines={2} /></View> : null}
      {it.status === 'flagged' ? <T tone="warn" className="mt-3" testID={`v3x-flag-${i}`}>{err || WX.mark.flagged}</T> : null}
      {it.status === 'failed' && err ? <T tone="no" className="mt-3" testID={`v3x-fail-${i}`}>{err}</T> : null}

      {s ? (
        <Card tone="soft" className="mt-3 gap-1" testID={`v3x-ai-${i}`}>
          <View className="flex-row flex-wrap items-baseline gap-2">
            <T v="title" b testID={`v3x-marks-${i}`}>{`${s.got} / ${s.of}`}</T>
            <Tag label="AI" tone="blue" />
            {v.self ? <T tone="sub" testID={`v3x-overridden-${i}`}>{WX.mark.overridden(it.got ?? 0)}</T> : null}
          </View>
          {s.flags && s.flags.length > 0 && ai ? (
            <View className="flex-row flex-wrap gap-1.5">
              {s.flags.map(f => <Tag key={f} tone="warn" label={(ai.FLAG_TEXT as Record<string, string>)[f] || f} />)}
            </View>
          ) : null}
          {s.miss && s.miss.length > 0 ? (
            <View testID={`v3x-miss-${i}`}>
              <T b>{WX.mark.missing}</T>
              {s.miss.map((m, k) => <T key={k} className="max-w-[860px] [overflow-wrap:anywhere]">{`• ${m}`}</T>)}
            </View>
          ) : null}
        </Card>
      ) : null}

      {v.showSlot ? <Photos slot={slot} q={q.id} i={i} hint={false} /> : null}
      {v.canSend && (v.showSlot || it.status === 'none') ? (
        <View className="mt-3">
          <Btn variant="primary" onPress={() => { setRetake(false); queue.send(q.id); }} disabled={anySending && !sending} testID={`v3x-send-${i}`}>
            {v.sendLabel}
          </Btn>
        </View>
      ) : null}

      <Disclosure title={WX.mark.model} className="mt-3" testID={`v3x-model-${i}`}>
        {answer === null ? <SkeletonText lines={3} /> : <View className="v4-read"><Markdown text={answer} /></View>}
      </Disclosure>
      {s ? (
        <Disclosure title={WX.mark.feedback} className="mt-3" testID={`v3x-feedback-${i}`}>
          {review && ai ? (
            <ai.ResultCard key={review.at} review={review} photo={review.pages > 0} shots={review.pages > 0 ? shots : []} useLabel={WX.mark.useAi}
              used={!v.self} busy={anySending} onUse={onUseAi} onRegrade={t => queue.regrade(q.id, t)} onReset={() => setRetake(true)} />
          ) : s.note ? (
            <T className="max-w-[860px] whitespace-pre-wrap [overflow-wrap:anywhere]">{s.note}</T>
          ) : <T tone="sub">—</T>}
          <T v="label" tone="sub" className="mt-1">{WX.mark.estimate}</T>
        </Disclosure>
      ) : null}

      <View className="mt-3 gap-2">
        <T b>{WX.mark.ownLabel(!!s)}</T>
        <View className="flex-row flex-wrap items-center gap-2">
          <Segmented<Grade | ''> label={WX.mark.grade} value={picked} testID={`v4x-g-${i}`}
            options={SELF.map(([g, label, j]) => ({ value: g, label: `${label} (${values[j]})`, testID: `v3x-g-${i}-${g}` }))}
            onChange={g => { if (!g) return; const j = SELF.find(x => x[0] === g)![2]; setTyped(null); onSelf(values[j], g); }} />
          <NumField label={WX.mark.own} value={typed ?? shown.own} testID={`v3x-own-${i}`} onBlur={() => { if (!typed?.trim()) setTyped(null); }}
            onChangeText={t => { setTyped(t); if (t.trim() === '') return; const r = ownMarks(t, marks); onSelf(r.got, r.grade); }} />
          {v.self && s ? <Btn onPress={onUseAi} testID={`v3x-useai-${i}`}>{WX.mark.useAi}</Btn> : null}
        </View>
      </View>
    </WrittenQuestion>
  );
}
