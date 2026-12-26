import type { ReactNode } from 'react';
import { View, type StyleProp, type ViewStyle } from 'react-native';

export function GestureRoot({ style, children }: { style?: StyleProp<ViewStyle>; children?: ReactNode }) {
  return <View style={style}>{children}</View>;
}
