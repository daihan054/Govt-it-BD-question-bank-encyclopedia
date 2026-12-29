import { useLocalSearchParams } from 'expo-router';
import { WTopicSubs } from '@/features/v3/written/Topic';

export default function Screen() {
  const { topic } = useLocalSearchParams<{ topic: string }>();
  return <WTopicSubs key={topic} topic={topic} kind="read" />;
}
