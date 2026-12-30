import { toV4, type UiMode } from './uiMode';
import { W_OTHERS, wScopeOf } from './wcover';

/* /v3: the classic site cut down to Subject Care, reading and job solutions for MCQ and written, plus exam history,
   search and the course. Paths are built here only; subtopic and job names may hold '/', '&' or '%'. */

export const V3 = '/v3';
/* the site's home: the v3 home is the main page now */
export const V3_HOME = '/';
const MCQ_ALL = 'all';

/* one path segment: encodeURIComponent leaves ! ' ( ) * as they are, and Expo Router drops a segment holding '(...)' as a
   route group, so a link to "Sequential Circuits (Flip-Flops)" landed on its subject page; those are percent-encoded too */
export const pathSeg = (s: string): string =>
  encodeURIComponent(s).replace(/[!'()*]/g, c => '%' + c.charCodeAt(0).toString(16).toUpperCase());
const seg = pathSeg;
/* the written sub segment: '-' = the questions with no subtopic (wSubParam in wcover.ts, with the safe encoding) */
const wSeg = (sub: string): string => (sub ? seg(sub) : W_OTHERS);
const mcqPath = (kind: 'care' | 'read') => (topic?: string, sub?: string): string =>
  `${V3}/mcq/${kind}` + (topic === undefined ? '' : '/' + seg(topic) + (sub === undefined ? '' : '/' + seg(sub || MCQ_ALL)));
const wPath = (kind: 'care' | 'read') => (topic?: string, sub?: string | null): string =>
  `${V3}/written/${kind}` + (topic === undefined ? '' : '/' + seg(topic) + (sub === undefined || sub === null ? '' : '/' + wSeg(sub)));

export const v3McqCare = mcqPath('care');
export const v3McqRead = mcqPath('read');
export const v3McqJobs = `${V3}/mcq/jobs`;
export const v3McqJob = (name: string): string => `${V3}/mcq/job/${seg(name)}`;
export const v3WCare = wPath('care');
export const v3WRead = wPath('read');
export const v3WJobs = `${V3}/written/jobs`;
export const v3WJob = (name: string): string => `${V3}/written/job/${seg(name)}`;
export const V3_WEXAM = `${V3}/written/exam`;
export const V3_WEAK_MCQ = `${V3}/weak/mcq`;
export const V3_WEAK_W = `${V3}/weak/written`;

/* study material: hand notes, suggestion packs and viva write-ups (read only), and the hub the top bar links to */
export const STUDY = '/study';
export const HANDNOTES = '/handnotes';
export const SUGGESTIONS = '/suggestions';
export const VIVA = '/viva';
export const hnPath = (group: string, id: string): string => `/hn/${seg(group)}/${seg(id)}`;
export const sgPath = (id: string): string => `/sg/${seg(id)}`;
export const vvPath = (id: string): string => `/vv/${seg(id)}`;

/* the v3 top bar: only what v3 keeps */
export const V3_LINKS = (course: boolean, admin: boolean, profile = false): [string, string][] => [
  [V3_HOME, 'Home'], [`${V3}/mcq`, 'MCQ'], [`${V3}/written`, 'Written'], [STUDY, 'Study'],
  ...(course ? [['/course', 'Course'] as [string, string]] : []),
  ['/search', 'Search'], ['/results', 'Exam History'],
  ...(profile ? [['/profile', 'Profile'] as [string, string]] : []),
  ...(admin ? [['/admin', 'Admin'] as [string, string]] : []),
];

/* the MCQ sub segment back to a subtopic: 'all' = the whole subject */
export const v3McqSub = (p: string): string => (p === MCQ_ALL ? '' : p);

const REMOVED = [
  '/routine', '/compass', '/awards', '/info', '/wrong',
  '/favorites', '/custom', '/quiz', '/preset', '/saved', '/wcustom', '/wexam', '/wdue', '/wweak', '/wnew', '/wrepeat', '/written-hits',
];
const under = (p: string, base: string) => p === base || p.startsWith(base + '/');

/* while in v3: where a classic path goes instead (null = it stays, e.g. exams, results, search, course) */
export function v3Redirect(path: string): string | null {
  const p = path.replace(/\/+$/, '') || '/';
  if (p === V3) return V3_HOME;
  if (p === '/subjects') return v3McqCare();
  if (p === '/jobs') return v3McqJobs;
  if (p === '/written' || p === '/wsubjects') return `${V3}/written`;
  if (p === '/wrunning' || p === '/wgrade') return V3_WEXAM;
  const parts = p.split('/').slice(1);
  if (parts[0] === 'topic' && parts[1]) return parts.length > 2 ? v3McqCare(parts[1], v3McqSub(parts.slice(2).join('/'))) : v3McqCare(parts[1]);
  if (parts[0] === 'job' && parts[1]) return v3McqJob(parts.slice(1).join('/'));
  if (parts[0] === 'w' && parts[1]) {
    const sub = parts.slice(2).join('/');
    return !sub || sub === '*' ? v3WCare(parts[1]) : v3WCare(parts[1], sub);
  }
  if (parts[0] === 'wread' && parts[1]) return parts[2] && parts[2] !== '*' ? v3WRead(parts[1], parts[2]) : v3WRead(parts[1]);
  if (REMOVED.some(r => under(p, r))) return V3_HOME;
  return null;
}

/* the cut-over (root layout): the /v4 page that replaces a path outside /v4. path is the decoded pathname (usePathname), so
   a path the classic redirects leave as it is gets its segments encoded again (a name may hold '%', '?' or '#'); the
   query (an old ?sort= of the job lists) is kept */
export function mainRedirect(path: string, search = ''): string {
  return toV4(v3Redirect(path) ?? path.split('/').map(seg).join('/')) + (search.startsWith('?') ? search : '');
}

/* the v4 twin of a v3 path (the same rule as toV4 in v4paths.ts, which imports this file) */
const inV4 = (p: string): string => (p === V3_HOME ? '/v4' : '/v4' + p.replace(/^\/v3(?=\/|$)/, ''));

/* a v4 Custom Exam (src/features/v4/custom): cancelling goes back to its form. MCQ passes 'custom' only for an exam started from
   the form (RunningExam.from), because subtopic, retry and weak exams share the id 'custom'; 'w-custom' is the custom form's alone */
const CUSTOM_IDS = { mcq: 'custom', written: 'w-custom' } as const;

/* where cancelling a running exam goes: back to the page it came from in v3 (or its /v4 twin), today's places otherwise */
export function cancelExit(kind: 'mcq' | 'written', mode: UiMode, scope?: { topic: string; sub?: string } | null, examId?: string): string {
  if (mode === 'v4') {
    if (examId === CUSTOM_IDS[kind]) return `/v4/${kind}/custom`;
    return inV4(cancelExit(kind, 'v3', scope, examId));
  }
  if (mode === 'v3') {
    if (kind === 'mcq' && scope && scope.topic) return v3McqCare(scope.topic, scope.sub || '');
    const w = kind === 'written' ? wScopeOf(examId) : null;
    if (w) return w.sub === null ? v3WCare(w.topic) : v3WCare(w.topic, w.sub);
    return V3_HOME;
  }
  return kind === 'mcq' ? '/' : '/written';
}
