import { useLocalSearchParams } from 'expo-router';
import { WrittenRead } from '@/features/written/ListScreens';

export default function Screen() {
  const { topic, sub } = useLocalSearchParams<{ topic: string; sub: string }>();
  return <WrittenRead key={topic + '\u0000' + sub} topic={topic} sub={sub} />;
}
