import { useLocalSearchParams } from 'expo-router';
import { McqTopic } from '@/features/v3/mcq/tiles';

export default function CareTopic() {
  const { topic } = useLocalSearchParams<{ topic: string }>();
  return <McqTopic kind="care" topic={topic} />;
}
