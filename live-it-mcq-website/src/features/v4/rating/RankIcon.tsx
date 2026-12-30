import { useId, type ReactElement } from 'react';
import { Platform, Text } from 'react-native';
import type { RankKey } from '@/lib/rating';
import { rankColor } from './colors';

/* c: the rank's solid colour, g: its tint gradient, m: a stronger tint, fine: big enough for the small details */
type Ink = { c: string; g: string; m: string; fine: boolean };

/* a pointed leaf from (x, y), turned by a: one path for the laurel and its mirror */
const leaf = (x: number, y: number, a: number, k = 1) => <path key={`${x},${y}`} d="M0 0C-1.9-1.4-1.9-3.7 0-5.4 1.9-3.7 1.9-1.4 0 0z" transform={`translate(${x} ${y}) rotate(${a}) scale(${k})`} />;
const mirror = 'matrix(-1 0 0 1 24 0)';

/* one crest per rank (24x24), each with its own silhouette so it reads without colour */
const CREST: Record<RankKey, (i: Ink) => ReactElement> = {
  /* seedling */
  newbie: ({ g, m, fine }) => <>
    <path d="M12 20.5V10.5M7 20.5h10" fill="none" />
    <path d="M12 14.5C6.6 14.5 3.6 12 3.4 7.4 8.8 7.2 12 9.8 12 14.5z" fill={g} />
    <path d="M12 11C12 6.2 15 3.4 20.6 3.2 20.8 8.2 17.6 11 12 11z" fill={m} />
    {fine && <path d="M12 14.5L7.2 10.2M12 11l5-4.6" fill="none" strokeWidth="0.8" />}
  </>,
  /* open book */
  pupil: ({ g, m, fine }) => <>
    <path d="M12 6.8C9.8 5 6.6 4.3 2.6 4.6v13c4-.3 7.2.4 9.4 2.2z" fill={g} />
    <path d="M12 6.8c2.2-1.8 5.4-2.5 9.4-2.2v13c-4-.3-7.2.4-9.4 2.2z" fill={m} />
    {fine && <path d="M5.2 8c1.6 0 3 .3 4.2.9M5.2 11c1.6 0 3 .3 4.2.9M5.2 14c1.6 0 3 .3 4.2.9M18.8 8c-1.6 0-3 .3-4.2.9M18.8 11c-1.6 0-3 .3-4.2.9M18.8 14c-1.6 0-3 .3-4.2.9" fill="none" strokeWidth="0.8" />}
  </>,
  /* chip */
  specialist: ({ c, g, fine }) => <>
    <path d="M9 5.5v-3M15 5.5v-3M9 21.5v-3M15 21.5v-3M5.5 9h-3M5.5 15h-3M21.5 9h-3M21.5 15h-3" fill="none" />
    <rect x="5.5" y="5.5" width="13" height="13" rx="2.4" fill={g} />
    <rect x="9.6" y="9.6" width="4.8" height="4.8" rx="1" fill={c} stroke="none" />
    {fine && <path d="M12 9.6V7.4M12 16.6v-2.2M9.6 12H7.4M16.6 12h-2.2" fill="none" strokeWidth="0.8" />}
  </>,
  /* faceted star */
  expert: ({ g, m }) => <>
    <path d="M12 2.2l3 6.3 6.9.9-5.1 4.8 1.3 6.8L12 17.7 5.9 21l1.3-6.8L2.1 9.4 9 8.5z" fill={g} />
    <path d="M12 2.2V12zl3 6.3L12 12zM21.9 9.4L12 12l4.8 2.2zM18.1 21L12 12v5.7zM5.9 21L12 12l-4.8 2.2zM2.1 9.4L12 12 9 8.5z" fill={m} stroke="none" />
  </>,
  /* shield with chevrons */
  cm: ({ c, g, fine }) => <>
    <path d="M12 2.2l8.4 2.9v6.5c0 5-3.4 8.7-8.4 10.4-5-1.7-8.4-5.4-8.4-10.4V5.1z" fill={g} />
    <path d="M7.4 11.4L12 7.2l4.6 4.2v3.2L12 10.4l-4.6 4.2z" fill={c} stroke="none" />
    {fine && <path d="M7.8 17L12 13.2l4.2 3.8" fill="none" strokeWidth="1.3" />}
  </>,
  /* medal on a ribbon */
  master: ({ c, g, m, fine }) => <>
    <path d="M5.6 2.2h4.6L14 9.4l-4.2 1.4z" fill={m} />
    <path d="M18.4 2.2h-4.6L10 9.4l4.2 1.4z" fill={m} />
    <circle cx="12" cy="15.4" r="6.4" fill={g} />
    <path d="M12 11.5l1.2 2.4 2.7.4-2 1.9.5 2.7-2.4-1.3-2.4 1.3.5-2.7-2-1.9 2.7-.4z" fill={c} stroke="none" />
    {fine && <circle cx="12" cy="15.4" r="4.9" fill="none" strokeWidth="0.6" />}
  </>,
  /* medal inside a laurel */
  im: ({ c, g, fine }) => {
    const side = <>
      <path d="M11 21.6C6.2 20.6 3 16.8 3 11.6" fill="none" strokeWidth="1.1" />
      <g fill={c} stroke="none">{leaf(3.1, 11.2, 8, 1.15)}{leaf(3.5, 15, -48)}{leaf(5.4, 18.4, -68)}{leaf(4, 15.4, 32, 0.8)}{leaf(6.2, 18.8, 14, 0.8)}</g>
    </>;
    return <>
      {side}<g transform={mirror}>{side}</g>
      <circle cx="12" cy="9.6" r="5.6" fill={g} />
      <path d="M12 6l1.1 2.3 2.5.3-1.8 1.8.4 2.5-2.2-1.2-2.2 1.2.4-2.5-1.8-1.8 2.5-.3z" fill={c} stroke="none" />
      {fine && <path d="M10.6 21.9L12 20.6l1.4 1.3" fill="none" strokeWidth="1" />}
    </>;
  },
  /* open crown */
  gm: ({ c, g, m, fine }) => <>
    <path d="M4.8 16.6L3 8l5 3.6L12 5l4 6.6L21 8l-1.8 8.6z" fill={g} />
    <path d="M4.8 16.6h14.4v3.6H4.8z" fill={m} />
    <g fill={c} stroke="none"><circle cx="3" cy="7.2" r="1.6" /><circle cx="12" cy="4" r="1.8" /><circle cx="21" cy="7.2" r="1.6" /></g>
    {fine && <path d="M12 9.4l1.5 2.4-1.5 2.4-1.5-2.4z" fill={c} stroke="none" />}
  </>,
  /* closed, jewelled crown under an orb and cross */
  igm: ({ c, g, m, fine }) => <>
    <path d="M12 .9v4M10.3 2.5h3.4" fill="none" />
    <path d="M5 16.4C1.4 12 2.2 6.8 6.4 6.6 9 6.5 11 7.4 12 9c1-1.6 3-2.5 5.6-2.4 4.2.2 5 5.4 1.4 9.8z" fill={g} />
    <path d="M12 9v7.4" fill="none" />
    <path d="M4 16.4h16v5H4z" fill={m} />
    <circle cx="12" cy="6.6" r="1.9" fill={c} stroke="none" />
    <path d="M12 16.9l2.2 2-2.2 2-2.2-2z" fill={c} stroke="none" />
    {fine && <g fill={c} stroke="none"><circle cx="6.8" cy="18.9" r="1" /><circle cx="17.2" cy="18.9" r="1" /><circle cx="5.4" cy="9.4" r=".7" /><circle cx="5.6" cy="12.4" r=".7" /><circle cx="18.6" cy="9.4" r=".7" /><circle cx="18.4" cy="12.4" r=".7" /></g>}
  </>,
  /* winged crown */
  lgm: ({ c, g, m, fine }) => {
    const wing = <>
      <path d="M6.2 9.6C3.6 8.6 1.4 6.6 .1 3c-.4 3.4 .3 6.2 1.9 8.1L.7 11c.5 2.3 1.7 4.1 3.5 5.1l-1.2.1c1 1.6 2.5 2.4 4.4 2.4z" fill={m} />
      {fine && <path d="M2 11.1c1.3.9 2.8 1.5 4.5 1.7M4.2 16.1c.9.2 1.8.2 2.8 0" fill="none" strokeWidth="0.9" />}
    </>;
    return <>
      {wing}<g transform={mirror}>{wing}</g>
      <path d="M7.4 18.6L6 9.4l3.6 2.8L12 6.4l2.4 5.8L18 9.4l-1.4 9.2z" fill={g} />
      <path d="M7.4 21.4h9.2" fill="none" />
      <path d="M12 .6c1.8 1.7 2.2 2.8 2.2 3.7a2.2 2.2 0 01-4.4 0c0-.9.4-2 2.2-3.7z" fill={c} stroke="none" />
      {fine && <path d="M12 12.4l1.5 2.2-1.5 2.2-1.5-2.2z" fill={c} stroke="none" />}
    </>;
  },
  /* the world, crowned, with a comet round it */
  tourist: ({ c, g, fine }) => <>
    <circle cx="12" cy="15.8" r="7.3" fill={g} />
    <path d="M4.7 15.8h14.6M12 8.5c-4.2 4.2-4.2 10.4 0 14.6M12 8.5c4.2 4.2 4.2 10.4 0 14.6" fill="none" strokeWidth="1.1" />
    <path d="M6.4 9L4.5 1.7l4.5 2.9L12-.2l3 4.8 4.5-2.9L17.6 9C14.2 7.3 9.8 7.3 6.4 9z" fill={c} stroke="none" />
    <path d="M21.7 5.8l.9 2.2 2.2.9-2.2.9-.9 2.2-.9-2.2-2.2-.9 2.2-.9z" fill={c} stroke="none" />
    {fine && <>
      <path d="M3.1 18.7C-2.6 23.9 4.5 24 12.5 19.7c5.5-2.9 9.3-6 9.7-8.2" fill="none" strokeWidth="1" />
      <path d="M1.7 5.9l.6 1.5 1.5.6-1.5.6-.6 1.5-.6-1.5L-.4 8l1.5-.6z" fill={c} stroke="none" />
    </>}
  </>,
};

/* these crests spread a little past the 24x24 box */
const WIDE: RankKey[] = ['im', 'lgm', 'tourist'];

/* a rank's crest in its own colour; decorative, so always show the rank's name beside it */
export function RankIcon({ rank, size = 20, testID = 'rank-icon' }: { rank: RankKey; size?: number; testID?: string }) {
  const id = `rank${useId().replace(/\W/g, '')}`; // unique: a ladder shows many crests on one page
  if (Platform.OS !== 'web') return <Text testID={testID} style={{ width: size, height: size }} />;
  const c = rankColor(rank);
  return (
    <svg data-testid={testID} data-rank={rank} width={size} height={size} viewBox={WIDE.includes(rank) ? '-0.9 -0.9 25.8 25.8' : '0 0 24 24'} fill="none" stroke={c} strokeWidth={size < 20 ? 1.7 : size < 40 ? 1.5 : 1.25}
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" style={{ flex: 'none', display: 'block' }}>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={rankColor(rank, 0.1)} /><stop offset="1" stopColor={rankColor(rank, 0.34)} />
        </linearGradient>
      </defs>
      {CREST[rank]({ c, g: `url(#${id})`, m: rankColor(rank, 0.42), fine: size >= 36 })}
    </svg>
  );
}
