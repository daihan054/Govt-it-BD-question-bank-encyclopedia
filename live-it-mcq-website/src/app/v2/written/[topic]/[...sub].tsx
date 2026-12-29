import { useLocalSearchParams } from 'expo-router';
import { wSubFromParam } from '@/lib/wcover';
import { V2WrittenSub } from '@/features/v2/WrittenScreens';
import { joinParam } from '@/features/mcq/routes';

export default function Screen() {
  const params = useLocalSearchParams<{ topic: string; sub: string[] }>();
  const sub = wSubFromParam(joinParam(params.sub));
  return <V2WrittenSub key={params.topic + '\u0000' + sub} topic={params.topic} sub={sub} />;
}
