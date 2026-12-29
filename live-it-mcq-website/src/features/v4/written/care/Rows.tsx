import { Children, type ReactNode } from 'react';
import { View } from 'react-native';
import { ListGroup, useDesktop } from '../../kit';

/* rows as one grouped list on a phone, a 3-column card grid on desktop */
export function RowGrid({ children, testID }: { children: ReactNode; testID?: string }) {
  const desk = useDesktop();
  if (!desk) return <View testID={testID}><ListGroup>{children}</ListGroup></View>;
  return (
    <View testID={testID} className="flex-row flex-wrap gap-3">
      {Children.toArray(children).map((c, i) => (
        <View key={i} className="w-[calc(33.333%-8px)] overflow-hidden rounded-xl border border-line bg-card">{c}</View>
      ))}
    </View>
  );
}
