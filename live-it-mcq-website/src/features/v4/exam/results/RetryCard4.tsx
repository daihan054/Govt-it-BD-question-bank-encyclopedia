import { View } from 'react-native';
import type { Question } from '@/data/types';
import { ALL_QUESTIONS, leftButton, leftNote } from '@/lib/exam';
import type { Result } from '@/state/types';
import { useRetry } from '@/features/mcq/useRetry';
import { Btn, Card, Meter, T } from '../../kit';
import { C } from './copy';

/* the v3 RetryCard on the v4 kit (same hook, same words): after a subject exam the wrong and never-answered questions of
   its scope, after any other exam the ones this exam left unanswered */
export function RetryCard4({ res, byId }: { res: Result; byId: Map<string, Question> }) {
  const { scope, cover, leftQs, skipped, go } = useRetry(res, byId);

  if (scope) {
    if (!cover || !cover.total) return null;
    const name = scope.sub || ALL_QUESTIONS, left = cover.left.length;
    if (!left) {
      return (
        <Card tone="ok" className="mb-6" testID="retrycard">
          <T b tone="ok">{C.retry.full(cover.total, name)}</T>
        </Card>
      );
    }
    return (
      <Card className="mb-6 gap-3" testID="retrycard">
        <Meter label={C.retry.meter(name, cover.done, cover.total)} value={cover.done / cover.total} testID="retry-meter" />
        <T testID="leftNote">{leftNote(cover)}</T>
        <Btn variant="primary" testID="retry" disabled={!leftQs} onPress={() => leftQs && go(leftQs)}>{leftButton(cover)}</Btn>
      </Card>
    );
  }
  if (!skipped.length) return null;
  return (
    <Card className="mb-6 gap-3" testID="retrycard">
      <T b>{C.retry.unanswered(skipped.length)}</T>
      <View><Btn variant="primary" testID="retry" onPress={() => go(skipped)}>{C.retry.retake(skipped.length)}</Btn></View>
    </Card>
  );
}
