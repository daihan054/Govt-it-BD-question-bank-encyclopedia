import type { ReactNode } from 'react';
import { View } from 'react-native';
import { Txt } from './Txt';

export function Band({ children }: { children: ReactNode }) {
  return (
    <View className="mb-3 mt-[18px] rounded-lg bg-blue p-2" testID="band">
      <Txt semi tone="text-white" className="text-center">{children}</Txt>
    </View>
  );
}
