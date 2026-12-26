import { useState } from 'react';
import { View } from 'react-native';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { Check, Input } from '@/components/Input';
import { Row } from '@/components/Row';
import { useSettingsDrawer } from '@/components/SettingsDrawer';
import { B, Muted, Txt } from '@/components/Txt';
import { getSettings, progressStore } from '@/state/store';
import type { QuestionSource, Settings } from '@/state/types';
import { ProgressBackup } from './ProgressBackup';

const SOURCES: [QuestionSource, string][] = [
  ['previous', 'শুধু বিগত বছরের প্রশ্ন'],
  ['practice', 'শুধু practice প্রশ্ন'],
  ['both', 'বিগত বছর + practice উভয়ই'],
];

export interface SettingsFields {
  correct: string;
  wrong: string;
  cut: string;
  pqs: string;
  source: QuestionSource | '';
}

/* the change app.js's #save button wrote */
export const settingsChange = (f: SettingsFields): Settings => ({
  correct: +f.correct || 1,
  wrong: Math.abs(+f.wrong || 0),
  cut: +f.cut || 0,
  perQSec: Math.max(1, +f.pqs || 36),
  questionSource: f.source || 'both',
});

function NumberField({ label, value, onChange, testID }: { label: string; value: string; onChange: (v: string) => void; testID: string }) {
  return (
    <Row gap="gap-1.5">
      <Txt>{label}</Txt>
      <Input number value={value} onChangeText={onChange} testID={testID} />
    </Row>
  );
}

export function SettingsForm() {
  const drawer = useSettingsDrawer();
  const [f, setF] = useState<SettingsFields>(() => {
    const s = getSettings();
    const src = SOURCES.some(([k]) => k === s.questionSource) ? s.questionSource : '';
    return { correct: String(s.correct), wrong: String(s.wrong), cut: String(s.cut), pqs: String(s.perQSec), source: src };
  });
  const set = (k: keyof SettingsFields) => (v: string) => setF(o => ({ ...o, [k]: v }));
  const save = async () => {
    await progressStore.getState().saveSettings(settingsChange(f));
    drawer.close();
  };

  return (
    <View testID="settings-form">
      <Card>
        <NumberField label="সঠিক উত্তরে" value={f.correct} onChange={set('correct')} testID="set-correct" />
        <NumberField label="ভুল উত্তরে কাটা" value={f.wrong} onChange={set('wrong')} testID="set-wrong" />
        <NumberField label="Target (%)" value={f.cut} onChange={set('cut')} testID="set-cut" />
        <NumberField label="প্রতি প্রশ্নে সময় (সেকেন্ড)" value={f.pqs} onChange={set('pqs')} testID="set-pqs" />
        <Muted className="leading-[1.55rem]">পুরো সাইটে সময় = প্রশ্ন সংখ্যা × এই সেকেন্ড। যেমন ১০০ প্রশ্ন × ৩৬s = ৬০ মিনিট। সেভ করলে পেজ রিফ্রেশ হয়ে সব জায়গায় লাগবে।</Muted>
        <Txt><B>প্রশ্নের উৎস</B> <Txt size="text-[0.9rem]" tone="text-mut">(পুরো ওয়েবসাইটে যা দেখাবে ও যা দিয়ে পরীক্ষা হবে)</Txt></Txt>
        <View>
          {SOURCES.map(([k, label]) => (
            <View key={k} className="h-[27.5px] justify-center">
              <Check type="radio" checked={f.source === k} onChange={() => set('source')(k)} label={label} testID={`set-src-${k}`} />
            </View>
          ))}
        </View>
        <View className="mt-2.5">
          <Button variant="primary" onPress={save} testID="set-save">সেভ</Button>
        </View>
      </Card>
      <ProgressBackup />
    </View>
  );
}
