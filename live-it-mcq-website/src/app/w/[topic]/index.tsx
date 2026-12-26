import { useLocalSearchParams } from 'expo-router';
import { WrittenTopic } from '@/features/written/HomeScreens';

export default function Screen() {
  const { topic } = useLocalSearchParams<{ topic: string }>();
  return <WrittenTopic key={topic} topic={topic} />;
}
