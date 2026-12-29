import { useRef } from 'react';
import { View } from 'react-native';
import { Button } from '@/components/Button';
import { Pill } from '@/components/Pill';
import { Row } from '@/components/Row';
import { Muted, Txt } from '@/components/Txt';
import type { PageShot } from './photoStore';

const WARN = { small: 'Photo is small — text may be hard to read', dark: 'Photo is dark — retake it in better light' };
export const SHOT_HINT = 'Fit the whole page in the frame, shoot straight from above in good light, one page per photo. Keep your name, roll or phone number out of the photo.';

const pickFiles = (list: FileList | null): File[] =>
  Array.from(list || []).filter(f => !f.type || f.type.startsWith('image/') || /\.(heic|heif)$/i.test(f.name));

/* the photos of one answer: camera and gallery buttons, thumbnails (data: URLs) with rotate and remove */
export function PhotoSlot({ i, shots, max, busy, err, ready, onAdd, onRotate, onRemove, hint = true }: {
  i: number; shots: PageShot[]; max: number; busy: boolean; err: string | null; ready: boolean;
  onAdd: (files: File[]) => void; onRotate: (k: number) => void; onRemove: (k: number) => void; hint?: boolean;
}) {
  const cam = useRef<HTMLInputElement>(null);
  const gallery = useRef<HTMLInputElement>(null);
  const full = shots.length >= max;
  const off = busy || !ready;
  return (
    <View className="mt-2 gap-2 rounded-lg border border-line bg-soft p-2.5" testID={`v3x-slot-${i}`}>
      {hint && <Muted className="block">{SHOT_HINT}</Muted>}
      <Row>
        {!full && (
          <>
            <Button size="sm" onPress={() => cam.current?.click()} disabled={off} testID={`v3x-cambtn-${i}`}>📷 Take photo</Button>
            <Button size="sm" onPress={() => gallery.current?.click()} disabled={off} testID={`v3x-filebtn-${i}`}>
              {shots.length ? '+ More pages' : '🖼️ From gallery'}
            </Button>
          </>
        )}
        <Muted testID={`v3x-count-${i}`}>{`${shots.length}/${max} pages`}</Muted>
        {busy && <Muted testID={`v3x-busy-${i}`}>Preparing photo…</Muted>}
      </Row>
      <input ref={cam} type="file" accept="image/*" capture="environment" hidden data-testid={`v3x-cam-${i}`}
        onChange={e => { const f = pickFiles(e.target.files); e.target.value = ''; if (f.length) onAdd(f); }} />
      <input ref={gallery} type="file" accept="image/jpeg,image/png,image/webp,image/heic,image/heif" multiple hidden data-testid={`v3x-file-${i}`}
        onChange={e => { const f = pickFiles(e.target.files); e.target.value = ''; if (f.length) onAdd(f); }} />
      {shots.length > 0 && (
        <Row className="items-start">
          {shots.map((s, k) => (
            <View key={s.key} className="w-[132px] gap-1 rounded-lg border border-line bg-card p-1.5" testID={`v3x-thumb-${i}-${k}`}>
              <img src={s.url} alt={`Page ${k + 1}`} style={{ width: '100%', height: 120, objectFit: 'contain', display: 'block' }} />
              <Txt size="text-[0.8rem]" className="text-center">{`Page ${k + 1}`}</Txt>
              {s.warn.map(w => <Pill key={w} tone="warn">{WARN[w]}</Pill>)}
              <Row gap="gap-1" className="justify-center">
                <Button size="xs" onPress={() => onRotate(k)} disabled={busy} testID={`v3x-rot-${i}-${k}`} aria-label="Rotate">↺</Button>
                <Button size="xs" variant="danger" onPress={() => onRemove(k)} disabled={busy} testID={`v3x-del-${i}-${k}`} aria-label="Remove">✕</Button>
              </Row>
            </View>
          ))}
        </Row>
      )}
      {err && <Txt tone="text-no" testID={`v3x-slot-err-${i}`}>{err}</Txt>}
    </View>
  );
}
