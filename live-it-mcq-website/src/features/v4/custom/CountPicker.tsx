import { useEffect, useRef, useState } from 'react';
import { Pressable, TextInput, View } from 'react-native';
import { cn } from '@/components/cn';
import { clampCount, CUSTOM_MAX, CUSTOM_PRESETS, type CustomKind, type CustomSplit } from '@/lib/customExam';
import { IconBtn, Segmented, T, useDesktop } from '../kit';
import { CX } from './copy';

/* OWNER: agent "count-picker". Step 2: preset chips (cx-preset-<n>, CUSTOM_PRESETS[kind], a chip above max disabled),
   a stepper - (cx-minus), a number field (cx-count), + (cx-plus) clamped to 1..max with clampCount, a note when capped
   (CX.capped); the spread as a Segmented (cx-split-mixed / cx-split-equal) with its note; MCQ only a switch "prefer"
   (cx-prefer, role="switch"). On desktop the count and the spread sit side by side and the switch row is capped. */

/* max < 1 means nothing is chosen yet: the count is then kept inside the kind's own ceiling (CUSTOM_MAX) */
const upperOf = (kind: CustomKind, max: number) => (max >= 1 ? Math.min(max, CUSTOM_MAX[kind]) : CUSTOM_MAX[kind]);

/* a quick-pick pill like the kit's Chip, but it can be disabled (a preset above what the choice holds) */
function Preset({ n, on, disabled, onPress }: { n: number; on: boolean; disabled: boolean; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} disabled={disabled} role="button" aria-pressed={on} aria-disabled={disabled} testID={`cx-preset-${n}`}
      className={cn('min-h-[44px] min-w-[44px] items-center justify-center', disabled ? 'opacity-40 web:cursor-default' : 'web:cursor-pointer')}>
      <View className={cn('rounded-full border px-3.5 py-1', on ? 'border-blue bg-soft' : 'border-line bg-card')}>
        <T v="label" b={on} tone={on ? 'blue' : 'ink'}>{String(n)}</T>
      </View>
    </Pressable>
  );
}

export function CountPicker({ kind, value, max, onChange, split, onSplit, prefer, onPrefer }: {
  kind: CustomKind; value: number; max: number; onChange: (n: number) => void;
  split: CustomSplit; onSplit: (s: CustomSplit) => void; prefer?: boolean; onPrefer?: (on: boolean) => void;
}) {
  const desk = useDesktop();
  const upper = upperOf(kind, max);
  const n = clampCount(value, upper);
  const [text, setText] = useState(String(n));
  /* while the field has focus its text is the user's: a count typed above the cap stays as typed until blur */
  const editing = useRef(false);

  /* the choice shrank below the count: keep the draft on what can really be drawn */
  useEffect(() => {
    if (max >= 1 && value > max) onChange(clampCount(value, max));
  }, [max, value, onChange]);
  /* the field follows the value whenever it changes from outside (presets, stepper, clamping) */
  useEffect(() => { if (!editing.current) setText(String(n)); }, [n]);

  const set = (m: number) => {
    const c = clampCount(m, upper);
    setText(String(c));
    if (c !== value) onChange(c);
  };
  const commit = () => set(text.trim() === '' ? n : parseInt(text, 10));
  /* the count follows the digits as they are typed, so the summary, the cap note and Start are already right when the
     user presses Start straight from the field (a change made only on blur moved Start under the pointer: lost click) */
  const type = (t: string) => {
    const digits = t.replace(/[^0-9]/g, '').slice(0, 4);
    setText(digits);
    if (digits === '') return;
    const c = clampCount(parseInt(digits, 10), upper);
    if (c !== value) onChange(c);
  };
  /* at the ceiling because the chosen subjects hold no more (not because of the kind's own limit) */
  const capped = max >= 1 && max < CUSTOM_MAX[kind] && n >= max;
  const atMin = n <= 1;
  const atMax = n >= upper;

  return (
    <View className="gap-4" testID="cx-countpicker">
      <View className={desk ? 'flex-row flex-wrap gap-x-8 gap-y-4' : 'gap-4'}>
        <View className={cn('gap-2', desk && 'min-w-[300px] flex-1')}>
          <View className="flex-row flex-wrap gap-x-1.5" role="group" aria-label={CX.count}>
            {CUSTOM_PRESETS[kind].map(p => (
              <Preset key={p} n={p} on={n === p} disabled={max >= 1 && p > upper} onPress={() => set(p)} />
            ))}
          </View>
          <View className="flex-row items-center gap-2">
            <IconBtn icon="minus" label={CX.minus} onPress={() => set(n - 1)} disabled={atMin} testID="cx-minus"
              className={cn('border border-line', atMin && 'opacity-40 web:cursor-default')} />
            <TextInput value={text} onChangeText={type}
              onFocus={() => { editing.current = true; }} onBlur={() => { editing.current = false; commit(); }} onSubmitEditing={commit} keyboardType="number-pad" inputMode="numeric" returnKeyType="done"
              selectTextOnFocus accessibilityLabel={CX.count} aria-label={CX.count} testID="cx-count"
              className="h-11 w-[80px] rounded-lg border border-line bg-card text-center font-bn text-[18px] font-bold text-ink outline-none focus:border-blue" />
            <IconBtn icon="plus" label={CX.plus} onPress={() => set(n + 1)} disabled={atMax} testID="cx-plus"
              className={cn('border border-line', atMax && 'opacity-40 web:cursor-default')} />
          </View>
          {capped ? <T v="caption" tone="warn" testID="cx-capped" aria-live="polite">{CX.capped(max)}</T> : null}
        </View>

        <View className={cn('gap-1.5', desk && 'min-w-[300px] flex-1')}>
          <T v="label" b>{CX.split}</T>
          <Segmented label={CX.split} value={split} onChange={onSplit} testID="cx-split"
            options={[{ value: 'mixed', label: CX.mixed }, { value: 'equal', label: CX.equal }]} />
          <T v="caption" tone="sub" testID="cx-split-note">{split === 'mixed' ? CX.mixedNote : CX.equalNote}</T>
        </View>
      </View>

      {kind === 'mcq' && onPrefer ? (
        <Pressable onPress={() => onPrefer(!prefer)} role="switch" aria-checked={!!prefer} accessibilityLabel={CX.prefer} testID="cx-prefer"
          className={cn('min-h-[44px] flex-row items-center gap-3 rounded-lg border border-line bg-card px-3 py-2 hover:bg-soft web:cursor-pointer',
            desk && 'w-full max-w-[560px]')}>
          <View className="flex-1 gap-0.5">
            <T v="label" b>{CX.prefer}</T>
            <T v="caption" tone="sub">{CX.preferNote}</T>
          </View>
          <View className={cn('h-7 w-12 justify-center rounded-full border px-0.5 transition-colors duration-100',
            prefer ? 'border-blue bg-blue' : 'border-line bg-soft')}>
            <View className={cn('h-5 w-5 rounded-full bg-card shadow-[0_1px_2px_rgba(20,30,60,0.2)]', prefer ? 'self-end' : 'self-start')} />
          </View>
        </Pressable>
      ) : null}
    </View>
  );
}
