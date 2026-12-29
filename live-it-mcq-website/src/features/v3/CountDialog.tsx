import { useEffect, useState } from 'react';
import { View } from 'react-native';
import { Button } from '@/components/Button';
import { Check, Input } from '@/components/Input';
import { Modal } from '@/components/Modal';
import { Row } from '@/components/Row';
import { Muted, Txt } from '@/components/Txt';

const QUICK = [5, 10, 20, 30, 50];

/* "Take an exam with these": how many questions (all, or a number), with the time it will give, then Start */
export function CountDialog({ visible, title = 'Take an exam', total, initial, timeLabel, note, onConfirm, onClose }: {
  visible: boolean; title?: string; total: number; initial?: number; timeLabel: (n: number) => string; note?: string;
  onConfirm: (n: number) => void; onClose: () => void;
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
  return (
    <Modal visible={visible} onClose={onClose} title={title} testID="v3-count">
      <View className="gap-3">
        <Muted>{`${total} question${total === 1 ? '' : 's'} here.`}{note ? ' ' + note : ''}</Muted>
        <Check type="radio" checked={all} onChange={() => setAll(true)} label={<Txt>{`All ${total}`}</Txt>} testID="v3-count-all" />
        <Check type="radio" checked={!all} onChange={() => setAll(false)} label={<Txt>Some of them</Txt>} testID="v3-count-some" />
        {!all && (
          <View className="gap-2 pl-6">
            <Row gap="gap-1.5">
              <Txt>How many?</Txt>
              <Input number value={text} onChangeText={setText} testID="v3-count-n" accessibilityLabel="Number of questions" />
            </Row>
            <Row gap="gap-1.5" className="flex-wrap">
              {QUICK.filter(q => q < total).map(q => (
                <Button key={q} size="xs" variant={typed === q ? 'primary' : 'default'} onPress={() => setText(String(q))} testID={`v3-count-q${q}`}>{String(q)}</Button>
              ))}
            </Row>
          </View>
        )}
        <Txt b testID="v3-count-time">{ok ? timeLabel(n) : 'Type a number from 1 to ' + total}</Txt>
        <Row className="justify-end">
          <Button onPress={onClose} testID="v3-count-cancel">Cancel</Button>
          <Button variant="primary" disabled={!ok} onPress={() => ok && onConfirm(n)} testID="v3-count-ok">{`Start (${n})`}</Button>
        </Row>
      </View>
    </Modal>
  );
}

/* "20 questions × 36 s = 12 min" */
export const timeText = (n: number, per: number, unit: 's' | 'min'): string => {
  const minutes = unit === 's' ? (n * per) / 60 : n * per;
  const m = Math.round(minutes * 10) / 10;
  return `Time: ${n} question${n === 1 ? '' : 's'} × ${per} ${unit} = ${m} min`;
};
