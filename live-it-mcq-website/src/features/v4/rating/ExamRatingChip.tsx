import { memo } from 'react';
import { View } from 'react-native';
import { examRating, maxPoints, rankOf, type ExamShape } from '@/lib/rating';
import { T } from '../kit/T';
import { signed } from './colors';
import { RankText } from './RankText';
import { useRating } from './useRating';

/* the running exam's own rating and what a full score would pay. ids: the exam's question ids (to work out the fresh share);
   keep the array stable, the memo is what keeps the timer ticks out of here */
export const ExamRatingChip = memo(function ExamRatingChip({ questions, topics, written, ids }: Omit<ExamShape, 'fresh'> & { ids: string[] }) {
  const me = useRating();
  if (!me || !questions) return null;
  const fresh = ids.length ? ids.filter(id => !me.known.has(id)).length / ids.length : 1;
  const shape: ExamShape = { questions, topics, written, fresh };
  const exam = examRating(shape);
  /* the streak with this exam in it: today already counted keeps it, a live one from yesterday grows, else it is day 1 */
  const top = maxPoints(me.rating, shape, me.exams, me.today ? me.streak : me.streak + 1);
  return (
    <View testID="exam-rating" className="mb-2 flex-row flex-wrap items-center gap-x-2 self-start rounded-2xl border border-line bg-card px-3 py-1">
      <RankText rank={rankOf(exam).key} v="label" b>{`Exam rating ${exam}`}</RankText>
      <T v="label" tone="sub">{`up to ${signed(top)} point${top === 1 ? '' : 's'}`}</T>
    </View>
  );
});
