import { useMemo, useState } from 'react';
import { useIndex, useSearchIndex } from '@/data/queries';
import { isShown } from '@/data/select';
import { useSource } from '@/features/mcq/data';
import { useAllWrittenWhen, useWSource, wShown } from '@/features/v3/written/data';

export type SearchKind = 'mcq' | 'written';
export type SearchHits = { kind: SearchKind; words: string[]; mcq: string[]; written: string[] };

/* the search over search.json: MCQ hits follow the MCQ source, written hits the written source (both lists, the hit
   counts and the scope line) */
export function useSearch() {
  const index = useIndex().data;
  const search = useSearchIndex().data;
  const src = useSource();
  const wsrc = useWSource();
  const all = useAllWrittenWhen(wsrc !== 'both').data;
  const [text, setText] = useState('');
  const [kind, setKind] = useState<SearchKind>('mcq');
  const [asked, setAsked] = useState<{ kind: SearchKind; words: string[] } | null>(null);

  const wIds = useMemo(() => (wsrc === 'both' ? null : all ? new Set(all.filter(q => wShown(q, wsrc)).map(q => q.id)) : undefined), [all, wsrc]);
  const wCount = wIds === null ? index?.written.count : wIds?.size;

  const hits = useMemo<SearchHits | null>(() => {
    if (!asked || !search || wIds === undefined) return null;
    const { words } = asked;
    const mcq = search.mcq.filter(([, , source, t]) => isShown(source, src) && words.every(w => t.toLowerCase().includes(w))).map(r => r[0]);
    const written = search.written.filter(([id, , q]) => (!wIds || wIds.has(id)) && words.every(w => q.toLowerCase().includes(w))).map(r => r[0]);
    return { kind: asked.kind, words, mcq, written };
  }, [asked, search, src, wIds]);

  const run = () => {
    const words = text.toLowerCase().split(/\s+/).filter(Boolean);
    if (words.length) setAsked({ kind, words });
  };

  return { index, src, wCount, text, setText, kind, setKind, hits, run };
}
