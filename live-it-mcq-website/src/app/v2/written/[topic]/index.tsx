import { useLocalSearchParams } from 'expo-router';
import { V2WrittenTopic } from '@/features/v2/WrittenScreens';

export default function Screen() {
  const { topic } = useLocalSearchParams<{ topic: string }>();
  return <V2WrittenTopic key={topic} topic={topic} />;
}
