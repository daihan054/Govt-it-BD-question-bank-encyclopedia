import { View } from 'react-native';
import { BottomBar } from '@/components/BottomBar';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { ExamHeader } from '@/components/ExamHeader';
import { Page } from '@/components/Page';
import { Pill } from '@/components/Pill';
import { Heading, Muted, Txt } from '@/components/Txt';
import { fmtTime } from '@/lib/dates';
import { QBox, QHead } from '@/features/written/ui';
import { WMarkdown } from '@/features/written/WMarkdown';
import { Consent, GateNote, Privacy, type Gate } from './Notes';
import { SlotFor, type PhaseProps } from './Paper';

/* phase 2: time has stopped; photograph every answer (camera or gallery), then let AI mark them */
export function Upload({ S, qs, ai, slot, memOnly, used, gate, onCancel, onFinish }: PhaseProps & {
  used: number; gate: Gate; onFinish: () => void;
}) {
  const withPhotos = qs.filter(q => (slot.shots[q.id] || []).length > 0).length;
  return (
    <>
      <ExamHeader title={S.title}><Muted testID="v3x-head-used">{`Time used ${fmtTime(used)}`}</Muted></ExamHeader>
      <Page>
        <Card testID="v3x-upload">
          <Heading>Upload your answer sheets</Heading>
          <Muted testID="v3x-used">{`${S.title} · time used ${fmtTime(used)} (the clock has stopped)`}</Muted>
          <Txt className="mt-1">
            Take a photo of each answer (one page per photo, up to {slot.maxPages} pages per question). A question without a photo is left
            unmarked; you can still mark it yourself later.
          </Txt>
          <View className="mt-2"><Privacy memOnly={memOnly} /></View>
          {gate === 'ready' && <Consent ai={ai} />}
          <GateNote gate={gate} />
        </Card>
        {qs.map((q, i) => (
          <QBox key={q.id} testID={`v3x-q-${i}`}>
            <QHead><Txt b>{`${i + 1}.`}</Txt><Pill>{`${S.marks} marks`}</Pill></QHead>
            <WMarkdown text={q.q} />
            <SlotFor slot={slot} q={q.id} i={i} hint={i === 0} />
          </QBox>
        ))}
      </Page>
      <BottomBar>
        <Muted testID="v3x-withphotos">{`${withPhotos}/${qs.length} answers have photos`}</Muted>
        <Button variant="primary" onPress={onFinish} disabled={!!slot.busy} testID="v3x-finish">
          {withPhotos ? 'Finish & let AI mark' : 'Finish & mark myself'}
        </Button>
        <Button onPress={onCancel} testID="v3x-cancel">Cancel</Button>
      </BottomBar>
    </>
  );
}
