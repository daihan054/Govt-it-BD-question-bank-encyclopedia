import { useLocalSearchParams } from 'expo-router';
import { WrittenCustom } from '@/features/written/ExamScreens';

export default function Screen() {
  const { topic } = useLocalSearchParams<{ topic: string }>();
  return <WrittenCustom key={topic} topic={topic} />;
}
