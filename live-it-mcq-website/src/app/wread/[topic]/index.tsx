import { useLocalSearchParams } from 'expo-router';
import { WrittenRead } from '@/features/written/ListScreens';

export default function Screen() {
  const { topic } = useLocalSearchParams<{ topic: string }>();
  return <WrittenRead key={topic} topic={topic} />;
}
