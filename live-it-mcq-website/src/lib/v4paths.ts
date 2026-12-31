import { isV4Path, toV4 } from './uiMode';
import {
  pathSeg, V3_HOME, v3McqCare, v3McqJob, v3McqRead, v3McqSub, v3WCare, v3WJob, v3WRead,
} from './v3paths';
import { tn } from './bn';
import type { Crumb, CrumbCtx, DocKind } from './crumbs';
import { wScopeOf, wSubFromParam, wSubName } from './wcover';

/* /v4: the new presentation layer over the same data, logic and progress. Every v4 path is built here (names may hold
   '/', '&' or '%'), and matchV4 turns a path back into a screen key and its params. Pure: unit tested in Node. */

export { isV4Path };
export const V4 = '/v4';

const seg = pathSeg;
const dec = (s: string): string => {
  try { return decodeURIComponent(s); } catch { return s; }
};

/* the v4 page of a v3 (or classic) path (defined in uiMode.ts, which the root layout loads for the cut-over redirect) */
export { toV4 };

/* the v3 (or classic) twin of a v4 path, for the breadcrumbs (lib/crumbs.ts reads v3 paths) */
export function fromV4(path: string): string {
  const p = path.replace(/\/+$/, '') || '/';
  if (!isV4Path(p)) return p;
  const rest = p.slice(V4.length);
  if (!rest) return V3_HOME;
  if (rest === '/library' || rest === '/study') return '/study';
  if (/^\/(mcq|written|weak)(\/|$)/.test(rest)) return '/v3' + rest;
  return rest;
}

/* builders */
export const V4_HOME = V4;
export const V4_MCQ = `${V4}/mcq`;
export const V4_WRITTEN = `${V4}/written`;
export const v4McqCare = (topic?: string, sub?: string): string => toV4(v3McqCare(topic, sub));
export const v4McqRead = (topic?: string, sub?: string): string => toV4(v3McqRead(topic, sub));
export type JobSort = 'new' | 'old' | 'added';
const sortQ = (sort?: JobSort): string => (sort && sort !== 'new' ? `?sort=${sort}` : '');
export const v4McqJobs = (sort?: JobSort): string => `${V4}/mcq/jobs${sortQ(sort)}`;
export const v4McqJob = (name: string): string => toV4(v3McqJob(name));
export const v4WCare = (topic?: string, sub?: string | null): string => toV4(v3WCare(topic, sub));
export const v4WRead = (topic?: string, sub?: string | null): string => toV4(v3WRead(topic, sub));
export const v4WJobs = (sort?: JobSort): string => `${V4}/written/jobs${sortQ(sort)}`;
export const v4WJob = (name: string): string => toV4(v3WJob(name));
/* Custom Exam: pick subjects and a question count, get a random exam (src/features/v4/custom) */
export const V4_MCQ_CUSTOM = `${V4}/mcq/custom`;
export const V4_W_CUSTOM = `${V4}/written/custom`;
export const V4_EXAM = `${V4}/exam`;
export const V4_WEXAM = `${V4}/written/exam`;
export const V4_RESULTS = `${V4}/results`;
export const v4Result = (file: string): string => `${V4}/result/${seg(file)}`;
export const v4WResult = (file: string): string => `${V4}/wresult/${seg(file)}`;
export const V4_WEAK_MCQ = `${V4}/weak/mcq`;
export const V4_WEAK_W = `${V4}/weak/written`;
export const V4_SEARCH = `${V4}/search`;
export const V4_PROFILE = `${V4}/profile`;
export const V4_ADMIN = `${V4}/admin`;
export const V4_COURSE = `${V4}/course`;
export const v4Course = (n: number | string): string => `${V4}/course/${seg(String(n))}`;
export const V4_LIBRARY = `${V4}/library`;
export const V4_HANDNOTES = `${V4}/handnotes`;
export const v4HnGroup = (group: string): string => `${V4}/hn/${seg(group)}`;
export const v4Hn = (group: string, id: string): string => `${V4}/hn/${seg(group)}/${seg(id)}`;
/* one subtopic (## part) of a hand note, numbered from 1 */
export const v4HnPart = (group: string, id: string, n: number | string): string => `${v4Hn(group, id)}/${seg(String(n))}`;
export const V4_SUGGESTIONS = `${V4}/suggestions`;
export const v4Sg = (id: string): string => `${V4}/sg/${seg(id)}`;
export const V4_VIVA = `${V4}/viva`;
export const v4Vv = (id: string): string => `${V4}/vv/${seg(id)}`;
export const V4_KIT = `${V4}/dev/kit`;
/* Flashcards: every MCQ answered wrong in an exam, reviewed on a spaced schedule (src/lib/flashcards.ts) */
export const V4_FLASH = `${V4}/flashcards`;
export const v4FlashReview = (topic?: string | null): string => `${V4_FLASH}/review${topic ? '/' + seg(topic) : ''}`;

/* navigation seams (defined in uiMode.ts, which every page loads; see there) */
export { examPath, historyPath, homePath, resultPath, wexamPath, wresultPath } from './uiMode';

/* the screens of /v4 (src/features/v4/registry.ts maps each key to its area's screen) */
export type V4Key =
  | 'home'
  | 'mcq.hub' | 'mcq.care.subjects' | 'mcq.care.subject' | 'mcq.care.sub'
  | 'mcq.read.subjects' | 'mcq.read.subject' | 'mcq.read.sub' | 'mcq.jobs' | 'mcq.job' | 'mcq.custom'
  | 'written.hub' | 'written.care.subjects' | 'written.care.subject' | 'written.care.sub'
  | 'written.read.subjects' | 'written.read.subject' | 'written.read.sub' | 'written.jobs' | 'written.job' | 'written.custom'
  | 'exam.run' | 'exam.result' | 'exam.history'
  | 'wexam.run' | 'wexam.result'
  | 'account.search' | 'account.profile' | 'account.weak' | 'account.course' | 'account.admin'
  | 'library.home' | 'library.handnotes' | 'library.hnGroup' | 'library.handnote' | 'library.handnotePart'
  | 'library.suggestions' | 'library.suggestion' | 'library.viva' | 'library.vivaDoc'
  | 'flash.home' | 'flash.review'
  | 'dev.kit';

export interface V4Params {
  /* MCQ / written subject slug */
  topic?: string;
  /* MCQ subtopic ('' = all questions); written subtopic ('' = others, '*' = the whole subject) */
  sub?: string;
  /* job (exam) name */
  name?: string;
  /* result file */
  file?: string;
  /* weakness kind */
  kind?: 'mcq' | 'written';
  /* course class number; a hand note's part number */
  n?: string;
  group?: string;
  id?: string;
  /* job list order from ?sort= ('new' when absent) */
  sort?: JobSort;
}

export interface V4Match {
  key: V4Key;
  params: V4Params;
}

const SORTS: JobSort[] = ['new', 'old', 'added'];
const sortOf = (s: string | undefined | null): JobSort => (SORTS.includes(s as JobSort) ? (s as JobSort) : 'new');

function studyArea(kind: 'mcq' | 'written', rest: string[]): V4Match | null {
  const [sec, topic, ...sub] = rest;
  const key = (s: string) => `${kind}.${s}` as V4Key;
  if (!sec) return { key: key('hub'), params: {} };
  if (sec === 'care' || sec === 'read') {
    if (!topic) return { key: key(`${sec}.subjects`), params: {} };
    if (!sub.length) return { key: key(`${sec}.subject`), params: { topic } };
    const joined = sub.join('/');
    return { key: key(`${sec}.sub`), params: { topic, sub: kind === 'mcq' ? v3McqSub(joined) : wSubFromParam(joined) } };
  }
  if (sec === 'jobs' && !topic) return { key: key('jobs'), params: {} };
  if (sec === 'custom' && !topic) return { key: key('custom'), params: {} };
  if (sec === 'job' && topic) return { key: key('job'), params: { name: [topic, ...sub].join('/') } };
  if (sec === 'exam' && kind === 'written' && !topic) return { key: 'wexam.run', params: {} };
  return null;
}

/* a /v4 path (a string, or the decoded segments after /v4 from the catch-all route) -> its screen, or null (not found) */
export function matchV4(path: string | string[], search: { sort?: string | null } = {}): V4Match | null {
  let parts: string[];
  let sort = search.sort;
  if (Array.isArray(path)) parts = path.filter(s => s !== '');
  else {
    const q = path.indexOf('?');
    const raw = q < 0 ? path : path.slice(0, q);
    if (q >= 0 && sort === undefined) sort = new URLSearchParams(path.slice(q + 1)).get('sort');
    const p = raw.replace(/\/+$/, '') || '/';
    if (!isV4Path(p)) return null;
    parts = p.slice(V4.length).split('/').filter(s => s !== '').map(dec);
  }
  const [head, ...rest] = parts;
  const one = rest.length === 1 ? rest[0] : undefined;
  let m: V4Match | null = null;
  switch (head) {
    case undefined: m = { key: 'home', params: {} }; break;
    case 'mcq': m = studyArea('mcq', rest); break;
    case 'written': m = studyArea('written', rest); break;
    case 'weak': m = one === 'mcq' || one === 'written' ? { key: 'account.weak', params: { kind: one } } : null; break;
    case 'exam': m = rest.length ? null : { key: 'exam.run', params: {} }; break;
    case 'result': m = rest.length ? { key: 'exam.result', params: { file: rest.join('/') } } : null; break;
    case 'results': m = rest.length ? null : { key: 'exam.history', params: {} }; break;
    case 'wresult': m = rest.length ? { key: 'wexam.result', params: { file: rest.join('/') } } : null; break;
    case 'search': m = rest.length ? null : { key: 'account.search', params: {} }; break;
    case 'profile': m = rest.length ? null : { key: 'account.profile', params: {} }; break;
    case 'admin': m = rest.length ? null : { key: 'account.admin', params: {} }; break;
    case 'course':
      m = !rest.length ? { key: 'account.course', params: {} } : one ? { key: 'account.course', params: { n: one } } : null;
      break;
    case 'library':
    case 'study': m = rest.length ? null : { key: 'library.home', params: {} }; break;
    case 'handnotes': m = rest.length ? null : { key: 'library.handnotes', params: {} }; break;
    case 'hn':
      if (!rest.length) m = { key: 'library.handnotes', params: {} };
      else if (rest.length === 1) m = { key: 'library.hnGroup', params: { group: rest[0] } };
      else if (rest.length === 2) m = { key: 'library.handnote', params: { group: rest[0], id: rest[1] } };
      else if (rest.length === 3 && /^[1-9]\d{0,3}$/.test(rest[2])) m = { key: 'library.handnotePart', params: { group: rest[0], id: rest[1], n: rest[2] } };
      break;
    case 'suggestions':
    case 'sg':
      m = !rest.length ? { key: 'library.suggestions', params: {} } : one && head === 'sg' ? { key: 'library.suggestion', params: { id: one } } : null;
      break;
    case 'viva':
    case 'vv':
      m = !rest.length ? { key: 'library.viva', params: {} } : one && head === 'vv' ? { key: 'library.vivaDoc', params: { id: one } } : null;
      break;
    case 'dev': m = one === 'kit' ? { key: 'dev.kit', params: {} } : null; break;
    case 'flashcards':
      if (!rest.length) m = { key: 'flash.home', params: {} };
      else if (rest[0] === 'review' && rest.length <= 2) m = { key: 'flash.review', params: rest[1] ? { topic: rest[1] } : {} };
      break;
    default: m = null;
  }
  if (m && (m.key === 'mcq.jobs' || m.key === 'written.jobs')) m.params.sort = sortOf(sort);
  return m;
}

/* the five tabs (phone) / top groups (desktop side navigation), and which one a v4 path belongs to */
export type V4Tab = 'home' | 'mcq' | 'written' | 'library' | 'me';

export function tabOf(path: string): V4Tab {
  const m = matchV4(path);
  if (!m) return 'home';
  const area = m.key.split('.')[0];
  if (area === 'mcq' || area === 'flash' || m.key === 'exam.run') return 'mcq';
  if (area === 'written' || area === 'wexam') return 'written';
  if (area === 'library') return 'library';
  if (m.key === 'account.weak') return m.params.kind === 'written' ? 'written' : 'mcq';
  if (area === 'account' || m.key === 'exam.result' || m.key === 'exam.history') return 'me';
  return 'home';
}

/* the tab roots show the brand instead of an Up arrow */
export const TAB_ROOTS = [V4_HOME, V4_MCQ, V4_WRITTEN, V4_LIBRARY, V4_PROFILE];

/* focus routes: the running exams use ExamFrame (no tabs, no side navigation) */
export const isV4Focus = (path: string): boolean => {
  const m = matchV4(path);
  return !!m && (m.key === 'exam.run' || m.key === 'wexam.run');
};

/* The breadcrumbs of a v4 page: the same steps and labels as lib/crumbs.ts gives its v3 twin, with v4 links (proved by
   v4paths.test.ts against crumbsOf). Built here from matchV4 rather than by calling crumbsOf, so lib/crumbs.ts stays in
   the root layout's chunk and out of the JS every page loads. */
const MCQ_HUB: Crumb = { label: 'MCQ', href: V4_MCQ };
const W_HUB: Crumb = { label: 'Written', href: V4_WRITTEN };
const DOC_FALLBACK: Record<DocKind, string> = { hn: 'Hand note', sg: 'Suggestion pack', vv: 'Viva write-up' };
const mcqSubLabel = (sub: string): string => sub || 'All questions';
const mcqScope4 = (topic: string, sub: string): Crumb[] => [
  { label: 'MCQ Subject Care', href: v4McqCare() },
  { label: tn(topic), href: v4McqCare(topic) },
  { label: mcqSubLabel(sub), href: v4McqCare(topic, sub) },
];

function study4(kind: 'mcq' | 'written', key: string, p: V4Params): Crumb[] {
  const mcq = kind === 'mcq';
  const K = mcq ? 'MCQ' : 'Written';
  const hub = mcq ? MCQ_HUB : W_HUB;
  const sec = key.split('.')[1];
  if (sec === 'hub') return [hub];
  if (sec === 'care' || sec === 'read') {
    const care = sec === 'care';
    const at = mcq ? (care ? v4McqCare : v4McqRead) : (care ? v4WCare : v4WRead);
    const out: Crumb[] = [{ label: `${K} ${care ? 'Subject Care' : 'Reading mode'}`, href: at() }];
    if (p.topic === undefined) return out;
    out.push({ label: tn(p.topic), href: at(p.topic) });
    if (p.sub === undefined) return out;
    out.push({ label: mcq ? mcqSubLabel(p.sub) : wSubName(p.sub), href: at(p.topic, p.sub) });
    return out;
  }
  if (sec === 'custom') return [{ label: `${K} Custom Exam`, href: mcq ? V4_MCQ_CUSTOM : V4_W_CUSTOM }];
  const jobs: Crumb = { label: `${K} Job Solutions`, href: mcq ? v4McqJobs() : v4WJobs() };
  if (sec === 'jobs') return [hub, jobs];
  if (sec === 'job') return [hub, jobs, { label: p.name ?? '', href: mcq ? v4McqJob(p.name ?? '') : v4WJob(p.name ?? '') }];
  return [hub];
}

export function crumbsOf4(path: string, ctx: CrumbCtx = {}): Crumb[] {
  const m = matchV4(path);
  if (!m || m.key === 'home' || m.key === 'dev.kit') return [];
  const p = m.params;
  const area = m.key.split('.')[0];
  const doc = (kind: DocKind, hub: Crumb, id: string | undefined, href: (id: string) => string): Crumb[] =>
    id ? [hub, { label: ctx.docTitle?.(kind, id) || DOC_FALLBACK[kind], href: href(id) }] : [hub];
  const hn: Crumb = { label: 'Hand Notes', href: V4_HANDNOTES };
  const sg: Crumb = { label: 'Suggestions', href: V4_SUGGESTIONS };
  const vv: Crumb = { label: 'Viva experience', href: V4_VIVA };
  const history: Crumb = { label: 'Exam History', href: V4_RESULTS };
  let rest: Crumb[];
  switch (m.key) {
    case 'wexam.run': {
      const w = wScopeOf(ctx.wExamId);
      const scope: Crumb[] = w
        ? [{ label: 'Written Subject Care', href: v4WCare() }, { label: tn(w.topic), href: v4WCare(w.topic) },
          ...(w.sub === null ? [] : [{ label: wSubName(w.sub), href: v4WCare(w.topic, w.sub) }])]
        : [W_HUB];
      rest = [...scope, { label: 'Written exam', href: V4_WEXAM }];
      break;
    }
    case 'exam.run': {
      const s = ctx.mcqScope;
      rest = [...(s && s.topic ? mcqScope4(s.topic, s.sub || '') : [MCQ_HUB]), { label: 'Exam', href: V4_EXAM }];
      break;
    }
    case 'exam.result': rest = [history, { label: 'Result', href: v4Result(p.file ?? '') }]; break;
    case 'wexam.result': rest = [history, { label: 'Result', href: v4WResult(p.file ?? '') }]; break;
    case 'exam.history': rest = [history]; break;
    case 'account.weak':
      rest = p.kind === 'written'
        ? [W_HUB, { label: 'Written Weakness Analyzer', href: V4_WEAK_W }]
        : [MCQ_HUB, { label: 'MCQ Weakness Analyzer', href: V4_WEAK_MCQ }];
      break;
    case 'flash.home': rest = [MCQ_HUB, { label: 'Flashcards', href: V4_FLASH }]; break;
    case 'flash.review':
      rest = [MCQ_HUB, { label: 'Flashcards', href: V4_FLASH }, { label: p.topic ? `Review: ${tn(p.topic)}` : 'Review', href: v4FlashReview(p.topic) }];
      break;
    case 'account.search': rest = [{ label: 'Search', href: V4_SEARCH }]; break;
    case 'account.profile': rest = [{ label: 'Profile', href: V4_PROFILE }]; break;
    case 'account.admin': rest = [{ label: 'Admin', href: V4_ADMIN }]; break;
    case 'account.course': rest = [{ label: 'Course', href: V4_COURSE }, ...(p.n ? [{ label: `Class ${p.n}`, href: v4Course(p.n) }] : [])]; break;
    case 'library.home': rest = [{ label: 'Study material', href: V4_LIBRARY }]; break;
    case 'library.handnotes':
    case 'library.hnGroup': rest = [hn]; break;
    case 'library.handnote': rest = doc('hn', hn, p.id, id => v4Hn(p.group ?? '', id)); break;
    case 'library.handnotePart':
      rest = [...doc('hn', hn, p.id, id => v4Hn(p.group ?? '', id)),
        { label: ctx.hnPart?.(p.id ?? '', Number(p.n)) || `Part ${p.n}`, href: v4HnPart(p.group ?? '', p.id ?? '', p.n ?? '1') }];
      break;
    case 'library.suggestions': rest = [sg]; break;
    case 'library.suggestion': rest = doc('sg', sg, p.id, v4Sg); break;
    case 'library.viva': rest = [vv]; break;
    case 'library.vivaDoc': rest = doc('vv', vv, p.id, v4Vv); break;
    default: rest = area === 'mcq' || area === 'written' ? study4(area, m.key, p) : [];
  }
  return rest.length ? [{ label: 'Home', href: V4_HOME }, ...rest] : [];
}
