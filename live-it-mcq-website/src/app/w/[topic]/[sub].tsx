import { useLocalSearchParams } from 'expo-router';
import { WrittenTopicPractice } from '@/features/written/ListScreens';

export default function Screen() {
  const { topic, sub } = useLocalSearchParams<{ topic: string; sub: string }>();
  return <WrittenTopicPractice topic={topic} sub={sub} />;
}
