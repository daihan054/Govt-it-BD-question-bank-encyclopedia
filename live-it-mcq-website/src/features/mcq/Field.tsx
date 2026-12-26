import type { ReactNode } from 'react';
import { View } from 'react-native';
import { Txt } from '@/components/Txt';

/* <label>text <input></label> of the old pages */
export function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <View className="flex-row items-center gap-1.5">
      <Txt>{label}</Txt>
      {children}
    </View>
  );
}
