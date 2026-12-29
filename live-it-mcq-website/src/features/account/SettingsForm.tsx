import { useState } from 'react';
import { View } from 'react-native';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { Check, Input } from '@/components/Input';
import { Row } from '@/components/Row';
import { useSettingsDrawer } from '@/components/SettingsDrawer';
import { B, Muted, Txt } from '@/components/Txt';
import { W_MARK_LIMITS, W_MIN_LIMITS, wMarksPerQ, wMinPerQ } from '@/lib/settings';
import { getSettings, progressStore } from '@/state/store';
import type { QuestionSource, Settings } from '@/state/types';
import { ProgressBackup } from './ProgressBackup';

const SOURCES: [QuestionSource, string][] = [
  ['previous', 'Previous-year questions only'],
  ['practice', 'Practice questions only'],
  ['both', 'Both previous-year and practice'],
];

export interface SettingsFields {
  correct: string;
  wrong: string;
  cut: string;
  pqs: string;
  source: QuestionSource | '';
  wmin?: string;
  wmarks?: string;
}

const inRange = (v: string | undefined, [lo, hi]: readonly [number, number], d: number) => {
  const x = +(v ?? '');
  return Number.isFinite(x) && x > 0 ? Math.min(hi, Math.max(lo, x)) : d;
};

/* the change app.js's #save button wrote */
export const settingsChange = (f: SettingsFields): Settings => ({
  correct: +f.correct || 1,
  wrong: Math.abs(+f.wrong || 0),
  cut: +f.cut || 0,
  perQSec: Math.max(1, +f.pqs || 36),
  questionSource: f.source || 'both',
  ...(f.wmin === undefined ? {} : { wMinPerQ: inRange(f.wmin, W_MIN_LIMITS, 9) }),
  ...(f.wmarks === undefined ? {} : { wMarksPerQ: inRange(f.wmarks, W_MARK_LIMITS, 10) }),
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
    return {
      correct: String(s.correct), wrong: String(s.wrong), cut: String(s.cut), pqs: String(s.perQSec), source: src,
      wmin: String(wMinPerQ(s)), wmarks: String(wMarksPerQ(s)),
    };
  });
  const set = (k: keyof SettingsFields) => (v: string) => setF(o => ({ ...o, [k]: v }));
  const save = async () => {
    await progressStore.getState().saveSettings(settingsChange(f));
    drawer.close();
  };

  return (
    <View testID="settings-form">
      <Card testID="set-mcq">
        <Txt b size="text-[1.05rem]">MCQ settings</Txt>
        <NumberField label="Marks per correct answer" value={f.correct} onChange={set('correct')} testID="set-correct" />
        <NumberField label="Marks cut per wrong answer" value={f.wrong} onChange={set('wrong')} testID="set-wrong" />
        <NumberField label="Target (%)" value={f.cut} onChange={set('cut')} testID="set-cut" />
        <NumberField label="Time per question (seconds)" value={f.pqs} onChange={set('pqs')} testID="set-pqs" />
        <Muted className="leading-[1.55rem]">Across the site, time = number of questions × these seconds. For example 100 questions × 36s = 60 minutes. Saving reloads the page and applies it everywhere.</Muted>
        <Txt><B>Question source</B> <Txt size="text-[0.9rem]" tone="text-mut">(what the whole site shows and builds exams from)</Txt></Txt>
        <View>
          {SOURCES.map(([k, label]) => (
            <View key={k} className="h-[27.5px] justify-center">
              <Check type="radio" checked={f.source === k} onChange={() => set('source')(k)} label={label} testID={`set-src-${k}`} />
            </View>
          ))}
        </View>
      </Card>
      <Card testID="set-written">
        <Txt b size="text-[1.05rem]">Written settings</Txt>
        <NumberField label="Time per written question (minutes)" value={f.wmin ?? ''} onChange={set('wmin')} testID="set-wmin" />
        <NumberField label="Marks per written question" value={f.wmarks ?? ''} onChange={set('wmarks')} testID="set-wmarks" />
        <Muted className="leading-[1.55rem]">A written exam's time = number of questions × these minutes. For example 5 questions × 9 min = 45 minutes. The target (%) above is used for written results too.</Muted>
      </Card>
      <View className="mb-3">
        <Button variant="primary" onPress={save} testID="set-save">Save</Button>
      </View>
      <ProgressBackup />
    </View>
  );
}
