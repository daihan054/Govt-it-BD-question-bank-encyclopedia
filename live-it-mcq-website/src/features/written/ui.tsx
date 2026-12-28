import type { ReactNode } from 'react';
import { Alert, Platform, View } from 'react-native';
import { cn } from '@/components/cn';
import { Pill } from '@/components/Pill';
import { RowProvider } from '@/components/Txt';

export function QBox({ children, className, testID = 'wq' }: { children?: ReactNode; className?: string; testID?: string }) {
  return <View className={cn('mb-3 rounded-xl border border-line bg-card p-4', className)} testID={testID}>{children}</View>;
}

export function QHead({ children }: { children?: ReactNode }) {
  return (
    <View className="mb-2 flex-row flex-wrap justify-between gap-2">
      <RowProvider value>{children}</RowProvider>
    </View>
  );
}

export function Expl({ children, top = 'mt-2.5', className, testID = 'wexpl' }: {
  children?: ReactNode; top?: string; className?: string; testID?: string;
}) {
  return <View className={cn(top, 'rounded-r-lg border-l-[3px] border-blue bg-soft px-3 py-2.5', className)} testID={testID}>{children}</View>;
}

export const AskedPill = ({ asked }: { asked: number }) => (asked > 1 ? <Pill tone="ok">Asked in {asked} exams</Pill> : null);

export function ExamTags({ exams }: { exams?: string[] }) {
  if (!exams || !exams.length) return null;
  return (
    <View className="mb-1 mt-2 flex-row flex-wrap gap-1.5" testID="wexams">
      <RowProvider value>{exams.map((e, i) => <Pill key={i}>{'📝 ' + e}</Pill>)}</RowProvider>
    </View>
  );
}

export const qCount = (n: number) => `${n} question${n === 1 ? '' : 's'}`;

export const alertBox = (text: string) => {
  if (Platform.OS === 'web') window.alert(text);
  else Alert.alert(text);
};

export const confirmBox = (text: string): boolean => (Platform.OS === 'web' ? window.confirm(text) : true);
