import { useEffect, useState } from 'react';
import { Platform, View } from 'react-native';
import { MEMO_DAY, RANKS, streakBonus, type Rating } from '@/lib/rating';
import { V4_MCQ_CUSTOM } from '@/lib/v4paths';
import { Btn, Card, Skeleton, T, useDesktop } from '../kit';
import { rankColor, signed } from './colors';
import { RankIcon } from './RankIcon';
import { RankText } from './RankText';
import { useRating } from './useRating';

/* The rating card of Home: the number and rank, the way to the next rank, peak / last change / exams, the points
   of memorizing, and the day streak. Three states of about one height, so the page does not jump: loading, nothing has
   paid points yet (an invitation), the rating. */

const HERO = {
  label: 'Your rating',
  rating: 'Rating',
  loading: 'Loading',
  peak: 'Peak',
  last: 'Last change',
  exams: 'Rated',
  toNext: (n: number) => `${n} point${n === 1 ? '' : 's'} to `,
  top: 'You hold the top rank',
  first: 'Take your first exam to start your rating',
  firstNote: `Every exam pays points into your rating, and harder ones pay more. Memorizing questions pays points too. Climb from ${RANKS[0].name} to ${RANKS[RANKS.length - 1].name}.`,
  firstBtn: 'Take an exam',
  memo: (n: number) => `Memorizing: ${n} of ${MEMO_DAY} points today`,
  memoExam: 'Take an exam to earn more points by memorizing',
  start: 'Take an exam today to start a streak',
  keep: (n: number) => `Take an exam today to keep your ${n}-day streak`,
  done: (n: number) => `${n}-day streak`,
  tomorrow: (pct: number) => `An exam tomorrow earns ${pct}% more points`,
};

function Flame({ lit }: { lit: boolean }) {
  if (Platform.OS !== 'web') return null;
  const color = `rgb(var(--${lit ? 'warn' : 'sub'}))`;
  return (
    <svg width={24} height={24} viewBox="0 0 24 24" fill={lit ? color : 'none'} fillOpacity={0.2} stroke={color} strokeWidth={2}
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" style={{ flex: 'none', display: 'block' }}>
      <path d="M12 3c1 3.5 6 5.5 6 11a6 6 0 01-12 0c0-2.2 1-3.8 2.3-5 .3 1.6 1 2.4 1.9 2.8C10 8.5 10.5 5.5 12 3z" />
    </svg>
  );
}

/* the way to the next rank; the bar grows from empty once (v4.css turns the transition off under reduced motion) */
function NextRank({ r }: { r: Rating }) {
  const [drawn, setDrawn] = useState(false);
  useEffect(() => { setDrawn(true); }, []);
  const pct = Math.floor(r.progress * 100);
  const text = r.next ? HERO.toNext(r.next.from - r.rating) : HERO.top;
  return (
    <View className="gap-1.5" testID="rating-next">
      <View className="flex-row items-baseline justify-between gap-3">
        <T v="label" className="min-w-0 flex-1">
          {text}
          {r.next ? <RankText v="label" b rank={r.next.key}>{r.next.name}</RankText> : null}
        </T>
        {r.next ? <T v="label" tone="sub" className="tabular-nums">{`${r.rating} / ${r.next.from}`}</T> : null}
      </View>
      <View role="progressbar" aria-label={r.next ? text + r.next.name : text} aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct}
        className="h-2.5 overflow-hidden rounded-full bg-line">
        <View className="h-full rounded-full transition-[width] duration-700 ease-out"
          style={{ width: `${drawn ? pct : 0}%`, backgroundColor: rankColor(r.rank.key) }} />
      </View>
    </View>
  );
}

function Streak({ r }: { r: Rating }) {
  const n = r.streak;
  const more = Math.round((streakBonus(n + 1) - 1) * 100);
  return (
    <View className="mt-auto min-h-[44px] flex-row flex-wrap items-center justify-between gap-x-3 gap-y-2">
      <View className="min-w-[150px] flex-1 flex-row items-center gap-2" testID="rating-streak">
        <Flame lit={n > 0} />
        <View className="min-w-0 flex-1">
          <T v="label" b>{r.today ? HERO.done(n) : n ? HERO.keep(n) : HERO.start}</T>
          {r.today ? <T v="caption" tone="sub">{HERO.tomorrow(more)}</T> : null}
        </View>
      </View>
      {r.today ? null : <Btn variant="primary" href={V4_MCQ_CUSTOM} testID="rating-cta">{HERO.firstBtn}</Btn>}
    </View>
  );
}

export function RatingHero() {
  const r = useRating();
  const desk = useDesktop();
  const box = 'grow gap-4';
  if (!r) {
    return (
      <Card className={box} testID="rating-hero" aria-busy accessibilityLabel={HERO.loading}>
        <Skeleton width="55%" height={62} />
        <Skeleton height={38} />
        <Skeleton height={86} />
        <Skeleton height={44} />
      </Card>
    );
  }
  if (!r.started) {
    return (
      <Card className={`${box} justify-center`} testID="rating-hero" role="region" aria-label={HERO.label}>
        {/* the ranks ahead, as a picture: the note names them */}
        <View className="flex-row flex-wrap items-center gap-2" aria-hidden>
          {RANKS.map(k => <RankIcon key={k.key} rank={k.key} size={desk ? 26 : 20} />)}
        </View>
        <View className="gap-1">
          <T v="titleS" b>{HERO.first}</T>
          <T v="label" tone="sub">{HERO.firstNote}</T>
        </View>
        <Btn variant="primary" href={V4_MCQ_CUSTOM} testID="rating-cta">{HERO.firstBtn}</Btn>
      </Card>
    );
  }
  const d = r.steps[r.steps.length - 1]?.delta ?? 0;
  return (
    <Card className={box} testID="rating-hero" role="region" aria-label={HERO.label}>
      <View className="flex-row items-center gap-3">
        <RankIcon rank={r.rank.key} size={desk ? 56 : 48} />
        <View className="min-w-0 flex-1">
          <T v="caption" tone="sub">{HERO.rating}</T>
          <View className="flex-row flex-wrap items-baseline gap-x-3">
            <RankText v="display" b rank={r.rank.key} testID="rating-value" className="tabular-nums">{String(r.rating)}</RankText>
            <RankText v="body" b rank={r.rank.key}>{r.rank.name}</RankText>
          </View>
        </View>
      </View>
      <NextRank r={r} />
      <View className="gap-2">
        <View className="flex-row gap-2">
          <View className="min-w-0 flex-1 rounded-lg bg-soft px-3 py-2" testID="rating-peak">
            <T v="caption" tone="sub">{HERO.peak}</T>
            <RankText b rank={r.maxRank.key} className="tabular-nums">{String(r.max)}</RankText>
          </View>
          <View className="min-w-0 flex-1 rounded-lg bg-soft px-3 py-2" testID="rating-last">
            <T v="caption" tone="sub">{HERO.last}</T>
            <T b tone={d > 0 ? 'ok' : d < 0 ? 'no' : 'sub'} className="tabular-nums">{signed(d)}</T>
          </View>
          <View className="min-w-0 flex-1 rounded-lg bg-soft px-3 py-2" testID="rating-exams">
            <T v="caption" tone="sub">{HERO.exams}</T>
            <T b className="tabular-nums">{String(r.exams)}</T>
          </View>
        </View>
        <T v="caption" tone="sub" className="tabular-nums" testID="rating-memo">{r.memo.limit === 'exam' ? HERO.memoExam : HERO.memo(r.memo.today)}</T>
      </View>
      <Streak r={r} />
    </Card>
  );
}
