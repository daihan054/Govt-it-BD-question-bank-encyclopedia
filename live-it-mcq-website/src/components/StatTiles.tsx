import type { ReactNode } from 'react';
import { View } from 'react-native';
import { Grid } from './Grid';
import { Txt } from './Txt';

export function StatTiles({ items, className }: { items: { value: ReactNode; label: ReactNode }[]; className?: string }) {
  return (
    <Grid min={110} gap={10} fit className={className ?? 'my-3'} testID="stattiles">
      {items.map((it, i) => (
        <View key={i} className="rounded-[10px] bg-soft p-2.5" testID="stat">
          <Txt b size="text-[1.3rem]" className="text-center" testID="stat-value">{it.value}</Txt>
          <Txt className="text-center" testID="stat-label">{it.label}</Txt>
        </View>
      ))}
    </Grid>
  );
}
