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

export interface JobFacets {
  cats: { value: JobCat; n: number }[];
  years: { value: string; n: number }[]; /* newest first, 'none' last */
}

/* the rows of one category and year ('' = all), and what each filter would show: the count of a category is within the
   chosen year and the other way round, so a count always tells what a click gives */
export function filterJobs<J extends { name: string }>(rows: J[], cat: JobCat | '', year: string): { list: J[]; facets: JobFacets; total: { cats: number; years: number } } {
  const cats = new Map<JobCat, number>(), years = new Map<string, number>();
  const list: J[] = [];
  let inYear = 0, inCat = 0;
  for (const r of rows) {
    const c = jobCat(r.name), y = jobYear(r.name);
    const okC = !cat || c === cat, okY = !year || y === year;
    if (okY) { inYear++; cats.set(c, (cats.get(c) ?? 0) + 1); }
    if (okC) { inCat++; years.set(y, (years.get(y) ?? 0) + 1); }
    if (okC && okY) list.push(r);
  }
  if (year && !years.has(year)) years.set(year, 0);
  return {
    list,
    facets: {
      cats: JOB_CATS.filter(c => cats.has(c) || c === cat).map(c => ({ value: c, n: cats.get(c) ?? 0 })),
      years: [...years].map(([value, n]) => ({ value, n }))
        .sort((a, b) => (a.value === NO_YEAR ? 1 : b.value === NO_YEAR ? -1 : b.value.localeCompare(a.value))),
    },
    total: { cats: inYear, years: inCat },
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
