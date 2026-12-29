/*
 * Course lock: the class videos are shown only to users the site owner approved.
 * Video ids never ship in the bundle; they live in Firestore private/courseVideos, readable only by approved users and the admin.
 * Firestore: courseRequests/{uid} {name, email, at}, courseAccess/{uid} {at}, private/courseVideos {json, at}.
 * Local mode (serve.py): the list comes from the gitignored course-videos.local.json through GET /api/course-videos.
 */
import { useEffect } from 'react';
import { create } from 'zustand';
import { firebaseHandles } from '../../state/sync/firebase';
import { ADMIN_UID } from '../../state/sync/firebaseConfig';
import { useSyncStatus } from '../../state/useSync';

/** The class videos: Google Drive file ids keyed by lesson.v (class number), or a VIDEO_BASE folder of mp4 files */
export interface CourseVideos {
  VIDEO_BASE: string;
  DRIVE: Record<number, string>;
}

export type CourseStatus = 'loading' | 'signed-out' | 'none' | 'requested' | 'granted';

export interface CourseAccess {
  status: CourseStatus;
  /** set only when status is 'granted' and the video list loaded */
  videos: CourseVideos | null;
  isAdmin: boolean;
  /** true in the local serve.py app, where there is no sign-in and no request button */
  local?: boolean;
  /** the signed-in user's own uid (shown on the admin page while ADMIN_UID is empty) */
  uid?: string;
}

export interface CourseRequest {
  uid: string;
  name: string;
  email: string;
  at: number;
  granted: boolean;
}

export const NO_ACCESS: CourseAccess = { status: 'loading', videos: null, isAdmin: false };

/** Hosts where window.__LIVEMCQ_COURSE_FAKE__ is honoured; the same list as the AI client's FAKE_HOSTS */
export const COURSE_FAKE_HOSTS: readonly string[] = ['localhost', '127.0.0.1', 'livemcq.test'];

/** Test fake that replaces Firebase and the local server (smoke tests) */
export interface CourseFake {
  status?: CourseStatus;
  videos?: unknown;
  isAdmin?: boolean;
  local?: boolean;
  uid?: string;
  requests?: CourseRequest[];
  /** every write the client makes is pushed here, e.g. 'grant:u1' */
  calls?: string[];
}

export const MAX_VIDEOS_JSON = 20000;
export const MAX_CLASS = 500;
const DRIVE_ID = /^[A-Za-z0-9_-]{10,80}$/;
const CLASS_KEY = /^[1-9][0-9]{0,2}$/;
const UID = /^[A-Za-z0-9_-]{1,128}$/;
const TOP_KEYS = ['VIDEO_BASE', 'DRIVE'];
/* keys of an older list that are accepted and dropped: YT_IDS held YouTube ids before the videos moved to Drive only */
const OLD_KEYS = ['YT_IDS'];

export type ParsedVideos = { ok: true; videos: CourseVideos; count: number } | { ok: false; error: string };

const plain = (v: unknown): v is Record<string, unknown> =>
  !!v && typeof v === 'object' && !Array.isArray(v) && Object.getPrototypeOf(v) === Object.prototype;

function validBase(v: string): boolean {
  if (v === '') return true;
  if (v.length > 200 || !v.endsWith('/') || /[\s"'<>\\`]/.test(v)) return false;
  try {
    const u = new URL(v);
    return u.protocol === 'https:' && !u.username && !u.password && !!u.hostname;
  } catch {
    return false;
  }
}

function idMap(raw: unknown, name: string, pattern: RegExp): Record<number, string> | string {
  if (raw === undefined) return {};
  if (!plain(raw)) return `${name} must be an object`;
  const out: Record<number, string> = {};
  for (const [k, v] of Object.entries(raw)) {
    if (!CLASS_KEY.test(k) || Number(k) > MAX_CLASS) return `${name}: bad class number "${k.slice(0, 20)}"`;
    if (typeof v !== 'string' || !pattern.test(v)) return `${name}[${k}]: bad id`;
    out[Number(k)] = v;
  }
  return out;
}

/** Strict check of a video list (an object or its JSON text); only well-formed ids pass, an old YT_IDS key is dropped */
export function parseCourseVideos(raw: unknown): ParsedVideos {
  let v = raw;
  if (typeof v === 'string') {
    if (v.length > MAX_VIDEOS_JSON) return { ok: false, error: `too long (over ${MAX_VIDEOS_JSON} characters)` };
    try {
      v = JSON.parse(v);
    } catch {
      return { ok: false, error: 'not valid JSON' };
    }
  }
  if (!plain(v)) return { ok: false, error: 'must be a JSON object' };
  const extra = Object.keys(v).find(k => !TOP_KEYS.includes(k) && !OLD_KEYS.includes(k));
  if (extra !== undefined) return { ok: false, error: `unknown key "${extra.slice(0, 20)}"` };
  const base = v.VIDEO_BASE === undefined ? '' : v.VIDEO_BASE;
  if (typeof base !== 'string' || !validBase(base)) return { ok: false, error: "VIDEO_BASE must be '' or an https URL ending in '/'" };
  const drive = idMap(v.DRIVE, 'DRIVE', DRIVE_ID);
  if (typeof drive === 'string') return { ok: false, error: drive };
  const videos: CourseVideos = { VIDEO_BASE: base, DRIVE: drive };
  if (JSON.stringify(videos).length > MAX_VIDEOS_JSON) return { ok: false, error: `too long (over ${MAX_VIDEOS_JSON} characters)` };
  return { ok: true, videos, count: Object.keys(drive).length };
}

/** private/courseVideos {json, at} -> the list, or null when missing or malformed */
export function videosFromDoc(doc: Record<string, unknown> | null): CourseVideos | null {
  if (!doc || typeof doc.json !== 'string') return null;
  const p = parseCourseVideos(doc.json);
  return p.ok ? p.videos : null;
}

/** Fields of courseRequests/{uid} other than the server time `at` */
export function requestDoc(name: string, email: string): { name: string; email: string } {
  return { name: Array.from(name || '').slice(0, 100).join(''), email: Array.from(email || '').slice(0, 200).join('') };
}

/** Admin only when ADMIN_UID is set and matches; empty ADMIN_UID means nobody is admin */
export function isAdminUid(uid: string | null | undefined, adminUid: string = ADMIN_UID): boolean {
  return !!adminUid && !!uid && uid === adminUid;
}

/** The test fake, only on a test host */
export function activeCourseFake(host: string, raw: unknown): CourseFake | null {
  if (!COURSE_FAKE_HOSTS.includes(host) || !raw || typeof raw !== 'object') return null;
  return raw as CourseFake;
}

const millis = (v: unknown): number => {
  if (typeof v === 'number' && Number.isFinite(v)) return v;
  const t = v as { toMillis?: () => number } | null;
  return t && typeof t.toMillis === 'function' ? t.toMillis() : 0;
};

const str = (v: unknown, max: number): string => (typeof v === 'string' ? v.slice(0, max) : '');

export interface DocRow {
  id: string;
  data: Record<string, unknown>;
}

/** courseRequests and courseAccess rows -> one row per user, newest first; a granted user without a request is listed too */
export function mergeRequests(requests: DocRow[], access: DocRow[]): CourseRequest[] {
  const granted = new Map(access.map(a => [a.id, millis(a.data.at)]));
  const out: CourseRequest[] = requests.map(r => ({
    uid: r.id,
    name: str(r.data.name, 100),
    email: str(r.data.email, 200),
    at: millis(r.data.at),
    granted: granted.has(r.id),
  }));
  const asked = new Set(requests.map(r => r.id));
  for (const [uid, at] of granted) if (!asked.has(uid)) out.push({ uid, name: '', email: '', at, granted: true });
  return out.sort((a, b) => b.at - a.at);
}

export interface CourseUser {
  uid: string;
  name: string;
  email: string;
}

/** What the course client needs from Firebase and serve.py; injected so the logic can be tested without them */
export interface CourseBackend {
  user(): Promise<CourseUser | null>;
  get(path: string[]): Promise<Record<string, unknown> | null>;
  /** writes data plus `at` = server time */
  set(path: string[], data: Record<string, unknown>): Promise<void>;
  remove(path: string[]): Promise<void>;
  list(collection: string): Promise<DocRow[]>;
  /** GET /api/course-videos of serve.py: the parsed body, or null on 404 */
  localVideos(): Promise<unknown>;
}

export interface CourseDeps {
  host(): string;
  rawFake(): unknown;
  mode(): 'static' | 'local' | null;
  adminUid: string;
  backend(): CourseBackend;
  log(what: string, e: unknown): void;
}

export function createCourseClient(d: CourseDeps, set: (s: CourseAccess) => void, get: () => CourseAccess) {
  let seq = 0;
  const fake = () => activeCourseFake(d.host(), d.rawFake());

  function fromFake(f: CourseFake): CourseAccess {
    const status = f.status || 'none';
    const p = status === 'granted' && f.videos !== undefined ? parseCourseVideos(f.videos) : null;
    return { status, videos: p && p.ok ? p.videos : null, isAdmin: !!f.isAdmin, local: !!f.local, uid: f.uid || 'fake' };
  }

  const put = (s: CourseAccess) => {
    seq++;
    set(s);
  };

  async function refresh(): Promise<void> {
    const my = ++seq;
    const apply = (s: CourseAccess) => {
      if (my === seq) set(s);
    };
    const f = fake();
    if (f) return apply(fromFake(f));
    const mode = d.mode();
    if (!mode) return apply(NO_ACCESS);
    if (mode === 'local') {
      const local = { videos: null, isAdmin: false, local: true };
      try {
        const raw = await d.backend().localVideos();
        const p = raw == null ? null : parseCourseVideos(raw);
        if (p && !p.ok) d.log('course videos', p.error);
        return apply(p && p.ok ? { ...local, status: 'granted', videos: p.videos } : { ...local, status: 'none' });
      } catch (e) {
        d.log('course videos', e);
        return apply({ ...local, status: 'none' });
      }
    }
    let user: CourseUser | null = null;
    try {
      const b = d.backend();
      user = await b.user();
      if (!user) return apply({ status: 'signed-out', videos: null, isAdmin: false });
      const base = { videos: null, isAdmin: isAdminUid(user.uid, d.adminUid), uid: user.uid };
      const granted = base.isAdmin || !!(await b.get(['courseAccess', user.uid]));
      if (!granted) {
        const asked = await b.get(['courseRequests', user.uid]);
        return apply({ ...base, status: asked ? 'requested' : 'none' });
      }
      apply({ ...base, status: 'granted', videos: videosFromDoc(await b.get(['private', 'courseVideos'])) });
    } catch (e) {
      d.log('course access', e);
      apply(user ? { status: 'none', videos: null, isAdmin: isAdminUid(user.uid, d.adminUid), uid: user.uid } : { status: 'none', videos: null, isAdmin: false });
    }
  }

  async function signedInUser(): Promise<CourseUser> {
    if (d.mode() !== 'static') throw new Error('sign-in is off in the local app');
    const user = await d.backend().user();
    if (!user) throw new Error('signed out');
    return user;
  }

  async function admin(): Promise<CourseBackend> {
    const user = await signedInUser();
    if (!isAdminUid(user.uid, d.adminUid)) throw new Error('not admin');
    return d.backend();
  }

  const checkUid = (uid: string) => {
    if (typeof uid !== 'string' || !UID.test(uid)) throw new Error('bad uid');
  };

  async function request(): Promise<void> {
    const f = fake();
    if (f) {
      f.calls?.push('request');
      f.status = 'requested';
      return put(fromFake(f));
    }
    const user = await signedInUser();
    if (!user.email || Array.from(user.email).length > 200) throw new Error('the Google account has no usable email');
    await d.backend().set(['courseRequests', user.uid], requestDoc(user.name, user.email));
    const s = get();
    put({ ...s, status: s.status === 'granted' ? 'granted' : 'requested' });
  }

  async function cancel(): Promise<void> {
    const f = fake();
    if (f) {
      f.calls?.push('cancel');
      f.status = 'none';
      return put(fromFake(f));
    }
    const user = await signedInUser();
    await d.backend().remove(['courseRequests', user.uid]);
    const s = get();
    put({ ...s, status: s.status === 'granted' ? 'granted' : 'none' });
  }

  async function listRequests(): Promise<CourseRequest[]> {
    const f = fake();
    if (f) {
      if (!f.isAdmin) throw new Error('not admin');
      return [...(f.requests || [])].sort((a, b) => b.at - a.at);
    }
    const b = await admin();
    const [requests, access] = await Promise.all([b.list('courseRequests'), b.list('courseAccess')]);
    return mergeRequests(requests, access);
  }

  async function setGranted(uid: string, granted: boolean): Promise<void> {
    checkUid(uid);
    const f = fake();
    if (f) {
      if (!f.isAdmin) throw new Error('not admin');
      f.calls?.push((granted ? 'grant:' : 'revoke:') + uid);
      const row = (f.requests || []).find(r => r.uid === uid);
      if (row) row.granted = granted;
      return;
    }
    const b = await admin();
    if (granted) await b.set(['courseAccess', uid], {});
    else await b.remove(['courseAccess', uid]);
  }

  async function reject(uid: string): Promise<void> {
    checkUid(uid);
    const f = fake();
    if (f) {
      if (!f.isAdmin) throw new Error('not admin');
      f.calls?.push('reject:' + uid);
      f.requests = (f.requests || []).filter(r => r.uid !== uid);
      return;
    }
    const b = await admin();
    await b.remove(['courseAccess', uid]);
    await b.remove(['courseRequests', uid]);
  }

  async function saveVideos(v: CourseVideos | string): Promise<number> {
    const p = parseCourseVideos(v);
    if (!p.ok) throw new Error(p.error);
    const f = fake();
    if (f) {
      if (!f.isAdmin) throw new Error('not admin');
      f.calls?.push('save:' + p.count);
      f.videos = p.videos;
    } else {
      const b = await admin();
      await b.set(['private', 'courseVideos'], { json: JSON.stringify(p.videos) });
    }
    const s = get();
    if (s.status === 'granted') put({ ...s, videos: p.videos });
    return p.count;
  }

  return { refresh, request, cancel, listRequests, setGranted, reject, saveVideos };
}

const path = (h: Awaited<ReturnType<typeof firebaseHandles>>, p: string[]) => h.F.doc(h.db, p[0], ...p.slice(1));

function firebaseBackend(): CourseBackend {
  return {
    async user() {
      const h = await firebaseHandles();
      await h.auth.authStateReady();
      const u = h.auth.currentUser;
      return u ? { uid: u.uid, name: u.displayName || '', email: u.email || '' } : null;
    },
    async get(p) {
      const h = await firebaseHandles();
      const snap = await h.F.getDoc(path(h, p));
      return snap.exists() ? (snap.data() as Record<string, unknown>) : null;
    },
    async set(p, data) {
      const h = await firebaseHandles();
      await h.F.setDoc(path(h, p), { ...data, at: h.F.serverTimestamp() });
    },
    async remove(p) {
      const h = await firebaseHandles();
      await h.F.deleteDoc(path(h, p));
    },
    async list(name) {
      const h = await firebaseHandles();
      const snap = await h.F.getDocs(h.F.collection(h.db, name));
      const out: DocRow[] = [];
      snap.forEach(doc => {
        out.push({ id: doc.id, data: doc.data() as Record<string, unknown> });
      });
      return out;
    },
    async localVideos() {
      const r = await fetch('/api/course-videos', { cache: 'no-store' });
      if (r.status === 404) return null;
      if (!r.ok) throw new Error(String(r.status));
      return r.json();
    },
  };
}

const useCourseStore = create<CourseAccess>(() => NO_ACCESS);

let backend: CourseBackend | null = null;

const client = createCourseClient(
  {
    host: () => (typeof location === 'undefined' ? '' : location.hostname),
    rawFake: () => (typeof window === 'undefined' ? undefined : (window as unknown as { __LIVEMCQ_COURSE_FAKE__?: unknown }).__LIVEMCQ_COURSE_FAKE__),
    mode: () => useSyncStatus.getState().mode,
    adminUid: ADMIN_UID,
    backend: () => backend || (backend = firebaseBackend()),
    log: (what, e) => console.error(what, e),
  },
  s => useCourseStore.setState(s, true),
  () => useCourseStore.getState(),
);

let watching = false;

function watch(): Promise<void> | null {
  if (watching) return null;
  watching = true;
  useSyncStatus.subscribe((s, prev) => {
    if (s.mode !== prev.mode || s.account.signedIn !== prev.account.signedIn || s.account.email !== prev.account.email) void client.refresh();
  });
  return client.refresh();
}

/** Course access of the current user; the video list is kept in memory only */
export function useCourseAccess(): CourseAccess {
  useEffect(() => {
    void watch();
  }, []);
  return useCourseStore();
}

/** Read the access state again (e.g. after the owner approved a request) */
export function refreshCourseAccess(): Promise<void> {
  return watch() || client.refresh();
}

/** courseRequests/{uid} = {name, email, at} for the signed-in user */
export function requestCourseAccess(): Promise<void> {
  return client.request();
}

export function cancelCourseRequest(): Promise<void> {
  return client.cancel();
}

/** Admin only: every request and every approved user, newest first */
export function listCourseRequests(): Promise<CourseRequest[]> {
  return client.listRequests();
}

export function grantCourse(uid: string): Promise<void> {
  return client.setGranted(uid, true);
}

export function revokeCourse(uid: string): Promise<void> {
  return client.setGranted(uid, false);
}

/** Admin only: removes the user's request and access */
export function rejectCourseRequest(uid: string): Promise<void> {
  return client.reject(uid);
}

/** Admin only: validates (parseCourseVideos), then writes private/courseVideos = {json, at} */
export async function saveCourseVideos(videos: CourseVideos | string): Promise<void> {
  await client.saveVideos(videos);
}
