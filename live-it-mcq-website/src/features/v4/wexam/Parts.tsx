import { useRef, useState } from 'react';
import { TextInput, View } from 'react-native';
import { cn } from '@/components/cn';
import { progressStore, useProgress } from '@/state/store';
import { signIn } from '@/state/useSync';
import type { AiMod } from '@/features/v3/written/exam/aiModule';
import type { Gate } from '@/features/v3/written/exam/Notes';
import type { PageShot } from '@/features/v3/written/exam/photoStore';
import type { Slot } from '@/features/v3/written/exam/useWExamRun';
import { Btn, Card, IconBtn, T, Tag, useDesktop } from '../kit';
import { WX } from './copy';

/* "1 Paper · 2 Photos · 3 Marking" */
export function Steps({ at }: { at: 0 | 1 | 2 }) {
  return (
    <View className="mb-4 flex-row flex-wrap items-center gap-2" testID="v4x-steps" role="list" aria-label={WX.stepsLabel}>
      {WX.steps.map((s, i) => (
        <View key={s} role="listitem" className="flex-row items-center gap-1.5" {...(i === at ? { 'aria-current': 'step' } as object : {})}>
          <View className={cn('h-6 w-6 items-center justify-center rounded-full border',
            i < at ? 'border-ok bg-okbg' : i === at ? 'border-blue bg-blue' : 'border-line bg-card')}>
            <T v="caption" b tone={i < at ? 'ok' : i === at ? 'onfill' : 'sub'}>{i < at ? '✓' : String(i + 1)}</T>
          </View>
          <T v="label" b={i === at} tone={i === at ? 'ink' : 'sub'}>{s}</T>
          {i < WX.steps.length - 1 ? <T v="label" tone="sub">·</T> : null}
        </View>
      ))}
    </View>
  );
}

/* the privacy note (dismissible once read); the memory-only warning stays */
export function Privacy4({ memOnly }: { memOnly: boolean }) {
  const [hidden, setHidden] = useState(false);
  if (hidden && !memOnly) return null;
  return (
    <Card tone="soft" className="mb-3 gap-2" testID="v3x-privacy">
      {!hidden ? (
        <View className="flex-row items-start gap-2">
          <T tone="sub" className="flex-1">{`🔒 ${WX.privacy}`}</T>
          <IconBtn icon="close" label={WX.dismiss} onPress={() => setHidden(true)} testID="v4x-privacy-close" />
        </View>
      ) : null}
      {memOnly ? <T tone="warn" testID="v3x-memonly">{WX.memOnly}</T> : null}
    </Card>
  );
}

/* the AI notice (the AI panel's text and the same aiConsent setting) */
export function Consent4({ ai }: { ai: AiMod | null }) {
  const consent = useProgress(s => !!s.settings.aiConsent);
  if (consent || !ai) return null;
  return (
    <Card tone="warn" className="mt-3 gap-2" testID="v3x-consent-box">
      <T>{ai.CONSENT}</T>
      <Btn variant="primary" onPress={() => progressStore.getState().saveSettings({ aiConsent: true })} testID="v3x-consent">{WX.consentOk}</Btn>
    </Card>
  );
}

/* why AI cannot mark right now; nothing when it can */
export function GateNote4({ gate, msg }: { gate: Gate; msg?: string }) {
  if (gate === 'ready' || gate === 'loading') return null;
  if (gate === 'signedout') {
    return (
      <Card className="mt-3 gap-2" testID="v3x-gate">
        <T>{WX.signedOut}</T>
        <Btn variant="primary" onPress={() => signIn()} testID="v3x-signin">{WX.signIn}</Btn>
      </Card>
    );
  }
  return <T tone="warn" className="mt-3" testID="v3x-gate">{(gate === 'off' && msg) || WX.gate[gate] || ''}</T>;
}

const pickFiles = (list: FileList | null): File[] =>
  Array.from(list || []).filter(f => !f.type || f.type.startsWith('image/') || /\.(heic|heif)$/i.test(f.name));

/* one answer's photos through the runner's slot (camera, gallery, rotate, remove); the same ids as the v3 PhotoSlot */
export function Photos({ slot, q, i, hint }: { slot: Slot; q: string; i: number; hint?: boolean }) {
  const cam = useRef<HTMLInputElement>(null);
  const gallery = useRef<HTMLInputElement>(null);
  /* larger previews on desktop, so a blurred or cut page shows before it is sent */
  const desk = useDesktop();
  const shots: PageShot[] = slot.shots[q] || [];
  const busy = slot.busy === q;
  const off = busy || !(slot.ready && !slot.busy);
  const full = shots.length >= slot.maxPages;
  const err = slot.errs[q] || null;
  const onFiles = (e: { target: HTMLInputElement }) => {
    const f = pickFiles(e.target.files);
    e.target.value = '';
    if (f.length) slot.add(q, f);
  };
  return (
    <View className="mt-3 gap-2 rounded-lg border border-line bg-soft p-3" testID={`v3x-slot-${i}`}>
      {hint ? <T v="label" tone="sub">{WX.shot.hint}</T> : null}
      <View className="flex-row flex-wrap items-center gap-2">
        {!full ? (
          <>
            <Btn onPress={() => cam.current?.click()} disabled={off} testID={`v3x-cambtn-${i}`}>{WX.shot.take}</Btn>
            <Btn onPress={() => gallery.current?.click()} disabled={off} testID={`v3x-filebtn-${i}`}>
              {shots.length ? WX.shot.more : WX.shot.gallery}
            </Btn>
          </>
        ) : null}
        <T v="label" tone="sub" testID={`v3x-count-${i}`}>{WX.shot.pages(shots.length, slot.maxPages)}</T>
        {busy ? <T v="label" tone="sub" testID={`v3x-busy-${i}`}>{WX.shot.busy}</T> : null}
      </View>
      <input ref={cam} type="file" accept="image/*" capture="environment" hidden data-testid={`v3x-cam-${i}`} onChange={onFiles} />
      <input ref={gallery} type="file" accept="image/jpeg,image/png,image/webp,image/heic,image/heif" multiple hidden data-testid={`v3x-file-${i}`}
        onChange={onFiles} />
      {shots.length > 0 ? (
        <View className="flex-row flex-wrap items-start gap-2">
          {shots.map((s, k) => (
            <View key={s.key} className={cn('gap-1 rounded-lg border border-line bg-card p-1.5', desk ? 'w-[200px]' : 'w-[140px]')}
              testID={`v3x-thumb-${i}-${k}`}>
              <img src={s.url} alt={WX.shot.page(k + 1)} style={{ width: '100%', height: desk ? 220 : 120, objectFit: 'contain', display: 'block' }} />
              <T v="caption" className="text-center">{WX.shot.page(k + 1)}</T>
              {s.warn.map(w => <Tag key={w} tone="warn" label={WX.shot[w]} />)}
              <View className="flex-row justify-center gap-1">
                <IconBtn icon="history" label={WX.shot.rotate} onPress={() => slot.rotate(q, k)} disabled={busy} testID={`v3x-rot-${i}-${k}`} />
                <IconBtn icon="trash" label={WX.shot.remove} tone="no" onPress={() => slot.remove(q, k)} disabled={busy} testID={`v3x-del-${i}-${k}`} />
              </View>
            </View>
          ))}
        </View>
      ) : null}
      {err ? <T tone="no" testID={`v3x-slot-err-${i}`}>{err}</T> : null}
    </View>
  );
}

/* a 44 px number field ("Own" marks) */
export function NumField({ value, onChangeText, onBlur, label, testID }: {
  value: string; onChangeText: (v: string) => void; onBlur?: () => void; label: string; testID: string;
}) {
  return (
    <TextInput value={value} onChangeText={onChangeText} onBlur={onBlur} placeholder={label} aria-label={label} inputMode="decimal" testID={testID}
      placeholderTextColor="rgb(90,98,118)"
      className="min-h-[44px] w-[96px] rounded-lg border border-line bg-card px-3 font-bn text-[1rem] text-ink outline-none focus:border-blue" />
  );
}
