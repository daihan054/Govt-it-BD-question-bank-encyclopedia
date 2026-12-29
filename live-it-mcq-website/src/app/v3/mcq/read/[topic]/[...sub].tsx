import { useLocalSearchParams } from 'expo-router';
import { joinParam } from '@/features/mcq/routes';
import { v3McqSub } from '@/lib/v3paths';
import { ReadSub } from '@/features/v3/mcq/ReadSub';

export default function ReadSubtopic() {
  const params = useLocalSearchParams<{ topic: string; sub: string[] }>();
  return <ReadSub topic={params.topic} sub={v3McqSub(joinParam(params.sub))} />;
}
