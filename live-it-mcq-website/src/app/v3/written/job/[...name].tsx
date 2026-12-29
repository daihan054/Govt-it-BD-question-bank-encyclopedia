import { useLocalSearchParams } from 'expo-router';
import { joinParam } from '@/features/mcq/routes';
import { V3WJob } from '@/features/v3/written/Job';

export default function Screen() {
  const { name } = useLocalSearchParams<{ name: string[] }>();
  const n = joinParam(name);
  return <V3WJob key={n} name={n} />;
}
