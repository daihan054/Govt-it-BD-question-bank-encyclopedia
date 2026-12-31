import './rating.css';
import { useEffect, useState, type CSSProperties } from 'react';
import { Platform, View } from 'react-native';
import { MEMO_BETWEEN, MEMO_DAY, nextRank, rankOf, streakBonus, type Rank, type RankKey, type RatingEntry } from '@/lib/rating';
import { useProgress } from '@/state/store';
import { Card } from '../kit/Card';
import { Disclosure } from '../kit/Disclosure';
import { T, Title } from '../kit/T';
import { rankColor, signed } from './colors';
import { RankIcon } from './RankIcon';
import { RankText } from './RankText';
import { useRating } from './useRating';

/* the results already celebrated in this tab: coming back to one shows its final state */
const celebrated = new Set<string>();
const FRESH_MS = 120_000, COUNT_MS = 1000, PARTY_MS = 2500;

const justNow = (e: RatingEntry) => !celebrated.has(e.file) && Math.abs(Date.now() - Date.parse(e.at)) < FRESH_MS;
const reducedMotion = () => Platform.OS !== 'web' || typeof window === 'undefined' || !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

const a = (name: string) => (/^[AEIOU]/.test(name) ? 'an' : 'a');
const points = (n: number) => `${n} point${n === 1 ? '' : 's'}`;
const pct = (x: number) => (x > 0 && x < 0.01 ? 'under 1%' : `${Math.round(x * 100)}%`);
const toNext = (rating: number, next: Rank | null) => (next ? `${points(next.from - rating)} to ${next.name}` : 'You hold the highest rank');

/* the card at the top of a result page: what this exam did to the rating (nothing when the exam is not in the rating) */
export function RatingChange({ file }: { file: string }) {
  const rating = useRating();
  const e = rating?.byFile.get(file);
  if (!rating || !e) return null;
  const at = rating.entries.indexOf(e);
  const rated = rating.entries.slice(0, at + 1).filter(x => x.rated);
  /* marks made after the last exam move the rating on, so its number is then no longer the user's rating */
  const latest = at === rating.entries.length - 1 && e.after === rating.rating;
  /* the marks since the rated exam before this one had earned all they could */
  const reopens = latest && e.rated && e.fresh > 0 && e.before - (rated.at(-2)?.after ?? 0) >= MEMO_BETWEEN;
  return <Change key={file} e={e} latest={latest} nth={rated.length} started={rating.started} reopens={reopens} />;
}

/* nth: which rated exam of the user this is, from 1; started: the user has a rating; reopens: memorizing pays again because of this exam */
function Change({ e, latest, nth, started, reopens }: { e: RatingEntry; latest: boolean; nth: number; started: boolean; reopens: boolean }) {
  const [fresh] = useState(() => justNow(e));
  const [live] = useState(() => fresh && e.rated && !reducedMotion());
  const [share, setShare] = useState(live ? 0 : 1);
  const [party, setParty] = useState(live && !!e.promoted);
  const [said, setSaid] = useState('');
  const done = share >= 1;

  useEffect(() => { celebrated.add(e.file); }, [e.file]);

  /* count up: one frame loop, eased out */
  useEffect(() => {
    if (!live) return;
    let id = 0, start = 0;
    const step = (now: number) => {
      start ||= now;
      const t = Math.min(1, (now - start) / COUNT_MS);
      setShare(1 - (1 - t) ** 3);
      if (t < 1) id = requestAnimationFrame(step);
    };
    id = requestAnimationFrame(step);
    return () => cancelAnimationFrame(id);
  }, [live]);

  const rank = rankOf(e.after), next = nextRank(e.after);
  const promo = e.promoted
    ? latest ? `You are now ${a(e.promoted.name)} ${e.promoted.name}!` : `This exam made you ${a(e.promoted.name)} ${e.promoted.name}` : '';
  const note = noteOf(e, started);
  const summary = e.rated
    ? `${promo ? `${promo} ` : ''}Rating ${e.after}, ${e.delta === 0 ? 'no change' : `${e.delta > 0 ? 'up' : 'down'} ${points(Math.abs(e.delta))}`}. ${promo ? '' : `${rank.name}. `}${toNext(e.after, next)}.`
    : `Rating not changed. ${note}`;

  /* one announcement, after the counting; the live region has to be in the page, empty, before its text arrives */
  useEffect(() => {
    if (!done || !fresh) return;
    const say = setTimeout(() => setSaid(summary), 200);
    const end = setTimeout(() => setParty(false), PARTY_MS);
    return () => { clearTimeout(say); clearTimeout(end); };
  }, [done, fresh, summary]);

  const shown = done ? e.after : Math.round(e.before + e.delta * share);
  const now = rankOf(shown), up = nextRank(shown);
  const fill = up ? (shown - now.from) / (up.from - now.from) : 1;
  const big = live && done && !!e.promoted;

  return (
    <Card className="mb-6 gap-4" testID="rating-change" style={e.promoted && done ? { borderColor: rankColor(e.promoted.key) } : undefined}>
      {/* its place is kept while the points count, so the card does not jump */}
      {e.promoted ? (
        <View style={{ opacity: done ? 1 : 0 }} aria-hidden={!done} testID="rating-promoted">
          <Title style={{ color: rankColor(e.promoted.key) }}>{promo}</Title>
        </View>
      ) : null}

      <View className="flex-row items-center gap-3">
        {/* a new key restarts the pop: at every rank passed, and the big one at the end */}
        <View key={`${now.key}${big ? '-big' : ''}`} className={big ? 'rc-crest' : live ? 'rc-pop' : undefined} style={{ flexShrink: 0 }}>
          <RankIcon rank={now.key} size={56} />
          {big && party ? <div className="rc-ring" aria-hidden="true" style={{ borderColor: rankColor(now.key) }} /> : null}
        </View>
        <View className="min-w-0 flex-1">
          <T v="caption" tone="sub">{latest ? 'Your rating' : 'Your rating after this exam'}</T>
          <RankText rank={now.key} v="display" b testID="rating-value" style={{ fontVariant: ['tabular-nums'] }}>{String(shown)}</RankText>
          <RankText rank={now.key} v="body" b>{now.name}</RankText>
        </View>
        {e.rated ? (
          <View className="items-end" style={{ flexShrink: 0 }}>
            <T v="display" b tone={e.delta > 0 ? 'ok' : e.delta < 0 ? 'no' : 'sub'} testID="rating-delta">{signed(e.delta)}</T>
            <T v="caption" tone="sub">{`was ${e.before}`}</T>
          </View>
        ) : null}
      </View>

      <View className="gap-1.5">
        <View role="progressbar" aria-label={next ? `Progress to ${next.name}` : 'Highest rank reached'} aria-valuemin={0} aria-valuemax={100}
          aria-valuenow={Math.round((next ? (e.after - rank.from) / (next.from - rank.from) : 1) * 100)} className="h-2.5 overflow-hidden rounded-full bg-line">
          <View className="h-full rounded-full" style={{ width: `${fill * 100}%`, backgroundColor: rankColor(now.key) }} />
        </View>
        <T v="label" tone="sub" testID="rating-next">{toNext(shown, up)}</T>
      </View>

      {note ? <T testID="rating-note">{note}</T> : null}
      {reopens ? <T testID="rating-reopens">{`Memorizing earns points again: up to ${MEMO_BETWEEN} more, at most ${MEMO_DAY} a day.`}</T> : null}
      {e.rated ? <Disclosure title="Why these points" testID="rating-why"><Why e={e} nth={nth} /></Disclosure> : null}

      <View role="status" aria-live="polite" style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', opacity: 0 }}><T>{said}</T></View>
      {big && party ? <Confetti rank={now.key} /> : null}
    </Card>
  );
}

/* the sentence under the bar: why nothing changed, or a kind word and the next step after a loss; a gain needs none */
function noteOf(e: RatingEntry, started: boolean): string {
  if (!e.rated) {
    const why = e.kind === 'written' ? 'No answer earned a mark, so this exam does not count for or against you.'
      : 'Nothing was answered, so this exam does not count for or against you.';
    return `${why} ${started ? 'Your rating stays as it was.' : 'Your next exam can start your rating.'}`;
  }
  if (e.fresh === 0) return 'You had already answered every one of these correctly in an exam, so this one is practice: it moves no points. Take an exam with new questions to climb.';
  if (e.delta < 0) return 'Not your best one, and that is fine: a loss costs only half. Go through the answers you missed below, then take another exam to win the points back.';
  if (e.delta > 0) return '';
  return e.after === 0 ? 'You lose nothing: a rating never goes below 0. Go through the answers you missed below and try again.'
    : 'You scored about what your rating expected, so it stays the same.';
}

/* the rules of src/lib/rating.ts in words, with this exam's numbers */
function Why({ e, nth }: { e: RatingEntry; nth: number }) {
  const n = useProgress(s => (e.kind === 'mcq' ? s.results.find(r => r.file === e.file) : s.writtenResults.find(r => r.file === e.file))?.answers?.length ?? 0);
  const repeated = Math.round((1 - e.fresh) * n);
  const bonus = Math.round((streakBonus(e.streak) - 1) * 100);
  const rows: [string, string, string][] = [
    ['Exam rating', String(e.exam), 'How hard the exam is: more questions, mixed subjects and written answers raise it.'],
    ['Your score', pct(e.score), `With a rating of ${e.before}, about ${pct(e.expected)} was expected from you here. Scoring above that wins points, below it loses some.`],
    ['Size', `${n} question${n === 1 ? '' : 's'}`, `The longer the exam, the more points it moves.${e.kind === 'written' ? ' A written question counts as four MCQs.' : ''}`],
  ];
  if (nth <= 5) rows.push(['Early exams', `${nth} of 5`, 'Your first five exams count extra, so your rating finds its level quickly.']);
  rows.push(['Repeated questions', `${repeated} of ${n}`, repeated
    ? 'You had already answered these correctly in an earlier exam, so they make the exam easier and worth less.'
    : 'You had not answered any of these correctly in an earlier exam, so the exam counts in full.']);
  if (e.delta < 0) {
    rows.push(['Loss halved', signed(e.delta), e.after === 0 ? 'A loss counts only half, and a rating never goes below 0.' : 'A loss counts only half: this is what is left after halving.']);
  } else if (e.delta > 0 && e.score <= e.expected) {
    rows.push(['Target reached', signed(e.delta), 'You scored no more than expected, but reaching your target always pays at least 1 point.']);
  } else if (e.delta > 0) {
    rows.push(['Streak bonus', bonus ? `+${bonus}%` : 'none yet', bonus
      ? `Day ${e.streak} in a row with an exam. Each day adds 5% to what you win, up to 30%.`
      : 'An exam on the next day too adds 5% to what you win, and each day after it 5% more, up to 30%.']);
  }
  return (
    <View className="gap-3">
      {rows.map(([label, value, text]) => (
        <View key={label}>
          <View className="flex-row items-baseline justify-between gap-3">
            <T v="label" b className="flex-1">{label}</T>
            <T v="label" b>{value}</T>
          </View>
          <T v="caption" tone="sub">{text}</T>
        </View>
      ))}
    </View>
  );
}

/* 28 bits thrown from the middle of the card; places come from the index, so every render is the same */
const BITS = Array.from({ length: 28 }, (_, i) => ({
  x: `${(i % 2 ? 1 : -1) * (6 + ((i * 17) % 44))}%`, y: `${-(8 + ((i * 11) % 34))}%`, r: `${(i % 2 ? 1 : -1) * (180 + ((i * 53) % 300))}deg`,
  delay: `${(i % 5) * 30}ms`, w: 6 + (i % 3) * 2, h: i % 4 === 0 ? 6 : 11, round: i % 4 === 0,
}));

function Confetti({ rank }: { rank: RankKey }) {
  const colors = [rankColor(rank), 'rgb(var(--blue))', 'rgb(var(--ok))', 'rgb(var(--warn))', rankColor(rank, 0.55)];
  return (
    <div className="rc-party" aria-hidden="true">
      {BITS.map((b, i) => (
        <div key={i} className="rc-fly" style={{ '--x': b.x, '--y': b.y, animationDelay: b.delay } as CSSProperties}>
          <div className="rc-bit" style={{ '--r': b.r, width: b.w, height: b.h, borderRadius: b.round ? 99 : 2, background: colors[i % colors.length] } as CSSProperties} />
        </div>
      ))}
    </div>
  );
}
