import { useLocalSearchParams } from 'expo-router';
import { joinParam } from '@/features/mcq/routes';
import { wSubFromParam } from '@/lib/wcover';
import { V3WCareSub } from '@/features/v3/written/CareSub';

export default function Screen() {
  const { topic, sub } = useLocalSearchParams<{ topic: string; sub: string[] }>();
  const s = wSubFromParam(joinParam(sub));
  return <V3WCareSub key={topic + '\u0000' + s} topic={topic} sub={s} />;
}
