import { useRouter, type Href } from 'expo-router';
import { V4_WEAK_MCQ, v4McqCare, v4McqJobs, v4McqRead } from '@/lib/v4paths';
import { Segmented } from '../../kit';
import { CARE } from './copy';

export type McqMode = 'care' | 'read' | 'jobs' | 'weak';

const TO: Record<McqMode, () => string> = { care: () => v4McqCare(), read: () => v4McqRead(), jobs: () => v4McqJobs(), weak: () => V4_WEAK_MCQ };

/* the MCQ hub's segmented header across the four ways in; a segment changes the URL (the hub lands on Subject Care) */
export function McqModes({ value }: { value: McqMode }) {
  const router = useRouter();
  const options = (Object.keys(CARE.mode) as McqMode[]).map(m => ({ value: m, label: CARE.mode[m], testID: `hub-${m}` }));
  return (
    <Segmented<McqMode> label={CARE.modes} options={options} value={value} testID="v4-mcq-modes"
      onChange={m => { if (m !== value) router.push(TO[m]() as Href); }} />
  );
}
