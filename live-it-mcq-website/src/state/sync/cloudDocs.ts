import type { ProgressLike } from '../merge';

export const CLOUD_PUSH_DELAY_MS = 1500;
export const CLOUD_LISTS = ['results', 'writtenResults', 'practice', 'written'] as const;

/* the day document of a practice or written event; firestore.rules accepts only yyyy-mm-dd or 'unknown' */
const DAY = /^\d{4}-\d{2}-\d{2}$/;
const day = (at: unknown): string => {
  const d = String(at || '').slice(0, 10);
  return DAY.test(d) ? d : 'unknown';
};

export function cloudDocs(data: ProgressLike): Map<string, unknown> {
  const out = new Map<string, unknown>();
  out.set('', {
    bookmarks: data.bookmarks || [], settings: data.settings || {}, drafts: data.drafts || {}, course: data.course || {},
    deleted: data.deleted || [], ...(data.memo ? { memo: data.memo } : {}),
  });
  (data.results || []).forEach(r => r.file && out.set('results/' + r.file, r));
  (data.writtenResults || []).forEach(r => r.file && out.set('writtenResults/' + r.file, r));
  for (const k of ['practice', 'written'] as const) {
    const g: Record<string, unknown[]> = {};
    (data[k] || []).forEach(e => (g[day(e.at)] = g[day(e.at)] || []).push(e));
    Object.entries(g).forEach(([d, list]) => out.set(k + '/' + d, list));
  }
  return out;
}

export interface UploadPlan {
  writes: [string, string][];
  deletes: string[];
}

export function planUpload(data: ProgressLike, sent: Map<string, unknown>): UploadPlan {
  const writes: [string, string][] = [];
  for (const [path, value] of cloudDocs(data)) {
    const json = JSON.stringify(value);
    if (sent.get(path) !== json) writes.push([path, json]);
  }
  const deletes = (data.deleted || []).filter(file => !sent.has('deleted/' + file));
  return { writes, deletes };
}

export function parseDoc(json: unknown): unknown {
  try {
    return JSON.parse(json as string);
  } catch (e) {
    return null;
  }
}

export function assembleDownload(main: unknown, lists: Record<(typeof CLOUD_LISTS)[number], unknown[]>): ProgressLike {
  const out: Record<string, unknown> = Object.assign({}, main || {});
  for (const k of CLOUD_LISTS) {
    out[k] = [];
    lists[k].forEach(v => {
      if (v) out[k] = (out[k] as unknown[]).concat(v);
    });
  }
  return out as ProgressLike;
}
