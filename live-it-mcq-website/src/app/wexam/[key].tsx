import { useLocalSearchParams } from 'expo-router';
import { WrittenPreset } from '@/features/written/ExamScreens';

export default function Screen() {
  const { key } = useLocalSearchParams<{ key: string }>();
  return <WrittenPreset which={key} />;
}
