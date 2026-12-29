import { useEffect, useState } from 'react';
import { useIndex, useSearchIndex } from '@/data/queries';
import { isShown } from '@/data/select';
import { useSource } from '@/features/mcq/data';

export type SearchKind = 'mcq' | 'written';
export type SearchHits = { kind: SearchKind; words: string[]; mcq: string[]; written: string[] };

export function useSearch() {
  const index = useIndex().data;
  const search = useSearchIndex();
  const src = useSource();
  const [text, setText] = useState('');
  const [kind, setKind] = useState<SearchKind>('mcq');
  const [hits, setHits] = useState<SearchHits | null>(null);
  const [pending, setPending] = useState(false);

  const run = () => {
    const words = text.toLowerCase().split(/\s+/).filter(Boolean);
    if (!words.length) return;
    if (!search.data) { setPending(true); return; }
    const data = search.data;
    const mcq = data.mcq.filter(([, , source, t]) => isShown(source, src) && words.every(w => t.toLowerCase().includes(w))).map(r => r[0]);
    const written = data.written.filter(([, , q]) => words.every(w => q.toLowerCase().includes(w))).map(r => r[0]);
    setHits({ kind, words, mcq, written });
  };

  useEffect(() => {
    if (pending && search.data) {
      setPending(false);
      run();
    }
  });

  return { index, src, text, setText, kind, setKind, hits, run };
}
