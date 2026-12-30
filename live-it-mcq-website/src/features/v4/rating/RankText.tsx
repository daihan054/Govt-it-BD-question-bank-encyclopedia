import type { ReactNode } from 'react';
import type { RankKey } from '@/lib/rating';
import { T, type TProps } from '../kit/T';
import { rankColor } from './colors';

/* text in a rank's colour: a name, a rank title, a rating number */
export function RankText({ rank, style, children, ...rest }: Omit<TProps, 'tone'> & { rank: RankKey; children?: ReactNode }) {
  return <T {...rest} style={[{ color: rankColor(rank) }, style]}>{children}</T>;
}
