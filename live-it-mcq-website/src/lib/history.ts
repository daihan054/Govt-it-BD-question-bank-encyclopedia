import type { PracticeEvent, Result } from '../state/types';
import { addDays, ymd } from './dates';

export const GAPS = [1, 3, 7, 21];

export interface QHistory {
  seen: number;
  wrong: number;
  step: number;
  due: string | null;
}

export function progress(results: Result[], practice: PracticeEvent[]): Map<string, QHistory> {
  const events: { id: string; status: string; at: string }[] = [];
  results.forEach(r => r.answers.forEach(a => events.push({ id: a.id, status: a.status, at: r.submitted_at })));
  (practice || []).forEach(p => events.push(p));
  events.sort((a, b) => (a.at < b.at ? -1 : 1));
  const map = new Map<string, QHistory>();
  for (const e of events) {
    const h = map.get(e.id) || { seen: 0, wrong: 0, step: -1, due: null };
    const day = ymd(new Date(e.at));
    h.seen++;
    if (e.status !== 'correct') {
      h.wrong++;
      h.step = 0;
      h.due = addDays(day, GAPS[0]);
    } else if (h.due && day >= h.due) {
      h.step++;
      h.due = h.step < GAPS.length ? addDays(day, GAPS[h.step]) : null;
    }
    map.set(e.id, h);
  }
  return map;
}

export function pending<Q>(hist: Map<string, QHistory>, byId: Map<string, Q>, visible: (q: Q | undefined) => boolean): [string, QHistory][] {
  return [...hist].filter(([id, h]) => h.due && byId.has(id) && visible(byId.get(id)));
}

export function dueToday<Q>(hist: Map<string, QHistory>, byId: Map<string, Q>, visible: (q: Q | undefined) => boolean, today: string = ymd()): Q[] {
  return pending(hist, byId, visible)
    .filter(([, h]) => (h.due as string) <= today)
    .map(([id]) => byId.get(id) as Q);
}

export function qStat(id: string, results: Result[], practice: PracticeEvent[]): { seen: number; correct: number; last: string | null } {
  let seen = 0, correct = 0, last: string | null = null, lastAt = '';
  const push = (st: string, at: string) => {
    seen++;
    if (st === 'correct') correct++;
    if (!lastAt || at >= lastAt) {
      lastAt = at;
      last = st;
    }
  };
  results.forEach(r => r.answers.forEach(a => { if (a.id === id) push(a.status, r.submitted_at); }));
  (practice || []).forEach(p => { if (p.id === id) push(p.status, p.at); });
  return { seen, correct, last };
}

export function weakTopics<Q extends { topic: string }>(hist: Map<string, QHistory>, byId: Map<string, Q>): [string, number, number][] {
  const by = new Map<string, { seen: number; wrong: number }>();
  for (const [id, v] of hist) {
    const q = byId.get(id);
    if (!q) continue;
    const t = by.get(q.topic) || { seen: 0, wrong: 0 };
    t.seen += v.seen;
    t.wrong += v.wrong;
    by.set(q.topic, t);
  }
  return [...by]
    .map(([t, v]): [string, number, number] => [t, Math.round((1 - v.wrong / v.seen) * 100), v.seen])
    .sort((a, b) => a[1] - b[1]);
}
