import { Children, type ReactNode } from 'react';
import { View } from 'react-native';
import { Grid } from '@/components/Grid';
import { ListGroup, useDesktop } from '../../kit';

/* rows as one grouped list on a phone, a card grid on desktop: as many columns of at least `min` px as fit */
export function RowGrid({ children, testID, min = 300 }: { children: ReactNode; testID?: string; min?: number }) {
  const desk = useDesktop();
  if (!desk) return <View testID={testID}><ListGroup>{children}</ListGroup></View>;
  return <Grid min={min} testID={testID}>{Children.toArray(children).map((c, i) => <ListGroup key={i}>{c}</ListGroup>)}</Grid>;
}
