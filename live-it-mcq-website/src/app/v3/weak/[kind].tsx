import { Redirect, useLocalSearchParams, type Href } from 'expo-router';
import { WeakMcq } from '@/features/v3/weak/WeakMcq';
import { WeakWritten } from '@/features/v3/weak/WeakWritten';
import { V3_WEAK_MCQ } from '@/lib/v3paths';

/* /v3/weak/mcq and /v3/weak/written in one route, so their shared parts stay in this chunk and out of __common */
export default function WeakScreen() {
  const kind = useLocalSearchParams<{ kind: string }>().kind;
  if (kind === 'mcq') return <WeakMcq />;
  if (kind === 'written') return <WeakWritten />;
  return <Redirect href={V3_WEAK_MCQ as Href} />;
}
