import { Children, useState, type ReactNode } from 'react';
import { Platform, useWindowDimensions, View } from 'react-native';
import { RowProvider } from './Txt';

export type GridProps = { min?: number; gap?: number; fit?: boolean; className?: string; children?: ReactNode; testID?: string };

export function Grid({ min = 220, gap = 12, fit, className, children, testID }: GridProps) {
  const win = useWindowDimensions().width;
  const [width, setWidth] = useState(Math.min(win, 980) - 28);
  const content = <RowProvider value={false}>{children}</RowProvider>;
  if (Platform.OS === 'web') {
    const style = { display: 'grid', gap, gridTemplateColumns: `repeat(${fit ? 'auto-fit' : 'auto-fill'},minmax(${min}px,1fr))` };
    return <div className={className} style={style} data-testid={testID}>{content}</div>;
  }
  const items = Children.toArray(children);
  const fitCols = Math.max(1, Math.floor((width + gap) / (min + gap)));
  const cols = fit ? Math.min(fitCols, Math.max(1, items.length)) : fitCols;
  const itemWidth = (width - gap * (cols - 1)) / cols;
  return (
    <View className={className} testID={testID} style={{ flexDirection: 'row', flexWrap: 'wrap', gap }}
      onLayout={e => setWidth(e.nativeEvent.layout.width)}>
      <RowProvider value={false}>
        {items.map((child, i) => <View key={i} style={{ width: itemWidth }}>{child}</View>)}
      </RowProvider>
    </View>
  );
}
