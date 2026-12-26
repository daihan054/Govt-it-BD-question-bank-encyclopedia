import { useLocalSearchParams } from 'expo-router';
import { WrittenRead } from '@/features/written/ListScreens';

export default function Screen() {
  const { topic, sub, page } = useLocalSearchParams<{ topic: string; sub: string; page: string }>();
  return <WrittenRead key={topic + '\u0000' + sub + '\u0000' + page} topic={topic} sub={sub} page={+page || 0} />;
}
