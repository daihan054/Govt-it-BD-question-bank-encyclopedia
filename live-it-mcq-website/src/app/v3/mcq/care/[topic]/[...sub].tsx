import { useLocalSearchParams } from 'expo-router';
import { joinParam } from '@/features/mcq/routes';
import { v3McqSub } from '@/lib/v3paths';
import { CareSub } from '@/features/v3/mcq/CareSub';

export default function CareSubtopic() {
  const params = useLocalSearchParams<{ topic: string; sub: string[] }>();
  return <CareSub topic={params.topic} sub={v3McqSub(joinParam(params.sub))} />;
}
