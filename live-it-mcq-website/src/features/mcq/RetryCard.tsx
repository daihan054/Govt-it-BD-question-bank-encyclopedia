import { Button } from '@/components/Button';
import { CoverBox, CoverMeter } from '@/components/Card';
import { Row } from '@/components/Row';
import { Txt } from '@/components/Txt';
import type { Question } from '@/data/types';
import { ALL_QUESTIONS, leftButton, leftNote } from '@/lib/exam';
import type { Result } from '@/state/types';
import { useRetry } from './useRetry';

/* app.js retryCard(res): after a subject exam, the questions of its scope last answered wrong or never answered in that
   subject's exams; after any other exam, the questions this exam left unanswered */
export function RetryCard({ res, byId }: { res: Result; byId: Map<string, Question> }) {
  const { scope, cover, leftQs, skipped, go } = useRetry(res, byId);

  if (scope) {
    if (!cover || !cover.total) return null;
    const name = scope.sub || ALL_QUESTIONS, left = cover.left.length;
    if (!left) {
      return (
        <CoverBox full testID="retrycard">
          <Txt b tone="text-ok">✓ You answered all {cover.total} questions of {name} correctly — the subtopic now has a green ✓</Txt>
        </CoverBox>
      );
    }
    return (
      <CoverBox full={false} testID="retrycard">
        <CoverMeter label={`${name}: answered ${cover.done}/${cover.total} questions correctly in exams`} cover={{ total: cover.total, done: cover.done, left }} />
        <Row between>
          <Txt testID="leftNote">{leftNote(cover)}</Txt>
          <Button variant="primary" testID="retry" disabled={!leftQs} onPress={() => leftQs && go(leftQs)}>{leftButton(cover)}</Button>
        </Row>
      </CoverBox>
    );
  }
  if (!skipped.length) return null;
  return (
    <CoverBox full={false} testID="retrycard">
      <Row between>
        <Txt b>{skipped.length} question{skipped.length === 1 ? '' : 's'} not answered</Txt>
        <Button variant="primary" testID="retry" onPress={() => go(skipped)}>{`Retake the ${skipped.length} unanswered`}</Button>
      </Row>
    </CoverBox>
  );
}
