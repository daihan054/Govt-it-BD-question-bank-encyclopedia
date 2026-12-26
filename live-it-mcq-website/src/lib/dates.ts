export const ymd = (d: Date = new Date()): string =>
  new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);

export const days = (a: string, b: string): number => Math.round((Date.parse(b) - Date.parse(a)) / 86400000);

export const addDays = (d: string, n: number): string => new Date(Date.parse(d) + n * 86400000).toISOString().slice(0, 10);

export const fmtTime = (s: number): string => {
  s = Math.max(0, Math.round(s));
  const h = Math.floor(s / 3600);
  return (h ? h + ':' : '') + String(Math.floor((s % 3600) / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
};

export const r2 = (x: number): number => Math.round(x * 100) / 100;

export const fileStamp = (d: Date = new Date()): string => d.toISOString().replace(/[-:.TZ]/g, '');
