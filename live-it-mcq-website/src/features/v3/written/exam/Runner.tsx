import { useRouter, type Href } from 'expo-router';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Platform } from 'react-native';
import { Page } from '@/components/Page';
import { SkeletonCard } from '@/components/Skeleton';
import type { AiConfig } from '@/lib/aiTypes';
import { cancelExit, V3_HOME } from '@/lib/v3paths';
import { finishWritten } from '@/lib/written';
import { dropRun, enqueue, finalRows, itemOf, loadRun, runKeyOf, saveRun, unmarked, withPages, type WRun } from '@/lib/wqueue';
import { ask, tell } from '@/state/dialog';
import { dropWRunning, wRunning } from '@/state/session';
import { progressStore, useProgress } from '@/state/store';
import type { RunningWritten } from '@/state/types';
import { useAccount } from '@/state/useSync';
import { useWrittenByIds } from '@/features/written/data';
import { useAiModule, type AiMod } from './aiModule';
import { Mark } from './Mark';
import type { Gate } from './Notes';
import { Paper } from './Paper';
import { clearRun, loadPages, MAX_RUN_BYTES, persistent, room, savePages, sweep, type PageShot } from './photoStore';
import { Upload } from './Upload';
import { useQueue } from './useQueue';

const DEFAULT_PAGES = 4;

/* /v3/written/exam: the running written exam, in three phases. paper: the questions and the timer, the student writes
   on paper and may photograph each answer; upload: no timer, every answer's photos; mark: the photos go to the AI one
   question at a time, the student can mark any answer themselves, then the result is saved. */
export function WExamRunner() {
  const router = useRouter();
  const [S] = useState(() => wRunning());
  useEffect(() => {
    if (S) return;
    dropRun();
    sweep(null);
    router.replace(V3_HOME as Href);
  }, [S, router]);
  if (!S) return <Page />;
  return <Runner S={S} />;
}

function useGate(ai: AiMod | null): { gate: Gate; config: AiConfig | null } {
  const account = useAccount();
  const local = useProgress(s => s.mode) === 'local';
  const signedIn = ai ? ai.aiSignedIn(account) : false;
  const [cfg, setCfg] = useState<{ gate: Gate; config: AiConfig | null }>({ gate: 'loading', config: null });
  useEffect(() => {
    if (!ai || !signedIn || local) return;
    let live = true;
    setCfg({ gate: 'loading', config: null });
    ai.getAiConfig().then(c => live && setCfg({ gate: c.enabled ? 'ready' : 'off', config: c }), () => live && setCfg({ gate: 'failed', config: null }));
    return () => { live = false; };
  }, [ai, signedIn, local]);
  if (Platform.OS !== 'web') return { gate: 'noweb', config: null };
  if (local) return { gate: 'local', config: null };
  if (!ai) return { gate: 'loading', config: null };
  if (!signedIn) return { gate: 'signedout', config: null };
  return cfg;
}

function Runner({ S }: { S: RunningWritten }) {
  const router = useRouter();
  const key = runKeyOf(S);
  const qs = useWrittenByIds(S.ids);
  const order = useMemo(() => (qs ? qs.map(q => q.id) : S.ids), [qs, S.ids]);
  const { ai } = useAiModule();
  const { gate, config } = useGate(ai);
  const consent = useProgress(s => !!s.settings.aiConsent);

  const [run, setRunState] = useState<WRun>(() => loadRun(key, S.ids, S.marks));
  const runRef = useRef(run);
  const closed = useRef(false);
  const setRun = useCallback((f: (r: WRun) => WRun) => {
    const next = f(runRef.current);
    if (next === runRef.current) return;
    runRef.current = next;
    if (!closed.current) saveRun(next);
    setRunState(next);
  }, []);

  const [shots, setShotsState] = useState<Record<string, PageShot[]>>({});
  const shotsRef = useRef(shots);
  const [photosReady, setPhotosReady] = useState(false);
  const [memOnly, setMemOnly] = useState(false);
  const [busy, setBusy] = useState<string | null>(null);
  const [errs, setErrs] = useState<Record<string, string | null>>({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let live = true;
    (async () => {
      await sweep(key);
      const keeps = await persistent();
      const got = await loadPages(key);
      if (!live) return;
      setMemOnly(!keeps);
      shotsRef.current = got;
      setShotsState(got);
      setRun(r => {
        let out = r;
        for (const id of S.ids) {
          const n = (got[id] || []).length;
          if (itemOf(out, id).pages !== n && (n || out.items[id])) out = withPages(out, id, n);
        }
        return out;
      });
      setPhotosReady(true);
    })();
    return () => { live = false; };
  }, [key, S.ids, setRun]);

  const maxPages = Math.max(1, Math.min(ai?.MAX_PAGES ?? DEFAULT_PAGES, config?.maxPages || ai?.MAX_PAGES || DEFAULT_PAGES));
  const setErr = (q: string, e: string | null) => setErrs(x => ({ ...x, [q]: e }));

  const putShots = async (q: string, list: PageShot[]) => {
    const next = { ...shotsRef.current, [q]: list };
    shotsRef.current = next;
    setShotsState(next);
    setRun(r => withPages(r, q, list.length));
    try {
      await savePages(key, q, list);
    } catch {
      setErr(q, 'Could not keep this photo on the device — it stays only until you close the page.');
    }
  };

  const slot = {
    ready: !!ai && photosReady,
    busy,
    errs,
    maxPages,
    shots,
    async add(q: string, files: File[]) {
      if (!ai || busy || closed.current) return;
      const { n, why } = room(shotsRef.current, q, maxPages);
      if (!n) return setErr(q, why);
      setBusy(q);
      setErr(q, null);
      let bytes = Object.values(shotsRef.current).reduce((a, l) => a + l.reduce((b, s) => b + s.blob.size, 0), 0);
      const got: PageShot[] = [];
      let bad: string | null = null;
      for (const f of files.slice(0, n)) {
        try {
          const s = await ai.prepare(f);
          if (bytes + s.blob.size > MAX_RUN_BYTES) {
            bad = 'The photos of this exam are too large in total — no more can be added.';
            break;
          }
          bytes += s.blob.size;
          got.push(s);
        } catch (e) {
          bad = ai.errorText(e, config);
        }
      }
      if (got.length) await putShots(q, [...(shotsRef.current[q] || []), ...got]);
      setBusy(null);
      if (bad) setErr(q, bad);
      else if (files.length > n) setErr(q, `Only ${n} more page${n === 1 ? '' : 's'} fit — took the first ${n}.`);
    },
    async rotate(q: string, k: number) {
      const old = shotsRef.current[q]?.[k];
      if (!ai || !old || busy) return;
      setBusy(q);
      try {
        const fresh = await ai.rotate(old);
        await putShots(q, (shotsRef.current[q] || []).map(s => (s.key === old.key ? fresh : s)));
      } catch (e) {
        setErr(q, ai.errorText(e, config));
      } finally {
        setBusy(null);
      }
    },
    remove(q: string, k: number) {
      if (busy) return;
      setErr(q, null);
      putShots(q, (shotsRef.current[q] || []).filter((_, j) => j !== k));
    },
  };

  const enabled = run.phase === 'mark' && photosReady && gate === 'ready' && consent && !saving;
  const queue = useQueue({ S, qs, order, ai, config, enabled }, runRef, setRun, shotsRef);

  const used = run.submittedAt
    ? Math.round(Math.max(0, Math.min(S.minutes * 60, (run.submittedAt - S.startedAt) / 1000)))
    : Math.round(Math.max(0, Math.min(S.minutes * 60, (Date.now() - S.startedAt) / 1000)));

  const submit = async (auto: boolean) => {
    if (!auto) {
      const yes = await ask({ title: 'Submit your paper?', message: 'The timer stops. Then photograph your answers and let AI mark them.', ok: 'Submit', cancel: 'Keep writing' });
      if (!yes) return;
    }
    setRun(r => (r.phase === 'paper' ? { ...r, phase: 'upload', submittedAt: auto ? S.startedAt + S.minutes * 60_000 : Date.now() } : r));
  };
  const finish = () => setRun(r => enqueue({ ...r, phase: 'mark' }, order));

  const leave = async () => {
    closed.current = true;
    queue.stop();
    dropWRunning();
    dropRun();
    await clearRun(key);
  };

  const cancel = async () => {
    const yes = await ask({ title: 'Cancel this exam?', message: 'Nothing will be saved.', ok: 'Cancel exam', cancel: 'Keep going', danger: true });
    if (!yes) return;
    await leave();
    router.replace(cancelExit('written', 'v3', null, S.id) as Href);
  };

  const save = async () => {
    if (!qs || saving) return;
    const left = unmarked(order, runRef.current.items);
    if (left || queue.sending) {
      const n = Math.max(left, queue.sending ? 1 : 0);
      const yes = await ask({
        title: 'Save the result now?',
        message: `${n} answer${n === 1 ? ' has' : 's have'} a photo but no marks yet — ${n === 1 ? 'it counts' : 'they count'} as 0.`,
        ok: 'Save result', cancel: 'Keep marking',
      });
      if (!yes) return;
    }
    queue.stop();
    setSaving(true);
    const { got, grades, summaries, graded } = finalRows(order, runRef.current.items);
    const res = finishWritten(S, qs, got, grades, used, undefined, summaries);
    const store = progressStore.getState();
    let file: string;
    try {
      file = await store.saveWrittenResult(res);
    } catch {
      setSaving(false);
      await tell({ title: 'Not saved', message: 'Could not save the result. Your photos and marks are kept — please try again.' });
      return;
    }
    qs.forEach((q, i) => {
      if (!graded[i]) return;
      const summary = summaries[i];
      if (summary) store.gradeWritten(q.id, grades[i] || 'no', S.id, summary);
      else store.gradeWritten(q.id, grades[i] || 'no', S.id);
    });
    await leave();
    router.replace(`/wresult/${encodeURIComponent(file)}` as Href);
  };

  if (!qs) return <Page><SkeletonCard options={0} /><SkeletonCard options={0} /></Page>;
  const common = { S, qs, run, ai, slot, memOnly, onCancel: cancel };
  if (run.phase === 'paper') return <Paper {...common} onSubmit={submit} />;
  if (run.phase === 'upload') return <Upload {...common} used={used} gate={gate} onFinish={finish} />;
  return <Mark {...common} used={used} gate={gate} config={config} queue={queue} setRun={setRun} saving={saving} onSave={save} />;
}

export type Slot = {
  ready: boolean;
  busy: string | null;
  errs: Record<string, string | null>;
  maxPages: number;
  shots: Record<string, PageShot[]>;
  add(q: string, files: File[]): Promise<void>;
  rotate(q: string, k: number): Promise<void>;
  remove(q: string, k: number): void;
};
