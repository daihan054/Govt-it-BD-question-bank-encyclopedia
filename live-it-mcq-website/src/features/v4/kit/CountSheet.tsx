import { useEffect, useState } from 'react';
import { TextInput, View } from 'react-native';
import { Btn, IconBtn } from './Btn';
import { Chip } from './Chip';
import { COPY } from './copy';
import { Segmented } from './Segmented';
import { Sheet } from './Sheet';
import { T } from './T';

const QUICK = [5, 10, 20, 30, 50];

/* the count dialog's UI (v3 CountDialog): All / Some, a stepper with the number, quick picks, the time label, Cancel /
   Start. The caller gives the time text (features/v3/CountDialog timeText) and starts the exam in onConfirm. */
export function CountSheet({ visible, title = COPY.count.title, total, initial, timeLabel, note, onConfirm, onClose, testID = 'v4-count' }: {
  visible: boolean; title?: string; total: number; initial?: number; timeLabel: (n: number) => string; note?: string;
  onConfirm: (n: number) => void; onClose: () => void; testID?: string;
}) {
  const [all, setAll] = useState(true);
  const [text, setText] = useState('');
  useEffect(() => {
    if (!visible) return;
    const start = initial && initial < total ? initial : total;
    setAll(start >= total);
    setText(String(Math.min(total, start || total)));
  }, [visible, initial, total]);
  const typed = Math.round(+text);
  const n = all ? total : Number.isFinite(typed) ? Math.max(1, Math.min(total, typed)) : 0;
  const ok = total > 0 && n > 0;
  const step = (d: number) => setText(String(Math.max(1, Math.min(total, (Number.isFinite(typed) ? typed : 0) + d))));
  return (
    <Sheet visible={visible} onClose={onClose} title={title} testID={testID}>
      <T tone="sub">{COPY.count.here(total)}{note ? ' ' + note : ''}</T>
      <Segmented label={title} value={all ? 'all' : 'some'} onChange={v => setAll(v === 'all')} testID={`${testID}-mode`} full
        options={[{ value: 'all', label: COPY.count.all(total), testID: `${testID}-all` }, { value: 'some', label: COPY.count.some, testID: `${testID}-some` }]} />
      {!all && (
        <View className="gap-2">
          <View className="flex-row items-center gap-2">
            <T className="mr-1">{COPY.count.how}</T>
            <IconBtn icon="minus" label={COPY.count.fewer} onPress={() => step(-1)} testID={`${testID}-minus`} className="border border-line" />
            <TextInput value={text} onChangeText={setText} inputMode="numeric" accessibilityLabel={COPY.count.how} testID={`${testID}-n`}
              className="h-11 w-[72px] rounded-lg border border-line bg-card text-center font-bn text-[16px] text-ink outline-none" />
            <IconBtn icon="plus" label={COPY.count.more} onPress={() => step(1)} testID={`${testID}-plus`} className="border border-line" />
          </View>
          <View className="flex-row flex-wrap gap-x-1.5">
            {QUICK.filter(q => q < total).map(q => (
              <Chip key={q} label={String(q)} selected={typed === q} onPress={() => setText(String(q))} testID={`${testID}-q${q}`} />
            ))}
          </View>
        </View>
      )}
      <T b testID={`${testID}-time`}>{ok ? timeLabel(n) : COPY.count.bad(total)}</T>
      <View className="flex-row justify-end gap-2.5">
        <Btn onPress={onClose} testID={`${testID}-cancel`}>{COPY.count.cancel}</Btn>
        <Btn variant="primary" disabled={!ok} onPress={() => ok && onConfirm(n)} testID={`${testID}-ok`}>{COPY.count.start(n)}</Btn>
      </View>
    </Sheet>
  );
}
