import { useEffect, useState } from 'react';
import { View } from 'react-native';
import { BottomBar, Timer } from '@/components/BottomBar';
import { Button } from '@/components/Button';
import { ExamHeader } from '@/components/ExamHeader';
import { Page } from '@/components/Page';
import { Pill } from '@/components/Pill';
import { Heading, Muted, Txt } from '@/components/Txt';
import type { WrittenQuestion } from '@/data/types';
import { fmtTime } from '@/lib/dates';
import type { WRun } from '@/lib/wqueue';
import type { RunningWritten } from '@/state/types';
import { qCount, QBox, QHead } from '@/features/written/ui';
import { WMarkdown } from '@/features/written/WMarkdown';
import type { AiMod } from './aiModule';
import { Privacy } from './Notes';
import { PhotoSlot } from './PhotoSlot';
import type { Slot } from './Runner';

export interface PhaseProps {
  S: RunningWritten;
  qs: WrittenQuestion[];
  run: WRun;
  ai: AiMod | null;
  slot: Slot;
  memOnly: boolean;
  onCancel: () => void;
}

export function SlotFor({ slot, q, i, hint }: { slot: Slot; q: string; i: number; hint?: boolean }) {
  return (
    <PhotoSlot i={i} shots={slot.shots[q] || []} max={slot.maxPages} busy={slot.busy === q} ready={slot.ready && !slot.busy}
      err={slot.errs[q] || null} hint={hint} onAdd={f => slot.add(q, f)} onRotate={k => slot.rotate(q, k)} onRemove={k => slot.remove(q, k)} />
  );
}

/* phase 1: the question paper and the timer; each answer may be photographed now or after submitting */
export function Paper({ S, qs, slot, memOnly, onCancel, onSubmit }: PhaseProps & { onSubmit: (auto: boolean) => void }) {
  const left = () => S.minutes * 60 - (Date.now() - S.startedAt) / 1000;
  const [secs, setSecs] = useState(left);
  const [open, setOpen] = useState<Record<string, boolean>>({});
  useEffect(() => {
    const tick = () => {
      const l = left();
      setSecs(l);
      if (l <= 0) {
        clearInterval(id);
        onSubmit(true);
      }
    };
    const id = setInterval(tick, 500);
    tick();
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [S]);
  return (
    <>
      <ExamHeader title={S.title}>
        <Timer low={secs < 300}>{fmtTime(Math.max(0, secs))}</Timer>
      </ExamHeader>
      <Page>
        <View className="items-center" testID="v3x-paper">
          <Heading className="text-center">{S.title}</Heading>
          <Muted className="text-center">{`Full marks ${qs.length * S.marks} · Time ${S.minutes} min · ${S.marks} marks each`}</Muted>
          <Muted className="text-center">
            Write your answers on paper. Photograph each answer now or after you submit; when you finish, AI marks them one by one.
          </Muted>
        </View>
        <View className="my-2"><Privacy memOnly={memOnly} /></View>
        {qs.map((q, i) => {
          const n = (slot.shots[q.id] || []).length;
          const shown = open[q.id] ?? n > 0;
          return (
            <QBox key={q.id} testID={`v3x-q-${i}`}>
              <QHead><Txt b>{`${i + 1}.`}</Txt><Pill>{`${S.marks} marks`}</Pill></QHead>
              <WMarkdown text={q.q} />
              <View className="mt-2 flex-row">
                <Button size="sm" variant={n ? 'ok' : 'expl'} onPress={() => setOpen(o => ({ ...o, [q.id]: !shown }))} testID={`v3x-photo-${i}`}
                  aria-expanded={shown}>
                  {n ? `📷 Answer sheet (${n} page${n === 1 ? '' : 's'})` : '📷 Answer sheet'}
                </Button>
              </View>
              {shown && <SlotFor slot={slot} q={q.id} i={i} hint={i === 0 || !n} />}
            </QBox>
          );
        })}
      </Page>
      <BottomBar>
        <Muted>{qCount(qs.length)}</Muted>
        <Button variant="primary" onPress={() => onSubmit(false)} testID="v3x-submit">Submit</Button>
        <Button onPress={onCancel} testID="v3x-cancel">Cancel</Button>
      </BottomBar>
    </>
  );
}
