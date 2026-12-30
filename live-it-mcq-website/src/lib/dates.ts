/* '' for an invalid date (a broken saved time), instead of the "Invalid time value" that toISOString throws */
export const ymd = (d: Date = new Date()): string =>
  Number.isNaN(d.getTime()) ? '' : new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);

export const days = (a: string, b: string): number => Math.round((Date.parse(b) - Date.parse(a)) / 86400000);

export const addDays = (d: string, n: number): string => new Date(Date.parse(d) + n * 86400000).toISOString().slice(0, 10);

export const fmtTime = (s: number): string => {
  s = Math.max(0, Math.round(s));
  const h = Math.floor(s / 3600);
  return (h ? h + ':' : '') + String(Math.floor((s % 3600) / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
};

export const r2 = (x: number): number => Math.round(x * 100) / 100;

export const fileStamp = (d: Date = new Date()): string => d.toISOString().replace(/[-:.TZ]/g, '');

const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
const MONTH = '(jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|june?|july?|aug(?:ust)?|sep(?:t(?:ember)?)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)\\.?';
const DAY_MONTH_YEAR = new RegExp(`\\b(\\d{1,2})(?:st|nd|rd|th)?[\\s-]+${MONTH},?[\\s-]+(20\\d\\d)\\b`, 'i');
const MONTH_DAY_YEAR = new RegExp(`\\b${MONTH}[\\s-]+(\\d{1,2})(?:st|nd|rd|th)?,?[\\s-]+(20\\d\\d)\\b`, 'i');
const MONTH_YEAR = new RegExp(`\\b${MONTH},?[\\s-]+(20\\d\\d)\\b`, 'i');
const pad = (s: string | number): string => String(s).padStart(2, '0');
const month = (m: string): string => pad(MONTHS.indexOf(m.slice(0, 3).toLowerCase()) + 1);

/* the sort key (yyyy-mm-dd) of an exam name's date: "28-11-2026", "31.10.2026", "07/01/2022", "04-12-26", "31 Jul 2026",
   "July 31, 2026", "July 2026" (yyyy-mm-00) or a bare year (yyyy-00-00, the last one outside brackets, so
   "2025 (2022 based)" is 2025); '' when the name has no date */
export function examDate(name: string): string {
  const x = name.match(/(\d{1,2})[.\-/](\d{1,2})[.\-/](\d{4}|\d{2})\b/);
  if (x) return `${x[3].length === 2 ? '20' + x[3] : x[3]}-${pad(x[2])}-${pad(x[1])}`;
  let m = name.match(DAY_MONTH_YEAR);
  if (m) return `${m[3]}-${month(m[2])}-${pad(m[1])}`;
  m = name.match(MONTH_DAY_YEAR);
  if (m) return `${m[3]}-${month(m[1])}-${pad(m[2])}`;
  m = name.match(MONTH_YEAR);
  if (m) return `${m[2]}-${month(m[1])}-00`;
  const years = (s: string) => s.match(/\b20\d\d\b/g);
  const y = years(name.replace(/\([^()]*\)/g, ' ')) ?? years(name);
  return y ? y[y.length - 1] + '-00-00' : '';
}

/* exam names by date, newest (or oldest) first; names without a date go last either way, ties by name */
export function byExamDate(newest = true): (a: string, b: string) => number {
  const keys = new Map<string, string>();
  const key = (s: string) => {
    let k = keys.get(s);
    if (k === undefined) keys.set(s, (k = examDate(s)));
    return k;
  };
  return (a, b) => {
    const x = key(a), y = key(b);
    if (x !== y) return !x ? 1 : !y ? -1 : newest ? y.localeCompare(x) : x.localeCompare(y);
    return a.localeCompare(b);
  };
}
