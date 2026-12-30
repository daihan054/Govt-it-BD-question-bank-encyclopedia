import type { RankKey } from '@/lib/rating';

/* a rank's colour (src/global.css --rank-*), for text, strokes and fills; alpha for tints.
   React Native Web drops a style colour it cannot parse, and of the CSS variable forms it lets only one that starts with
   "var(" through. So the colour is the fallback of a variable that is never set. */
export const rankColor = (key: RankKey, alpha = 1): string => `var(--rank-unset, rgb(var(--rank-${key}) / ${alpha}))`;
export const signed = (n: number): string => (n > 0 ? `+${n}` : n < 0 ? `−${-n}` : '±0');
