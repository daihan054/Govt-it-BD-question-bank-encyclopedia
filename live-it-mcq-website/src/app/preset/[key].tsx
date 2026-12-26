import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useRef } from 'react';
import { Page } from '@/components/Page';
import { SkeletonCard } from '@/components/Skeleton';
import { PRESETS, presetExam } from '@/lib/exam';
import { progress } from '@/lib/history';
import { examPool, visibleBank } from '@/lib/settings';
import { getSettings, progressStore } from '@/state/store';
import { useTopicsMcq } from '@/features/mcq/data';
import { startExam } from '@/features/mcq/startExam';

/* #/preset/<key>: builds the day's (or a fresh) model test and opens it */
export default function PresetScreen() {
  const { key } = useLocalSearchParams<{ key: string }>();
  const router = useRouter();
  const preset = PRESETS[key];
  const bank = useTopicsMcq(preset ? Object.keys(preset.quota) : null).data;
  const started = useRef(false);

  useEffect(() => {
    if (!preset) { router.replace('/'); return; }
    if (!bank || started.current) return;
    started.current = true;
    const s = getSettings(), p = progressStore.getState();
    const pool = examPool(visibleBank(bank, s));
    startExam(presetExam(key, pool, preset.daily ? null : progress(p.results, p.practice)), router, true);
  }, [bank, key, preset, router]);

  return <Page><SkeletonCard /></Page>;
}
