/* Custom Exam: the user picks subjects (and optionally subtopics), a question count and how to spread it, and gets a
   random exam from them. Pure logic, no React (src/lib/customExam.test.ts).

   CONTRACT (shared by every part of the feature; change a signature only together with all its users):
   - a pool is the questions one subject can give (already filtered by source / subtopics / gradable by the caller)
   - allocate() decides how many questions each subject gives; pickCustom() draws them at random
   - 'mixed' spreads n in proportion to each pool's size (largest remainder), 'equal' gives each subject the same share;
     a subject that runs out passes its remainder to the others, so the total is min(n, all questions) whenever possible
   - prefer: ids drawn first inside each subject's share (MCQ: never answered or last answered wrong) */

export type CustomKind = 'mcq' | 'written';
export type CustomSplit = 'mixed' | 'equal';

/* one chosen subject; subs null = the whole subject, else only these subtopics (MCQ sub names, written sub keys) */
export interface CustomPick {
  topic: string;
  subs: string[] | null;
}

/* the form's state, kept per kind in localStorage (src/features/v4/custom/useCustomDraft.ts) */
export interface CustomDraft {
  picks: CustomPick[];
  count: number;
  split: CustomSplit;
  /* MCQ only: questions not yet answered right come first */
  prefer: boolean;
}

export const CUSTOM_PRESETS: Record<CustomKind, number[]> = { mcq: [10, 25, 50, 100], written: [3, 5, 8, 10] };
export const CUSTOM_MAX: Record<CustomKind, number> = { mcq: 200, written: 20 };
export const CUSTOM_DEFAULT: Record<CustomKind, CustomDraft> = {
  mcq: { picks: [], count: 25, split: 'mixed', prefer: true },
  written: { picks: [], count: 5, split: 'mixed', prefer: false },
};

/* n kept inside 1..max (max >= 1), whole numbers; NaN -> 1 */
export function clampCount(n: number, max: number): number {
  const top = Number.isFinite(max) ? Math.max(1, Math.floor(max)) : 1;
  if (typeof n !== 'number' || Number.isNaN(n)) return 1;
  if (n === Infinity) return top;
  if (n === -Infinity) return 1;
  return Math.min(top, Math.max(1, Math.round(n)));
}

/* a pool size or a count as a whole number >= 0 */
function whole(v: number): number {
  return typeof v === 'number' && Number.isFinite(v) && v > 0 ? Math.floor(v) : 0;
}

/* how many questions each subject gives (keys of avail; avail values are pool sizes) */
export function allocate(avail: Record<string, number>, n: number, split: CustomSplit): Record<string, number> {
  const keys = Object.keys(avail);
  const size: Record<string, number> = {};
  const out: Record<string, number> = {};
  let sum = 0;
  for (const k of keys) {
    size[k] = whole(avail[k]);
    out[k] = 0;
    sum += size[k];
  }
  const total = Math.min(whole(n), sum);
  if (total === 0) return out;

  if (split === 'equal') {
    let left = total;
    while (left > 0) {
      const open = keys.filter((k) => out[k] < size[k]);
      if (open.length === 0) break;
      const share = Math.floor(left / open.length);
      const extra = left % open.length;
      open.forEach((k, i) => {
        const give = Math.min(size[k] - out[k], share + (i < extra ? 1 : 0));
        out[k] += give;
        left -= give;
      });
    }
    return out;
  }

  /* mixed: largest remainder on total * size / sum (each share <= its pool because total <= sum) */
  let given = 0;
  const rest: { k: string; r: number; i: number }[] = [];
  keys.forEach((k, i) => {
    const exact = (total * size[k]) / sum;
    const base = Math.min(size[k], Math.floor(exact));
    out[k] = base;
    given += base;
    rest.push({ k, r: exact - base, i });
  });
  rest.sort((a, b) => b.r - a.r || a.i - b.i);
  for (const { k } of rest) {
    if (given >= total) break;
    if (out[k] < size[k]) {
      out[k] += 1;
      given += 1;
    }
  }
  /* float safety: hand any leftover to subjects with room, in order */
  for (const k of keys) {
    if (given >= total) break;
    const give = Math.min(size[k] - out[k], total - given);
    out[k] += give;
    given += give;
  }
  return out;
}

/* Fisher-Yates in place with the given random source */
function shuffle<T>(list: T[], random: () => number): T[] {
  for (let i = list.length - 1; i > 0; i--) {
    const r = random();
    const j = Math.min(i, Math.max(0, Math.floor((Number.isFinite(r) ? r : 0) * (i + 1))));
    const t = list[i];
    list[i] = list[j];
    list[j] = t;
  }
  return list;
}

/* the exam's questions: allocate(), then a random draw per subject (prefer ids first), then shuffled together */
export function pickCustom<Q extends { id: string }>(
  pools: Record<string, Q[]>, n: number, split: CustomSplit, prefer?: Set<string> | null, random: () => number = Math.random,
): Q[] {
  const avail: Record<string, number> = {};
  for (const k of Object.keys(pools)) avail[k] = Array.isArray(pools[k]) ? pools[k].length : 0;
  const share = allocate(avail, n, split);
  const out: Q[] = [];
  for (const k of Object.keys(pools)) {
    const want = share[k] ?? 0;
    if (want <= 0) continue;
    let list = shuffle(pools[k].slice(), random);
    if (prefer && prefer.size > 0) {
      list = [...list.filter((q) => prefer.has(q.id)), ...list.filter((q) => !prefer.has(q.id))];
    }
    out.push(...list.slice(0, want));
  }
  return shuffle(out, random);
}

/* the ids whose latest answer in any exam (subject, custom, model test...) was right, oldest exam first; a skip keeps the
   answer before it. Every exam counts, not only subject exams: a question answered right in a Custom Exam is no longer
   "not answered right yet" (the prefer switch) */
export function answeredRight(results: {
  submitted_at?: string;
  answers?: { id: string; chosen?: number | null; correct_idx?: number | null; status?: string }[];
}[]): Set<string> {
  const last = new Map<string, boolean>();
  [...(Array.isArray(results) ? results : [])].sort((a, b) => (a.submitted_at || '').localeCompare(b.submitted_at || '')).forEach(r => {
    (Array.isArray(r.answers) ? r.answers : []).forEach(a => {
      if (!a || typeof a.id !== 'string' || a.chosen === null || a.chosen === undefined) return;
      last.set(a.id, a.status ? a.status === 'correct' : a.chosen === a.correct_idx);
    });
  });
  return new Set([...last].filter(([, right]) => right).map(([id]) => id));
}

/* a question belongs to the picks: its topic is picked and (subs null or its sub is listed) */
export function inPicks(q: { topic?: string; sub?: string | null }, picks: CustomPick[]): boolean {
  if (!q || typeof q.topic !== 'string') return false;
  return picks.some((p) => p.topic === q.topic && (p.subs === null || (q.sub != null && p.subs.includes(q.sub))));
}

/* the picks cut to what the listed subjects still hold (a saved draft may name a subject or subtopic the current
   source empties): an unknown subject is dropped, unknown subtopics are dropped, a pick left with none is dropped */
export function fitPicks(picks: CustomPick[], subjects: { topic: string; subs: { key: string }[] }[]): CustomPick[] {
  const byTopic = new Map(subjects.map((s) => [s.topic, new Set(s.subs.map((x) => x.key))]));
  const out: CustomPick[] = [];
  for (const p of picks) {
    const keys = byTopic.get(p.topic);
    if (!keys) continue;
    if (p.subs === null) { out.push(p); continue; }
    const subs = p.subs.filter((k) => keys.has(k));
    if (subs.length === 0) continue;
    out.push(subs.length === p.subs.length ? p : { topic: p.topic, subs });
  }
  return out;
}

/* subject and subtopic counts of a loaded question list (already cut to the source), in the bank's topic and sub order
   (topics: index.json's), most first with ties in that order; empty subjects and subtopics are left out */
export function countsOf(
  topics: { topic: string; subs: { sub: string }[] }[], list: { topic?: string; sub?: string | null }[],
): { topic: string; n: number; subs: { key: string; n: number }[] }[] {
  const by = new Map<string, Map<string, number>>();
  for (const q of list) {
    if (!q || typeof q.topic !== 'string') continue;
    const m = by.get(q.topic) ?? new Map<string, number>();
    const k = q.sub ?? '';
    m.set(k, (m.get(k) ?? 0) + 1);
    by.set(q.topic, m);
  }
  const most = <T extends { n: number }>(rows: T[]): T[] =>
    rows.map((r, i) => ({ r, i })).filter((x) => x.r.n > 0).sort((a, b) => b.r.n - a.r.n || a.i - b.i).map((x) => x.r);
  return most(topics.map((t) => {
    const m = by.get(t.topic);
    const subs = most(t.subs.map((s) => ({ key: s.sub, n: m?.get(s.sub) ?? 0 })));
    return { topic: t.topic, n: subs.reduce((a, s) => a + s.n, 0), subs };
  }));
}

/* the exam title: 'Custom exam · Database, Operating System +2' (names are display names, at most two shown) */
export function customTitle(names: string[]): string {
  const shown = names.filter((x) => typeof x === 'string' && x.trim() !== '').map((x) => x.trim());
  if (shown.length === 0) return 'Custom exam';
  const head = shown.slice(0, 2).join(', ');
  return shown.length > 2 ? `Custom exam · ${head} +${shown.length - 2}` : `Custom exam · ${head}`;
}

const MAX_PICKS = 100;
const MAX_SUBS = 200;
const MAX_CHARS = 200;

function cleanText(v: unknown): string | null {
  if (typeof v !== 'string') return null;
  const s = v.slice(0, MAX_CHARS);
  return s.trim() === '' ? null : s;
}

function cleanPicks(raw: unknown): CustomPick[] | null {
  if (!Array.isArray(raw)) return null;
  const out: CustomPick[] = [];
  const seen = new Set<string>();
  for (let i = 0; i < raw.length && out.length < MAX_PICKS; i++) {
    const p: unknown = raw[i];
    if (!p || typeof p !== 'object' || Array.isArray(p)) continue;
    const topic = cleanText((p as { topic?: unknown }).topic);
    if (topic === null || seen.has(topic)) continue;
    const rawSubs = (p as { subs?: unknown }).subs;
    let subs: string[] | null = null;
    if (Array.isArray(rawSubs)) {
      const set = new Set<string>();
      /* '' is a real key (a written subject's "Others"), so empty strings are kept here */
      for (let j = 0; j < rawSubs.length && set.size < MAX_SUBS; j++) {
        if (typeof rawSubs[j] === 'string') set.add((rawSubs[j] as string).slice(0, MAX_CHARS));
      }
      subs = [...set];
    }
    seen.add(topic);
    out.push({ topic, subs });
  }
  return out;
}

/* a draft read back from localStorage is untrusted: keep only well-formed fields, fall back to CUSTOM_DEFAULT[kind] */
export function cleanDraft(kind: CustomKind, raw: unknown): CustomDraft {
  const k: CustomKind = kind === 'written' ? 'written' : 'mcq';
  const def = CUSTOM_DEFAULT[k];
  const fresh: CustomDraft = { picks: [], count: def.count, split: def.split, prefer: def.prefer };
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return fresh;
  const r = raw as Record<string, unknown>;
  const picks = cleanPicks(r.picks);
  return {
    picks: picks ?? [],
    count: typeof r.count === 'number' && Number.isFinite(r.count) ? clampCount(r.count, CUSTOM_MAX[k]) : def.count,
    split: r.split === 'mixed' || r.split === 'equal' ? r.split : def.split,
    prefer: typeof r.prefer === 'boolean' ? r.prefer : def.prefer,
  };
}
