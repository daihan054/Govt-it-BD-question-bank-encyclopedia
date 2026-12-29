/* Answer-sheet photos of the running v3 written exam, on this device only: IndexedDB database livemcq-photos, store
   pages, key `<runKey>|<qid>|<idx>`, one JPEG blob (already re-encoded by the AI image prep, EXIF dropped, at most
   about 600 KB) per page. Nothing here is synced or sent anywhere; the marking queue sends a page to Google's AI only
   while marking. Pages are deleted when the result is saved or the exam is cancelled (clearRun), pages of other runs are
   swept when the runner opens, and wipeAll() empties the store (on sign-out). When IndexedDB cannot be opened, the
   pages live in memory until the tab closes. Thumbnails are data: URLs: the site's CSP allows data: images, not blob:. */

export type PageWarn = 'small' | 'dark';

/* the same shape as the AI panel's Shot, so ResultCard and the red ink can show these pages */
export interface PageShot {
  key: string;
  blob: Blob;
  url: string;
  data: string;
  w: number;
  h: number;
  warn: PageWarn[];
}

interface Stored {
  k: string;
  run: string;
  q: string;
  i: number;
  blob: Blob;
  w: number;
  h: number;
  warn: PageWarn[];
}

export const DB_NAME = 'livemcq-photos';
const STORE = 'pages';
const BY_RUN = 'run';
export const MAX_RUN_PAGES = 40;
export const MAX_RUN_BYTES = 50 * 1024 * 1024;

const mem = new Map<string, Stored>();
let opening: Promise<IDBDatabase | null> | null = null;

const keyOf = (run: string, q: string, i: number) => `${run}|${q}|${i}`;

/* version: undefined = the current one; a database without our store (made by something else) is upgraded once */
function openAt(version?: number, again = true): Promise<IDBDatabase | null> {
  return new Promise<IDBDatabase | null>(resolve => {
    try {
      if (typeof indexedDB === 'undefined' || !indexedDB) return resolve(null);
      const req = version ? indexedDB.open(DB_NAME, version) : indexedDB.open(DB_NAME);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE, { keyPath: 'k' }).createIndex(BY_RUN, 'run');
      };
      req.onsuccess = () => {
        const db = req.result;
        if (db.objectStoreNames.contains(STORE)) return resolve(db);
        const next = db.version + 1;
        db.close();
        resolve(again ? openAt(next, false) : null);
      };
      req.onerror = () => resolve(null);
      req.onblocked = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

function openDb(): Promise<IDBDatabase | null> {
  if (!opening) opening = openAt();
  return opening;
}

/* false when photos only live in memory (private mode, old browser): they are lost on reload */
export const persistent = async (): Promise<boolean> => !!(await openDb());

function done(t: IDBTransaction): Promise<void> {
  return new Promise((resolve, reject) => {
    t.oncomplete = () => resolve();
    t.onerror = () => reject(t.error);
    t.onabort = () => reject(t.error);
  });
}

const request = <T,>(r: IDBRequest<T>): Promise<T> =>
  new Promise((resolve, reject) => {
    r.onsuccess = () => resolve(r.result);
    r.onerror = () => reject(r.error);
  });

async function rowsOf(run: string): Promise<Stored[]> {
  const db = await openDb();
  if (!db) return [...mem.values()].filter(s => s.run === run);
  try {
    const t = db.transaction(STORE, 'readonly');
    return (await request(t.objectStore(STORE).index(BY_RUN).getAll(run))) as Stored[];
  } catch {
    return [];
  }
}

function dataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result));
    r.onerror = () => reject(r.error);
    r.readAsDataURL(blob);
  });
}

async function toShot(s: Stored): Promise<PageShot | null> {
  try {
    const url = await dataUrl(s.blob);
    if (!url.startsWith('data:image/')) return null;
    return { key: s.k, blob: s.blob, url, data: url.slice(url.indexOf(',') + 1), w: s.w, h: s.h, warn: s.warn || [] };
  } catch {
    return null;
  }
}

/* every page of a run, per question, in page order */
export async function loadPages(run: string): Promise<Record<string, PageShot[]>> {
  const rows = (await rowsOf(run)).sort((a, b) => (a.q === b.q ? a.i - b.i : a.q < b.q ? -1 : 1));
  const out: Record<string, PageShot[]> = Object.create(null);
  for (const r of rows) {
    const shot = await toShot(r);
    if (shot) (out[r.q] || (out[r.q] = [])).push(shot);
  }
  return out;
}

/* a question's pages, replacing the ones it had */
export async function savePages(run: string, q: string, shots: PageShot[]): Promise<void> {
  const rows: Stored[] = shots.map((s, i) => ({ k: keyOf(run, q, i), run, q, i, blob: s.blob, w: s.w, h: s.h, warn: s.warn }));
  const db = await openDb();
  if (!db) {
    for (const [k, s] of mem) if (s.run === run && s.q === q) mem.delete(k);
    rows.forEach(r => mem.set(r.k, r));
    return;
  }
  const old = (await rowsOf(run)).filter(s => s.q === q);
  const t = db.transaction(STORE, 'readwrite');
  const st = t.objectStore(STORE);
  old.forEach(s => st.delete(s.k));
  rows.forEach(r => st.put(r));
  await done(t);
}

async function deleteWhere(test: (s: Stored) => boolean): Promise<void> {
  for (const [k, s] of mem) if (test(s)) mem.delete(k);
  const db = await openDb();
  if (!db) return;
  const t = db.transaction(STORE, 'readwrite');
  const cur = t.objectStore(STORE).openCursor();
  cur.onsuccess = () => {
    const c = cur.result;
    if (!c) return;
    if (test(c.value as Stored)) c.delete();
    c.continue();
  };
  await done(t);
}

/* after the result is saved or the exam is cancelled */
export const clearRun = (run: string): Promise<void> => deleteWhere(s => s.run === run).catch(() => {});

/* pages of any run but the running exam's (an exam finished elsewhere, a crash) */
export const sweep = (keep: string | null): Promise<void> => deleteWhere(s => s.run !== keep).catch(() => {});

/* every page of every run, e.g. on sign-out */
export const wipeAll = (): Promise<void> => deleteWhere(() => true).catch(() => {});

/* how many more pages a question may take: per question, per run, and the run's byte budget */
export function room(all: Record<string, { blob: { size: number } }[]>, q: string, maxPages: number): { n: number; why: string } {
  const lists = Object.values(all);
  const pages = lists.reduce((a, l) => a + l.length, 0);
  const bytes = lists.reduce((a, l) => a + l.reduce((b, s) => b + s.blob.size, 0), 0);
  const mine = (all[q] || []).length;
  if (mine >= maxPages) return { n: 0, why: `You can add at most ${maxPages} pages to one question.` };
  if (pages >= MAX_RUN_PAGES) return { n: 0, why: `This exam already has ${MAX_RUN_PAGES} pages — no more can be added.` };
  if (bytes >= MAX_RUN_BYTES) return { n: 0, why: 'The photos of this exam are too large in total — no more can be added.' };
  return { n: Math.min(maxPages - mine, MAX_RUN_PAGES - pages), why: '' };
}
