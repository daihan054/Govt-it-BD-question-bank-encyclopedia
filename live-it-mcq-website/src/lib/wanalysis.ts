import { r2 } from './dates';
import { isFlagged } from './wqueue';

/* A whole-paper look at a written exam, worked out on the device from the per-question results (no extra AI call):
   the total, the weakest topics, how many were answered, and the points the AI said were missing more than once. Pure. */

export interface PaperRow {
  topic: string;
  marks: number;
  got: number;
  /* it has a photo or the student's own marks */
  answered: boolean;
  /* the AI could not really mark it (unreadable, blank, off topic) */
  flagged: boolean;
  /* the AI's "what was missing" points */
  miss?: string[];
}

export interface TopicScore {
  topic: string;
  got: number;
  max: number;
  pct: number;
}

export interface PaperStats {
  total: number;
  max: number;
  pct: number;
  answered: number;
  unanswered: number;
  flagged: number;
  weakest: TopicScore[];
  repeated: { text: string; n: number }[];
}

export const WEAKEST = 3;
export const REPEATED = 5;

/* the same missing point written slightly differently counts once: case, spaces and edge punctuation do not matter */
export function normMiss(s: string): string {
  return String(s ?? '')
    .normalize('NFKC')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .replace(/^[\s.,;:!?'"`()[\]{}•*\-–—।]+|[\s.,;:!?'"`()[\]{}•*\-–—।]+$/g, '')
    .trim();
}

export function analysePaper(rows: PaperRow[]): PaperStats {
  const total = r2(rows.reduce((a, r) => a + (r.got || 0), 0));
  const max = rows.reduce((a, r) => a + (r.marks || 0), 0);
  const answered = rows.filter(r => r.answered).length;
  const topics = new Map<string, { got: number; max: number }>();
  for (const r of rows) {
    const t = topics.get(r.topic) || { got: 0, max: 0 };
    t.got += r.got || 0;
    t.max += r.marks || 0;
    topics.set(r.topic, t);
  }
  const weakest = [...topics]
    .filter(([, v]) => v.max > 0 && v.got < v.max)
    .map(([topic, v]) => ({ topic, got: r2(v.got), max: v.max, pct: Math.round((v.got / v.max) * 100) }))
    .sort((a, b) => a.pct - b.pct || b.max - a.max || a.topic.localeCompare(b.topic))
    .slice(0, WEAKEST);
  const seen = new Map<string, { text: string; n: number; first: number }>();
  let order = 0;
  for (const r of rows) {
    const mine = new Set<string>();
    for (const m of r.miss || []) {
      const k = normMiss(m);
      if (!k || mine.has(k)) continue;
      mine.add(k);
      const hit = seen.get(k);
      if (hit) hit.n++;
      else seen.set(k, { text: String(m).trim(), n: 1, first: order++ });
    }
  }
  const repeated = [...seen.values()]
    .filter(x => x.n >= 2)
    .sort((a, b) => b.n - a.n || a.first - b.first)
    .slice(0, REPEATED)
    .map(({ text, n }) => ({ text, n }));
  return {
    total, max, pct: max ? Math.round((total / max) * 100) : 0,
    answered, unanswered: rows.length - answered, flagged: rows.filter(r => r.flagged).length,
    weakest, repeated,
  };
}

/* rows from a saved written result (the result page): a question counts as answered when it has marks or an AI review */
export function rowsOfResult(answers: { topic: string; marks: number; got: number; ai?: { miss?: string[]; flags?: string[] } }[]): PaperRow[] {
  return answers.map(a => ({
    topic: a.topic, marks: a.marks, got: a.got || 0,
    answered: !!a.ai || (a.got || 0) > 0,
    flagged: isFlagged(a.ai?.flags),
    miss: a.ai?.miss,
  }));
}
