import { mergeCards } from '../lib/cardState';
import { mergeMemo } from '../lib/memo';
import { mergeBookmarks, mergeDrafts, mergeSettings, mergeStamps } from './stamps';
import type { Course, Progress } from './types';

export type ProgressLike = { [K in keyof Progress]?: Progress[K] | null };

const byFile = <T extends { file?: string }>(a: T[] | null | undefined, b: T[] | null | undefined): T[] => {
  const m = new Map<string | undefined, T>((a || []).map(x => [x.file, x]));
  (b || []).forEach(x => x && x.file && !m.has(x.file) && m.set(x.file, x));
  return [...m.values()];
};

const byEvent = <T extends { id: string; at: string }>(a: T[] | null | undefined, b: T[] | null | undefined): T[] => {
  const m = new Map<string, T>();
  [...(a || []), ...(b || [])].forEach(e => e && m.set(e.id + '|' + e.at, e));
  return [...m.values()];
};

export function mergeCourse(a: Course | null | undefined, b: Course | null | undefined): Course {
  const out: Course = Object.assign({}, a);
  Object.entries(b || {}).forEach(([v, x]) => {
    const y = out[v];
    out[v] = !y
      ? x
      : Object.assign({}, y, x, {
          done: !!(x.done || y.done),
          t: Math.max(x.t || 0, y.t || 0),
          d: Math.max(x.d || 0, y.d || 0),
          at: (x.at || '') > (y.at || '') ? x.at : y.at,
        });
  });
  return out;
}

export function mergeProgress(state: Progress, o: ProgressLike | null | undefined): Progress {
  o = o || {};
  const deleted = [...new Set([...(state.deleted || []), ...(o.deleted || [])])];
  const gone = new Set(deleted);
  const alive = <T extends { file?: string }>(list: T[]) => list.filter(r => !gone.has(r.file as string));
  const memo = mergeMemo(state.memo, o.memo);
  const stamps = mergeStamps(state.stamps, o.stamps);
  const cards = mergeCards(state.cards, o.cards);
  return {
    ...state,
    deleted,
    results: alive(byFile(state.results, o.results)),
    writtenResults: alive(byFile(state.writtenResults, o.writtenResults)),
    practice: byEvent(state.practice, o.practice),
    written: byEvent(state.written, o.written),
    bookmarks: mergeBookmarks(state.bookmarks, o.bookmarks, stamps),
    drafts: mergeDrafts(state.drafts, o.drafts, state.stamps, o.stamps),
    settings: mergeSettings(state.settings, o.settings, state.stamps, o.stamps),
    course: mergeCourse(state.course, o.course),
    ...(memo ? { memo } : {}),
    ...(stamps ? { stamps } : {}),
    ...(cards ? { cards } : {}),
  };
}

export function removeResults(state: Progress, files: string[], written: string[] = []): Progress | null {
  const gone = new Set([...files, ...written]);
  if (!gone.size) return null;
  return {
    ...state,
    results: state.results.filter(r => !gone.has(r.file)),
    writtenResults: (state.writtenResults || []).filter(r => !gone.has(r.file)),
    deleted: [...new Set([...(state.deleted || []), ...gone])],
  };
}
