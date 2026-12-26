import { useLocalSearchParams } from 'expo-router';
import { useMemo } from 'react';
import { useIdMaps, useQuestionsByIds } from '@/features/mcq/data';
import { useJobList } from '@/features/mcq/jobs';
import { PracticeView } from '@/features/mcq/PracticeView';
import { joinParam } from '@/features/mcq/routes';

export default function JobScreen() {
  const { name: raw } = useLocalSearchParams<{ name: string[] }>();
  const name = joinParam(raw);
  const all = useJobList();
  const maps = useIdMaps();
  const ids = useMemo(() => (all ? (all.find(j => j.name === name)?.ids ?? []) : null), [all, name]);
  const list = useQuestionsByIds(ids, maps?.mcq ?? null);
  return <PracticeView title={name} list={list} />;
}
