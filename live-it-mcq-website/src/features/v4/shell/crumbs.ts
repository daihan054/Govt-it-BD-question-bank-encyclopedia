import { usePathname } from 'expo-router';
import { useMemo } from 'react';
import { useIndex } from '@/data/queries';
import type { DataIndex } from '@/data/types';
import type { Crumb, CrumbCtx, DocKind } from '@/lib/crumbs';
import { crumbsOf4, V4_EXAM, V4_WEXAM } from '@/lib/v4paths';
import { running, wRunning } from '@/state/session';

/* a study document's title by kind and id, from index.json (as components/Breadcrumbs does) */
function titleLookup(index: DataIndex | undefined): CrumbCtx['docTitle'] {
  if (!index) return undefined;
  const maps: Record<DocKind, Map<string, string>> = {
    hn: new Map(index.handnotes.flatMap(g => g.docs.map(d => [d.id, d.title] as [string, string]))),
    sg: new Map(index.suggestions.map(s => [s.id, s.title] as [string, string])),
    vv: new Map(index.viva.items.map(v => [v.id, v.title] as [string, string])),
  };
  return (kind, id) => maps[kind].get(id);
}

export function useCrumbs4(path?: string): Crumb[] {
  const here = usePathname();
  const p = path ?? here;
  const index = useIndex().data;
  const docTitle = useMemo(() => titleLookup(index), [index]);
  const exam = p === V4_EXAM || p.startsWith(V4_WEXAM);
  return useMemo(() => crumbsOf4(p, {
    docTitle,
    ...(exam ? { mcqScope: running()?.scope ?? null, wExamId: wRunning()?.id ?? null } : {}),
  }), [p, docTitle, exam]);
}
