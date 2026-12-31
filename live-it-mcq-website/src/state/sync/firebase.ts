import type { Progress } from '../types';
import { assembleDownload, CLOUD_LISTS, CLOUD_PUSH_DELAY_MS, GONE, parseDoc, planUpload } from './cloudDocs';
import { FIREBASE_CONFIG, RECAPTCHA_SITE_KEY } from './firebaseConfig';
import type { Account, LoadedProgress, SyncProvider } from './types';

type AppMod = typeof import('firebase/app');
type AuthMod = typeof import('firebase/auth');
type StoreMod = typeof import('firebase/firestore');
type AiMod = typeof import('firebase/ai');
type Auth = ReturnType<AuthMod['getAuth']>;
type Db = ReturnType<StoreMod['getFirestore']>;

/** The one initialised Firebase app with the Auth and Firestore instances that sync uses */
export interface FirebaseHandles {
  app: ReturnType<AppMod['getApp']>;
  A: AuthMod;
  F: StoreMod;
  auth: Auth;
  db: Db;
}

/** FirebaseHandles plus firebase/ai, with App Check started when the site has a reCAPTCHA key */
export interface FirebaseAiHandles extends FirebaseHandles {
  ai: AiMod;
  appCheck: boolean;
}

type Sdk = FirebaseHandles;
type Loaded = FirebaseHandles & { mods: typeof import('./firebaseSdk') };

let core: Promise<Loaded> | null = null;
let aiSdk: Promise<FirebaseAiHandles> | null = null;

/*
 * firebase/ai and firebase/app-check sit in the same lazy chunk as app/auth/firestore on purpose: Metro's legacy
 * chunking moves a module shared by two lazy chunks (here @firebase/app) into __common, which index.html loads.
 * Their module code is inert; App Check and the AI service start only in firebaseAiHandles().
 */
function load(config: Record<string, string>): Promise<Loaded> {
  return (
    core ||
    (core = import('./firebaseSdk').then(
      mods => {
        const { app, A, F } = mods;
        const fb = app.getApps().length ? app.getApp() : app.initializeApp(config);
        return { app: fb, A, F, auth: A.getAuth(fb), db: F.getFirestore(fb), mods };
      },
      e => {
        core = null;
        throw e;
      },
    ))
  );
}

/** Loads the Firebase SDK chunk once per page; sync and AI grading share it */
export function firebaseHandles(config: Record<string, string> = FIREBASE_CONFIG): Promise<FirebaseHandles> {
  return load(config).then(({ app, A, F, auth, db }) => ({ app, A, F, auth, db }));
}

/** Starts App Check (only with a site key) and hands out firebase/ai, on first AI use only */
export function firebaseAiHandles(siteKey: string = RECAPTCHA_SITE_KEY): Promise<FirebaseAiHandles> {
  return (
    aiSdk ||
    (aiSdk = load(FIREBASE_CONFIG).then(
      ({ mods, app, A, F, auth, db }) => {
        if (siteKey) {
          mods.appCheck.initializeAppCheck(app, { provider: new mods.appCheck.ReCaptchaEnterpriseProvider(siteKey), isTokenAutoRefreshEnabled: false });
        }
        return { app, A, F, auth, db, ai: mods.ai, appCheck: !!siteKey };
      },
      e => {
        aiSdk = null;
        throw e;
      },
    ))
  );
}

/* Nothing is uploaded for an account until its cloud copy was read: an upload before that (a save made while the
   download runs, or after it failed) would overwrite users/<uid> and the day logs with this browser's copy alone, and
   drop what other devices had saved there. The merged copy goes up in flush() once the download is merged in. */
export function createFirebaseProvider(config: Record<string, string> = FIREBASE_CONFIG, handles: () => Promise<Sdk> = () => firebaseHandles(config)): SyncProvider {
  let uid: string | null = null;
  let loaded: string | null = null;
  let sent = new Map<string, unknown>();
  let timer: ReturnType<typeof setTimeout> | null = null;
  let account: Account = { signedIn: false };
  let watching = false;
  /* the cards list could not be read because firestore.rules predates it: no cards/* is read or written this session */
  let noCards = false;
  const listeners = new Set<(a: Account) => void>();

  const init = handles;

  const ref = (s: Sdk, path: string) => (path ? s.F.doc(s.db, 'users', uid as string, ...path.split('/')) : s.F.doc(s.db, 'users', uid as string));

  async function upload(data: Progress): Promise<void> {
    if (!uid || loaded !== uid) return;
    const s = await init();
    const plan = planUpload(data, sent);
    const writes = noCards ? plan.writes.filter(([path]) => !path.startsWith('cards/')) : plan.writes;
    const { deletes, drop } = plan;
    const jobs: Promise<unknown>[] = writes.map(([path, json]) =>
      s.F.setDoc(ref(s, path), { json, at: s.F.serverTimestamp() }).then(() => sent.set(path, json)),
    );
    for (const path of drop) jobs.push(s.F.deleteDoc(ref(s, path)).then(() => sent.set(path, GONE)));
    for (const file of deletes) {
      jobs.push(Promise.all(['results/', 'writtenResults/'].map(k => s.F.deleteDoc(ref(s, k + file)))).then(() => sent.set('deleted/' + file, true)));
    }
    await Promise.all(jobs);
  }

  async function download(): Promise<LoadedProgress> {
    const s = await init();
    const who = uid;
    const parse = (d: { data(): unknown }) => parseDoc((d.data() as { json?: string } | undefined)?.json);
    const main = await s.F.getDoc(ref(s, ''));
    const lists = { results: [], writtenResults: [], practice: [], written: [] } as Record<(typeof CLOUD_LISTS)[number], unknown[]>;
    for (const k of CLOUD_LISTS) {
      const snap = await s.F.getDocs(s.F.collection(s.db, 'users', uid as string, k));
      snap.forEach(d => {
        lists[k].push(parse(d));
      });
    }
    const drafts: [string, unknown][] = [];
    (await s.F.getDocs(s.F.collection(s.db, 'users', uid as string, 'drafts'))).forEach(d => {
      drafts.push([(d as unknown as { id: string }).id, parse(d)]);
    });
    const cards: unknown[] = [];
    try {
      (await s.F.getDocs(s.F.collection(s.db, 'users', uid as string, 'cards'))).forEach(d => {
        cards.push(parse(d));
      });
      noCards = false;
    } catch (e) {
      /* only a refused read is skipped: after any other failure the cloud shards would be overwritten unread */
      if ((e as { code?: string }).code !== 'permission-denied') throw e;
      noCards = true;
    }
    const out = assembleDownload(main.exists() ? parse(main) : {}, lists, drafts, cards);
    if (who && uid === who) loaded = who;
    return out;
  }

  const notify = () => listeners.forEach(cb => cb(account));

  async function watch(): Promise<void> {
    if (watching) return;
    watching = true;
    const s = await init();
    s.A.onAuthStateChanged(s.auth, user => {
      uid = user ? user.uid : null;
      loaded = null;
      sent = new Map();
      account = user
        ? { signedIn: true, name: user.displayName || '', email: user.email || '', photo: user.photoURL || '' }
        : { signedIn: false };
      notify();
    });
  }

  return {
    kind: 'firebase',
    get account() {
      return account;
    },
    load: download,
    save(_change, full) {
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => upload(full).catch(e => console.error('cloud save', e)), CLOUD_PUSH_DELAY_MS);
      return Promise.resolve();
    },
    flush(full) {
      if (timer) clearTimeout(timer);
      timer = null;
      return upload(full);
    },
    deleteResults(_files, _written, full) {
      return this.save(null, full) as Promise<void>;
    },
    onAuthChange(cb) {
      listeners.add(cb);
      watch().catch(e => console.error('cloud', e));
      return () => {
        listeners.delete(cb);
      };
    },
    async signIn() {
      const s = await init();
      const provider = new s.A.GoogleAuthProvider();
      try {
        await s.A.signInWithPopup(s.auth, provider);
      } catch (e) {
        if (/popup/.test((e as { code?: string }).code || '')) return s.A.signInWithRedirect(s.auth, provider);
        throw e;
      }
    },
    async signOut() {
      const s = await init();
      await s.A.signOut(s.auth);
    },
  };
}
