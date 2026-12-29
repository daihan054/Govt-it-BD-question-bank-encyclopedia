import { useLocalSearchParams } from 'expo-router';
import { joinParam } from '@/features/mcq/routes';
import { McqJob } from '@/features/v3/mcq/Job';

export default function McqJobScreen() {
  const { name } = useLocalSearchParams<{ name: string[] }>();
  return <McqJob name={joinParam(name)} />;
}
