import type { DataIndex } from '../../data/types';
import { HANDNOTES, SUGGESTIONS, VIVA } from '../../lib/v3paths';

/* The three study-material tiles (home band and the /study hub), counted from index.json. Pure: no React. */

export interface StudyTile {
  key: 'hn' | 'sg' | 'vv';
  href: string;
  title: string;
  note: string;
  count: number | null; /* null while index.json loads */
}

export const plural = (n: number, one: string, many = one + 's'): string => `${n} ${n === 1 ? one : many}`;

const LOADING = 'Loading…';

/* while loading every tile is shown; once loaded a kind with no documents is left out */
export function studyTiles(index: DataIndex | undefined): StudyTile[] {
  const hn = index ? index.handnotes.reduce((n, g) => n + g.docs.length, 0) : null;
  const groups = index ? index.handnotes.filter(g => g.docs.length).length : 0;
  const sg = index ? index.suggestions.length : null;
  const vv = index ? index.viva.items.length : null;
  const tiles: StudyTile[] = [
    { key: 'hn', href: HANDNOTES, title: 'Hand Notes', count: hn,
      note: hn === null ? LOADING : plural(hn, 'note') + (groups > 1 ? ` in ${groups} sets` : '') },
    { key: 'sg', href: SUGGESTIONS, title: 'Suggestions', count: sg, note: sg === null ? LOADING : plural(sg, 'exam pack') },
    { key: 'vv', href: VIVA, title: 'Viva experience', count: vv, note: vv === null ? LOADING : plural(vv, 'viva write-up') },
  ];
  return tiles.filter(t => t.count !== 0);
}
