import { lazy, Suspense, useState } from 'react';
import { Platform, View } from 'react-native';
import { Button } from '@/components/Button';
import { Row } from '@/components/Row';
import { SkeletonText } from '@/components/Skeleton';
import { useProgress } from '@/state/store';
import type { AiCheckProps } from './AiCheck';

const AiCheck = lazy(() => import('./AiCheck'));

type EntryProps = Omit<AiCheckProps, 'kind' | 'onClose' | 'testID'> & {
  /** the photo button's label; its testID is testID, the typed-answer button's is `${testID}-typed` */
  label: string;
  testID: string;
};

/* The AI buttons under a written question. Only this small file is in the screens' chunks; the panel itself
   (images, red ink, the Firebase AI client) is a lazy chunk that loads on the first press. Hidden in local mode
   (serve.py) and off the web. */
export function AiEntry({ label, testID, ...rest }: EntryProps) {
  const local = useProgress(s => s.mode) === 'local';
  const [open, setOpen] = useState<'photo' | 'text' | null>(null);
  if (Platform.OS !== 'web' || local) return null;
  if (!open) {
    return (
      <Row className="mt-2.5">
        <Button variant="expl" onPress={() => setOpen('photo')} testID={testID}>{label}</Button>
        {rest.draft?.trim() ? (
          <Button variant="expl" onPress={() => setOpen('text')} testID={`${testID}-typed`}>✍️ Check a typed answer with AI</Button>
        ) : null}
      </Row>
    );
  }
  return (
    <View>
      <Suspense fallback={<SkeletonText lines={3} className="mt-2.5" />}>
        <AiCheck {...rest} kind={open} onClose={() => setOpen(null)} testID={`${testID}-panel`} />
      </Suspense>
    </View>
  );
}
