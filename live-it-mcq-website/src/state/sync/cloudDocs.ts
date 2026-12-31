import type { ProgressLike } from '../merge';

export const CLOUD_PUSH_DELAY_MS = 1500;
export const CLOUD_LISTS = ['results', 'writtenResults', 'practice', 'written'] as const;

/* the day document of a practice or written event; firestore.rules accepts only yyyy-mm-dd or 'unknown' */
const DAY = /^\d{4}-\d{2}-\d{2}$/;
const day = (at: unknown): string => {
  const d = String(at || '').slice(0, 10);
  return DAY.test(d) ? d : 'unknown';
};

/* a draft whose question id fits firestore.rules' drafts id gets its own document drafts/<id>, so long drafts cannot
   push users/<uid> (bookmarks, settings) past the size limit; any other key stays in users/<uid> */
export const DRAFT_ID = /^[A-Za-z0-9_-]{1,64}$/;

export function cloudDocs(data: ProgressLike): Map<string, unknown> {
  const out = new Map<string, unknown>();
  const inMain: Record<string, string> = {};
  const own: [string, string][] = [];
  Object.entries(data.drafts || {}).forEach(([id, text]) => (DRAFT_ID.test(id) ? own.push([id, text]) : (inMain[id] = text)));
  out.set('', {
    bookmarks: data.bookmarks || [], settings: data.settings || {}, drafts: inMain, course: data.course || {},
    deleted: data.deleted || [], ...(data.memo ? { memo: data.memo } : {}), ...(data.stamps ? { stamps: data.stamps } : {}),
  });
  own.forEach(([id, text]) => out.set('drafts/' + id, text));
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
  /* documents to remove: drafts/<id> of a draft removed on this device */
  drop: string[];
}

export const GONE = '\u0000gone';

export function planUpload(data: ProgressLike, sent: Map<string, unknown>): UploadPlan {
  const writes: [string, string][] = [];
  const docs = cloudDocs(data);
  for (const [path, value] of docs) {
    const json = JSON.stringify(value);
    if (sent.get(path) !== json) writes.push([path, json]);
  }
  const deletes = (data.deleted || []).filter(file => !sent.has('deleted/' + file));
  const drop: string[] = [];
  for (const [k, t] of Object.entries(data.stamps || {})) {
    const id = k.slice(2);
    if (!k.startsWith('d:') || t >= 0 || !DRAFT_ID.test(id)) continue;
    const path = 'drafts/' + id;
    if (!docs.has(path) && sent.get(path) !== GONE) drop.push(path);
  }
  return { writes, deletes, drop };
}

export function parseDoc(json: unknown): unknown {
  try {
    return JSON.parse(json as string);
  } catch (e) {
    return null;
  }
}

export function assembleDownload(main: unknown, lists: Record<(typeof CLOUD_LISTS)[number], unknown[]>, drafts: [string, unknown][] = []): ProgressLike {
  const out: Record<string, unknown> = Object.assign({}, main || {});
  const own = drafts.filter(([, text]) => typeof text === 'string');
  if (own.length) out.drafts = Object.assign({}, out.drafts && typeof out.drafts === 'object' ? out.drafts : {}, Object.fromEntries(own));
  for (const k of CLOUD_LISTS) {
    out[k] = [];
    lists[k].forEach(v => {
      if (v) out[k] = (out[k] as unknown[]).concat(v);
    });
  }
  return out as ProgressLike;
}
