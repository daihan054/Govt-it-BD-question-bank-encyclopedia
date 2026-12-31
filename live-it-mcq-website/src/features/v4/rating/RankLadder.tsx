import { View } from 'react-native';
import { cn } from '@/components/cn';
import { expectedScore, examRating, MEMO_BETWEEN, MEMO_DAY, MEMO_POINT, pointsFor, rankIndex, RANKS, type ExamShape, type Rating } from '@/lib/rating';
import { useSettings } from '@/state/store';
import { Card, Disclosure, Icon, T, Title, useDesktop } from '../kit';
import { rankColor, signed } from './colors';
import { RankIcon } from './RankIcon';
import { RankText } from './RankText';
import { useRating } from './useRating';

const rangeOf = (i: number): string => (i + 1 < RANKS.length ? `${RANKS[i].from} to ${RANKS[i + 1].from - 1}` : `${RANKS[i].from} and up`);
const points = (n: number): string => `${n} ${n === 1 ? 'point' : 'points'}`;

function Row({ i, rating }: { i: number; rating: Rating }) {
  const desk = useDesktop();
  const rank = RANKS[i];
  const here = rank.key === rating.rank.key;
  /* by the peak: a rank once reached stays reached when the rating drops */
  const reached = rating.started && i <= rankIndex(rating.maxRank.key);
  const state = here ? 'here' : reached ? 'reached' : 'ahead';
  return (
    <View role="listitem" testID={`rank-row-${rank.key}`} {...{ dataSet: { state }, ...(here ? { 'aria-current': 'true' } : {}) } as object}
      className={cn('min-h-[44px] flex-row items-center gap-3 rounded-lg border px-3 py-1.5', here ? 'bg-soft' : 'border-transparent')}
      style={here ? { borderColor: rankColor(rank.key) } : undefined}>
      {/* only the crest is faded: the words keep their full contrast */}
      <View style={here || reached ? undefined : { opacity: 0.5 }}><RankIcon rank={rank.key} size={here ? 36 : 28} /></View>
      <View className="min-w-0 flex-1">
        <View className={cn(desk && 'flex-row items-baseline justify-between gap-3')}>
          <RankText rank={rank.key} b={here || reached}>{rank.name}</RankText>
          <T v="caption" tone="sub">{rangeOf(i)}</T>
        </View>
        {here ? (
          <T v="label" testID="ladder-here">
            <T v="label" b>{rating.started ? 'You are here' : 'You start here'}</T>
            {rating.next ? ` · ${points(rating.next.from - rating.rating)} to ${rating.next.name}` : ' · the highest rank'}
          </T>
        ) : null}
      </View>
      <View className="w-5 flex-none items-center">
        {reached && !here ? <View role="img" aria-label="Reached"><Icon name="check" size={18} tone="ok" /></View> : null}
      </View>
    </View>
  );
}

/* the worked example: its numbers come from the engine, so they stay true when the rules are tuned */
const ME_AT = 1200;
const EXAM: ExamShape = { questions: 20, topics: 1 };
const example = (score: number): string => signed(pointsFor(ME_AT, EXAM, score, { before: 5, streak: 1, cut: 100 }));

function HowItWorks() {
  const { cut } = useSettings();
  const parts: [string, string][] = [
    ['Every exam has a rating', 'It says how hard the exam is. More questions and more subjects mixed together make it higher, and so does a written exam. Questions you already answered correctly in an earlier exam make it lower.'],
    ['We expect a score from you', 'Your rating is compared with the exam rating. If the exam is rated far above you, only a small score is expected. If it is rated below you, a good score is expected.'],
    ['Beat the expected score to gain points', `Score more than expected and your rating goes up; score less and it goes down. For example, with a rating of ${ME_AT} in a new ${EXAM.questions} question exam rated ${examRating(EXAM)}, about ${Math.round(expectedScore(ME_AT, examRating(EXAM)) * 100)}% is expected. A score of 80% gives ${example(0.8)} and a score of 30% gives ${example(0.3)}.`],
    ['Bigger exams count more', 'A long exam moves your rating more than a short one. Your first five exams count extra (double at first, then less each time), so you find your level quickly. Only questions you have not yet answered correctly in an exam count, so retaking a solved exam moves no points.'],
    ['Losing is gentle', `A loss is cut in half, and your rating never goes below 0. Reaching ${Math.max(cut, 50)}% in an exam with something new in it always gives at least 1 point.`],
    ['Come back every day', 'From the second day in a row with an exam, your exam gains grow by 5% a day, up to 30%. A missed day starts the streak again, but takes no points away.'],
    ['Memorizing pays too', `Marking a question as memorized gives ${points(MEMO_POINT)}, up to ${points(MEMO_DAY)} a day. Between two exams, marks can give up to ${points(MEMO_BETWEEN)} in total: an exam shows that you really remember, so take one with new questions to earn more this way. A question you already answered correctly in an exam gives nothing, and removing a mark takes its point back. Marks do not count for the daily streak.`],
    ['It always matches your exams and marks', 'Your rating is worked out from your Exam History and your memorized marks, oldest first. If you delete a result or remove a mark, its points go too, and changing your target score can change a few points. An exam with nothing answered, or a written exam that scored 0, does not count.'],
  ];
  return (
    <View className="gap-3 pt-1">
      {parts.map(([title, text]) => (
        <View key={title}>
          <T b>{title}</T>
          <T tone="sub">{text}</T>
        </View>
      ))}
    </View>
  );
}

/* all ranks, the highest at the top, with the user's place among them; under it the rules in plain words */
export function RankLadder() {
  const rating = useRating();
  if (!rating) return null;
  return (
    <View className="gap-3" testID="rank-ladder">
      <Card className="gap-2">
        <Title level={3}>Ranks</Title>
        <View role="list" aria-label="Ranks, highest first" className="gap-0.5">
          {RANKS.map((r, i) => <Row key={r.key} i={i} rating={rating} />).reverse()}
        </View>
      </Card>
      <Disclosure title="How the rating works" testID="rating-how" className="bg-card"><HowItWorks /></Disclosure>
    </View>
  );
}
