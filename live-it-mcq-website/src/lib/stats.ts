import type { Progress } from '../state/types';
import { GENERAL } from './bn';
import { addDays, ymd } from './dates';
import type { QHistory } from './history';
import { gradable, type QuestionLike } from './settings';

export interface TopicMastery {
  topic: string;
  total: number;
  attempted: number;
  seen: number;
  acc: number | null;
}

export function topicMastery<Q extends QuestionLike>(visible: Q[], byId: Map<string, Q>, hist: Map<string, QHistory>): TopicMastery[] {
  const total = new Map<string, number>();
  visible.forEach(q => { if (gradable(q)) total.set(q.topic, (total.get(q.topic) || 0) + 1); });
  const agg = new Map<string, { attempted: number; seen: number; correct: number }>();
  for (const [id, v] of hist) {
    const q = byId.get(id);
    if (!q) continue;
    const a = agg.get(q.topic) || { attempted: 0, seen: 0, correct: 0 };
    a.attempted++;
    a.seen += v.seen;
    a.correct += Math.max(0, v.seen - v.wrong);
    agg.set(q.topic, a);
  }
  return [...total]
    .map(([t, tot]) => {
      const a = agg.get(t) || { attempted: 0, seen: 0, correct: 0 };
      return { topic: t, total: tot, attempted: a.attempted, seen: a.seen, acc: a.seen ? a.correct / a.seen : null };
    })
    .sort((x, y) => y.total - x.total);
}

export const heatCls = (acc: number | null): 'h0' | 'h1' | 'h2' | 'h3' => (acc === null ? 'h0' : acc >= 0.75 ? 'h3' : acc >= 0.5 ? 'h2' : 'h1');

export function compassStats(m: TopicMastery[], due: number) {
  const seen = m.reduce((a, t) => a + t.seen, 0);
  const correct = m.reduce((a, t) => a + (t as unknown as { correct: number }).correct, 0);
  const totalQ = m.reduce((a, t) => a + t.total, 0), attempted = m.reduce((a, t) => a + t.attempted, 0);
  return {
    acc: seen ? Math.round((correct / seen) * 100) : 0,
    cover: totalQ ? Math.round((attempted / totalQ) * 100) : 0,
    attempted,
    due,
    it: m.filter(t => !GENERAL.includes(t.topic)),
    general: m.filter(t => GENERAL.includes(t.topic)),
    weak: m.filter(t => t.acc !== null).sort((a, b) => (a.acc as number) - (b.acc as number)).slice(0, 5),
  };
}

type Activity = Pick<Progress, 'results' | 'practice' | 'written' | 'writtenResults'>;

export function activityDays(p: Activity): Set<string> {
  const d = new Set<string>();
  p.results.forEach(r => d.add(ymd(new Date(r.submitted_at))));
  (p.practice || []).forEach(x => d.add(ymd(new Date(x.at))));
  (p.written || []).forEach(w => d.add(ymd(new Date(w.at))));
  (p.writtenResults || []).forEach(r => d.add(ymd(new Date(r.submitted_at))));
  return d;
}

export function streakDays(d: Set<string>, today: string = ymd()): number {
  let s = 0, day = today;
  if (!d.has(day)) day = addDays(day, -1);
  while (d.has(day)) {
    s++;
    day = addDays(day, -1);
  }
  return s;
}

export const answeredCount = (p: Pick<Progress, 'results' | 'practice'>): number =>
  p.results.reduce((a, r) => a + r.answers.length, 0) + (p.practice || []).length;

export const bestScore = (p: Pick<Progress, 'results'>): number =>
  p.results.reduce((a, r) => Math.max(a, r.max_score ? r.score / r.max_score : 0), 0);

export interface Badge {
  ic: string;
  name: string;
  need: number;
  val: number;
  unit: string;
  done: boolean;
  pct: number;
}

export function awards(p: Progress, mastery: TopicMastery[], today: string = ymd()) {
  const answered = answeredCount(p);
  const exams = p.results.length;
  const wgraded = (p.written || []).length;
  const best = bestScore(p);
  const mastered = mastery.filter(t => t.seen >= 20 && (t.acc as number) >= 0.8).length;
  const days = activityDays(p);
  const st = streakDays(days, today), activeDays = days.size;
  const list = [
    { ic: '🔥', name: 'ধারাবাহিকতা', need: 3, val: st, unit: 'দিন streak' },
    { ic: '🗓️', name: 'নিয়মিত', need: 10, val: activeDays, unit: 'দিন active' },
    { ic: '📝', name: 'পরীক্ষার্থী', need: 10, val: exams, unit: 'পরীক্ষা' },
    { ic: '🎯', name: 'হাজারী', need: 1000, val: answered, unit: 'প্রশ্ন' },
    { ic: '🏆', name: 'তুখোড়', need: 90, val: Math.round(best * 100), unit: '% সেরা স্কোর' },
    { ic: '📚', name: 'টপিক মাস্টার', need: 5, val: mastered, unit: 'topic ৮০%+' },
    { ic: '✍️', name: 'লেখক', need: 50, val: wgraded, unit: 'written' },
  ];
  const badges: Badge[] = list.map(b => ({ ...b, done: b.val >= b.need, pct: Math.min(100, Math.round((b.val / b.need) * 100)) }));
  return { streak: st, activeDays, answered, exams, badges };
}

export function profileStats<Q>(p: Progress, mastery: TopicMastery[], hist: Map<string, QHistory>, byId: Map<string, Q>, today: string = ymd()) {
  const examsMcq = p.results.length, examsWritten = (p.writtenResults || []).length;
  let seen = 0, wrong = 0;
  for (const [id, v] of hist) {
    if (!byId.has(id)) continue;
    seen += v.seen;
    wrong += v.wrong;
  }
  const totalQ = mastery.reduce((a, t) => a + t.total, 0), attempted = mastery.reduce((a, t) => a + t.attempted, 0);
  const days = activityDays(p);
  const activeList = [...days].sort();
  return {
    exams: examsMcq + examsWritten,
    examsMcq,
    examsWritten,
    answered: answeredCount(p),
    accPct: seen ? Math.round(((seen - wrong) / seen) * 100) : 0,
    cover: totalQ ? Math.round((attempted / totalQ) * 100) : 0,
    streak: streakDays(days, today),
    activeDays: days.size,
    bookmarks: p.bookmarks.length,
    mastered: mastery.filter(t => t.seen >= 20 && t.acc !== null && t.acc >= 0.8).length,
    bestPct: Math.round(bestScore(p) * 100),
    wgraded: (p.written || []).length,
    since: activeList.length ? activeList[0] : null,
  };
}

export function homeCounts(p: Pick<Progress, 'results' | 'practice'>, today: string = ymd()) {
  return {
    done: new Set(p.results.map(r => r.exam_id)),
    practised: p.practice.filter(x => ymd(new Date(x.at)) === today).length,
    examsToday: p.results.filter(r => ymd(new Date(r.submitted_at)) === today).length,
  };
}
