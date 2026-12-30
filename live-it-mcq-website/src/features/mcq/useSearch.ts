import { useMemo, useState } from 'react';
import { useIndex, useSearchIndex } from '@/data/queries';
import { isShown } from '@/data/select';
import type { SearchIndex } from '@/data/types';
import { useSource } from '@/features/mcq/data';
import { useAllWrittenWhen, useWSource, wShown } from '@/features/v3/written/data';

export type SearchKind = 'mcq' | 'written';
export type SearchHits = { kind: SearchKind; words: string[]; mcq: string[]; written: string[] };

/* one spelling for matching: Bengali letters typed two ways (য় as one code point or য + nukta, ো as one or ে + া) are the
   same after NFC, and the invisible joiners some keyboards add are dropped */
export const foldText = (s: string): string => s.normalize('NFC').replace(/[\u200c\u200d]/g, '').toLowerCase();

/* the folded texts of search.json, made once at the first search */
const folded = new WeakMap<SearchIndex, { mcq: string[]; written: string[] }>();
function foldedOf(search: SearchIndex) {
  let f = folded.get(search);
  if (!f) folded.set(search, (f = { mcq: search.mcq.map(r => foldText(r[3])), written: search.written.map(r => foldText(r[2])) }));
  return f;
}

/* the search over search.json: MCQ hits follow the MCQ source, written hits the written source (both lists, the hit
   counts and the scope line) */
export function useSearch() {
  const index = useIndex().data;
  const searchQuery = useSearchIndex();
  const search = searchQuery.data;
  const src = useSource();
  const wsrc = useWSource();
  const allQuery = useAllWrittenWhen(wsrc !== 'both');
  const all = allQuery.data;
  const [text, setText] = useState('');
  const [kind, setKind] = useState<SearchKind>('mcq');
  const [asked, setAsked] = useState<{ kind: SearchKind; words: string[] } | null>(null);

  const wIds = useMemo(() => (wsrc === 'both' ? null : all ? new Set(all.filter(q => wShown(q, wsrc)).map(q => q.id)) : undefined), [all, wsrc]);
  const wCount = wIds === null ? index?.written.count : wIds?.size;

  const hits = useMemo<SearchHits | null>(() => {
    if (!asked || !search || wIds === undefined) return null;
    const { words } = asked;
    const f = foldedOf(search);
    const mcq = search.mcq.filter(([, , source], i) => isShown(source, src) && words.every(w => f.mcq[i].includes(w))).map(r => r[0]);
    const written = search.written.filter(([id], i) => (!wIds || wIds.has(id)) && words.every(w => f.written[i].includes(w))).map(r => r[0]);
    return { kind: asked.kind, words, mcq, written };
  }, [asked, search, src, wIds]);

  const run = () => {
    const words = foldText(text).split(/\s+/).filter(Boolean);
    if (words.length) setAsked({ kind, words });
  };

  /* search.json (or, with a written source set, the written files) could not load: the hits would never come */
  const failed = (!search && searchQuery.isError) || (wIds === undefined && allQuery.isError);
  const retry = () => {
    if (searchQuery.isError) void searchQuery.refetch();
    if (allQuery.isError) void allQuery.refetch();
  };
  const pending = !!asked && !hits && !failed;

  return { index, src, wCount, text, setText, kind, setKind, hits, run, pending, failed, retry };
}
