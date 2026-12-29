import { tn } from './bn';
import {
  HANDNOTES, hnPath, STUDY, SUGGESTIONS, sgPath, v3McqCare, v3McqJob, v3McqJobs, v3McqRead, v3McqSub, v3WCare, v3WJob, v3WJobs, v3WRead,
  VIVA, vvPath, V3_HOME, V3_WEAK_MCQ, V3_WEAK_W, V3_WEXAM,
} from './v3paths';
import { wScopeOf, wSubFromParam, wSubName } from './wcover';

/* The path shown above every page: Home › MCQ Subject Care › C Programming › Output Tracing. Every step is a link.
   Built from the URL only (plus the running exam's scope on the exam pages, and a document's title from index.json), so it
   needs no data of its own. Pure. */

export interface Crumb {
  label: string;
  href: string;
}

export interface CrumbCtx {
  /* the running MCQ exam's subtopic scope, for /exam */
  mcqScope?: { topic: string; sub?: string } | null;
  /* the running written exam's id, for the written exam runner (ws:<topic>:<sub> ids carry their subtopic) */
  wExamId?: string | null;
  /* a study document's title (hand note, suggestion pack, viva write-up) by its id; undefined while index.json loads */
  docTitle?: (kind: DocKind, id: string) => string | undefined;
  /* the title of part n (from 1) of a hand note, once the note is loaded (v4 hand note part pages) */
  hnPart?: (id: string, n: number) => string | undefined;
}

export type DocKind = 'hn' | 'sg' | 'vv';

/* the crumb of a study document before its title is known */
const DOC_FALLBACK: Record<DocKind, string> = { hn: 'Hand note', sg: 'Suggestion pack', vv: 'Viva write-up' };

const dec = (s: string): string => {
  try { return decodeURIComponent(s); } catch { return s; }
};
const mcqSubLabel = (sub: string): string => sub || 'All questions';

function mcqScopeCrumbs(topic: string, sub: string): Crumb[] {
  return [
    { label: 'MCQ Subject Care', href: v3McqCare() },
    { label: tn(topic), href: v3McqCare(topic) },
    { label: mcqSubLabel(sub), href: v3McqCare(topic, sub) },
  ];
}

function docCrumbs(kind: DocKind, hub: Crumb, id: string | undefined, href: (id: string) => string, ctx: CrumbCtx): Crumb[] {
  if (!id) return [hub];
  return [hub, { label: ctx.docTitle?.(kind, id) || DOC_FALLBACK[kind], href: href(id) }];
}

function v3Crumbs(parts: string[], ctx: CrumbCtx): Crumb[] {
  const [kind, sec, topic, ...rest] = parts;
  if (kind === 'weak') {
    return sec === 'written'
      ? [{ label: 'Written', href: '/v3/written' }, { label: 'Written Weakness Analyzer', href: V3_WEAK_W }]
      : [{ label: 'MCQ', href: '/v3/mcq' }, { label: 'MCQ Weakness Analyzer', href: V3_WEAK_MCQ }];
  }
  if (kind !== 'mcq' && kind !== 'written') return [];
  const mcq = kind === 'mcq';
  const K = mcq ? 'MCQ' : 'Written';
  const hub: Crumb = { label: K, href: `/v3/${kind}` };
  if (!sec) return [hub];
  if (sec === 'care' || sec === 'read') {
    const care = sec === 'care';
    const out: Crumb[] = [{ label: `${K} ${care ? 'Subject Care' : 'Reading mode'}`, href: mcq ? (care ? v3McqCare() : v3McqRead()) : (care ? v3WCare() : v3WRead()) }];
    if (!topic) return out;
    out.push({ label: tn(topic), href: mcq ? (care ? v3McqCare(topic) : v3McqRead(topic)) : (care ? v3WCare(topic) : v3WRead(topic)) });
    if (!rest.length) return out;
    const param = rest.join('/');
    if (mcq) {
      const sub = v3McqSub(param);
      out.push({ label: mcqSubLabel(sub), href: care ? v3McqCare(topic, sub) : v3McqRead(topic, sub) });
    } else {
      const sub = wSubFromParam(param);
      out.push({ label: wSubName(sub), href: care ? v3WCare(topic, sub) : v3WRead(topic, sub) });
    }
    return out;
  }
  if (sec === 'jobs') return [hub, { label: `${K} Job Solutions`, href: mcq ? v3McqJobs : v3WJobs }];
  if (sec === 'job') {
    const name = [topic, ...rest].filter(Boolean).join('/');
    return [hub, { label: `${K} Job Solutions`, href: mcq ? v3McqJobs : v3WJobs }, { label: name, href: mcq ? v3McqJob(name) : v3WJob(name) }];
  }
  if (sec === 'exam' && !mcq) {
    const w = wScopeOf(ctx.wExamId);
    const scope: Crumb[] = w
      ? [{ label: 'Written Subject Care', href: v3WCare() }, { label: tn(w.topic), href: v3WCare(w.topic) },
        ...(w.sub === null ? [] : [{ label: wSubName(w.sub), href: v3WCare(w.topic, w.sub) }])]
      : [hub];
    return [...scope, { label: 'Written exam', href: V3_WEXAM }];
  }
  return [hub];
}

export function crumbsOf(path: string, ctx: CrumbCtx = {}): Crumb[] {
  const p = path.replace(/\/+$/, '') || '/';
  if (p === '/' || p === '/v3') return [];
  const parts = p.split('/').slice(1).map(dec);
  const home: Crumb = { label: 'Home', href: V3_HOME };
  let rest: Crumb[] = [];
  switch (parts[0]) {
    case 'v3': rest = v3Crumbs(parts.slice(1), ctx); break;
    case 'exam': {
      const s = ctx.mcqScope;
      rest = [...(s && s.topic ? mcqScopeCrumbs(s.topic, s.sub || '') : [{ label: 'MCQ', href: '/v3/mcq' }]), { label: 'Exam', href: '/exam' }];
      break;
    }
    case 'result':
    case 'wresult':
      rest = [{ label: 'Exam History', href: '/results' }, { label: 'Result', href: p }];
      break;
    case 'results': rest = [{ label: 'Exam History', href: '/results' }]; break;
    case 'study': rest = [{ label: 'Study material', href: STUDY }]; break;
    case 'handnotes': rest = [{ label: 'Hand Notes', href: HANDNOTES }]; break;
    case 'hn': {
      const group = parts[1], id = parts[2];
      rest = docCrumbs('hn', { label: 'Hand Notes', href: HANDNOTES }, group ? id : undefined, x => hnPath(group, x), ctx);
      break;
    }
    case 'suggestions': rest = [{ label: 'Suggestions', href: SUGGESTIONS }]; break;
    case 'sg': rest = docCrumbs('sg', { label: 'Suggestions', href: SUGGESTIONS }, parts[1], sgPath, ctx); break;
    case 'viva': rest = [{ label: 'Viva experience', href: VIVA }]; break;
    case 'vv': rest = docCrumbs('vv', { label: 'Viva experience', href: VIVA }, parts[1], vvPath, ctx); break;
    case 'search': rest = [{ label: 'Search', href: '/search' }]; break;
    case 'profile': rest = [{ label: 'Profile', href: '/profile' }]; break;
    case 'admin': rest = [{ label: 'Admin', href: '/admin' }]; break;
    case 'course':
      rest = [{ label: 'Course', href: '/course' }, ...(parts[1] ? [{ label: `Class ${parts[1]}`, href: p }] : [])];
      break;
    default: return [];
  }
  return rest.length ? [home, ...rest] : [];
}
