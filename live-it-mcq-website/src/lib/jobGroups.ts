import { examDate } from './dates';

/* the categories of the Job Solutions filter, in the order they are shown */
export const JOB_CATS = ['bank', 'bpsc', 'power', 'gas', 'telecom', 'ntrca', 'other'] as const;
export type JobCat = (typeof JOB_CATS)[number];

/* the first rule that matches an exam name wins: "BPSC (Ministry of Power, ...)" is a BPSC exam, not a power one */
const RULES: [JobCat, RegExp][] = [
  ['ntrca', /\bNTRCA\b/i],
  ['bpsc', /\bBPSC\b|\bBCS\b|\bMinistry\b|\bNTMC\b|\bPassports?\b/i],
  ['bank', /\bbanks?\b|\bICB\b|\bRAKUB\b|\bHBFC\b|\bBDBL\b|\bSBI\b|\bBima\b|\bIDRA\b|\bBSEC\b|\bMicrocredit\b|\bFinancial Reporting\b|^(senior )?officer \(IT\)/i],
  ['power', /\bBPDB\b|\bPGCB\b|\bDPDC\b|\bDESCO\b|\bNESCO\b|\bBREB\b|\bNWPGCL\b|\bEGCB\b|\bAPSCL\b|\bWZP[DG]CL\b|\bRPCL\b|\bBCPCL\b|\bNPCBL\b|\bBAERA\b|\bBEPRC\b|powergen|\bpower\b|\belectric(ity)?\b|\bnuclear\b/i],
  ['gas', /\bgas\b|\boil\b|\bpetrobangla\b|\bBAPEX\b|\bGTCL\b|\bJGTDSL\b|\bPGCL\b|\bSGFL\b|\bRPGCL\b|\bBGDCL\b|\bMGMCL\b/i],
  ['telecom', /\bBTCL\b|\bBTRC\b|\bBCC\b|\bBDCCL\b|\bBSC(CPL|PLC)\b|\bTSS\b|\bBHTPA\b|teletalk|\bsatellite\b|\bsubmarine cables?\b|\bIT training\b/i],
];

export const jobCat = (name: string): JobCat => RULES.find(([, re]) => re.test(name))?.[0] ?? 'other';

/* the exam year of a job name ("2026"), or 'none' when the name has no date */
export const NO_YEAR = 'none';
export const jobYear = (name: string): string => examDate(name).slice(0, 4) || NO_YEAR;

/* who took an exam (jobs.json `et`): a short name, 'self' for the employer itself, 'none' when it is not known */
export const OWN_EXAM = 'self';
export const NO_TAKER = 'none';
export const jobTaker = (j: { et?: string }): string => j.et || NO_TAKER;

export interface JobPick { cat: JobCat | ''; year: string; taker: string } /* '' = all */
export interface Facet<V extends string = string> { value: V; n: number }
export interface JobView<J> {
  list: J[];
  cats: Facet<JobCat>[];
  years: Facet[];  /* newest first, 'none' last */
  takers: Facet[]; /* most exams first, then 'self', 'none' last */
  all: Record<keyof JobPick, number>; /* the count of each filter's "all" */
}

/* the rows that pass every filter, and what each filter would show: a count holds within the other filters' choices, so it
   always tells what a click gives. The takers keep one order (by all rows), so the pills do not jump when a filter changes */
export function filterJobs<J extends { name: string; et?: string }>(rows: J[], pick: JobPick): JobView<J> {
  const cats = new Map<string, number>(), years = new Map<string, number>(), takers = new Map<string, number>(), rank = new Map<string, number>();
  const add = (m: Map<string, number>, k: string) => m.set(k, (m.get(k) ?? 0) + 1);
  const all = { cat: 0, year: 0, taker: 0 };
  const list: J[] = [];
  for (const r of rows) {
    const c = jobCat(r.name), y = jobYear(r.name), t = jobTaker(r);
    add(rank, t);
    const okC = !pick.cat || c === pick.cat, okY = !pick.year || y === pick.year, okT = !pick.taker || t === pick.taker;
    if (okY && okT) { all.cat++; add(cats, c); }
    if (okC && okT) { all.year++; add(years, y); }
    if (okC && okY) { all.taker++; add(takers, t); }
    if (okC && okY && okT) list.push(r);
  }
  if (pick.year && !years.has(pick.year)) years.set(pick.year, 0);
  if (pick.taker && !takers.has(pick.taker)) takers.set(pick.taker, 0);
  const last = (v: string) => (v === NO_TAKER ? 2 : v === OWN_EXAM ? 1 : 0);
  const facets = (m: Map<string, number>) => [...m].map(([value, n]) => ({ value, n }));
  return {
    list, all,
    cats: JOB_CATS.filter(c => cats.has(c) || c === pick.cat).map(c => ({ value: c, n: cats.get(c) ?? 0 })),
    years: facets(years).sort((a, b) => (a.value === NO_YEAR ? 1 : b.value === NO_YEAR ? -1 : b.value.localeCompare(a.value))),
    takers: facets(takers).sort((a, b) => last(a.value) - last(b.value) || (rank.get(b.value) ?? 0) - (rank.get(a.value) ?? 0) || a.value.localeCompare(b.value)),
  };
}

export type JobLine<J> = { head: string; n: number; key: string } | { jobs: J[]; first: boolean; last: boolean; key: string };

/* the lines of the list: `cols` exams on a line; with `byYear` a heading line before each year (rows come sorted by date,
   so a year is one run) and the pairs start again under it */
export function jobLines<J extends { name: string }>(rows: J[], cols: number, byYear: boolean): JobLine<J>[] {
  const out: JobLine<J>[] = [];
  for (let i = 0; i < rows.length;) {
    let end = rows.length;
    if (byYear) {
      const y = jobYear(rows[i].name);
      end = i + 1;
      while (end < rows.length && jobYear(rows[end].name) === y) end++;
      out.push({ head: y, n: end - i, key: `year-${y}` });
    }
    for (let k = i; k < end; k += cols) {
      out.push({ jobs: rows.slice(k, Math.min(k + cols, end)), first: k === i, last: k + cols >= end, key: rows[k].name });
    }
    i = end;
  }
  return out;
}
