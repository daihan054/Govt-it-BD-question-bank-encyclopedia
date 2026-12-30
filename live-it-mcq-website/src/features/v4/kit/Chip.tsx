import { Link, type Href } from 'expo-router';
import { Pressable, View } from 'react-native';
import { cn } from '@/components/cn';
import { useSettingsDrawer } from '@/components/SettingsDrawer';
import { wSource } from '@/lib/settings';
import { useSettings } from '@/state/store';
import { COPY } from './copy';
import { T } from './T';

export type ChipTone = 'neutral' | 'blue' | 'ok' | 'no' | 'warn';
const BOX: Record<ChipTone, string> = {
  neutral: 'border-line bg-card', blue: 'border-blue bg-soft', ok: 'border-ok bg-okbg', no: 'border-no bg-nobg', warn: 'border-warn bg-warnbg',
};
const TXT: Record<ChipTone, 'ink' | 'blue' | 'ok' | 'no' | 'warn'> = { neutral: 'ink', blue: 'blue', ok: 'ok', no: 'no', warn: 'warn' };

/* a small label that is not pressable (exam tags, meta) */
export function Tag({ label, tone = 'neutral', testID }: { label: string; tone?: ChipTone; testID?: string }) {
  return (
    <View testID={testID} className={cn('max-w-full self-start rounded-full border px-2.5 py-0.5', BOX[tone])}>
      <T v="caption" tone={TXT[tone]}>{label}</T>
    </View>
  );
}

/* a pressable pill (filters, quick picks): the pill is small, its tap area is 44 px high */
export function Chip({ label, tone = 'neutral', selected, onPress, href, testID = 'v4-chip' }: {
  label: string; tone?: ChipTone; selected?: boolean; onPress?: () => void; href?: string; testID?: string;
}) {
  const t = selected ? 'blue' : tone;
  const body = (
    <Pressable onPress={onPress} role={href ? 'link' : 'button'} testID={testID}
      {...(selected !== undefined ? { 'aria-pressed': selected } as object : {})}
      className="min-h-[44px] min-w-[44px] items-center justify-center web:cursor-pointer">
      <View className={cn('rounded-full border px-3 py-1', BOX[t])}><T v="label" b={selected} tone={TXT[t]}>{label}</T></View>
    </Pressable>
  );
  return href ? <Link href={href as Href} asChild>{body}</Link> : body;
}

/* the active question source of MCQ or written pages ("MCQ source: Previous-year"); pressing it opens the settings */
export function SourceChip({ kind }: { kind: 'mcq' | 'written' }) {
  const s = useSettings();
  const drawer = useSettingsDrawer();
  const src = kind === 'mcq' ? s.questionSource : wSource(s);
  const label = `${kind === 'mcq' ? COPY.source.mcq : COPY.source.written}: ${COPY.source.names[src] ?? src}`;
  return <Chip label={label} onPress={drawer.open} testID={`v4-src-${kind}`} />;
}
