import { Redirect, useLocalSearchParams } from 'expo-router';
import { useIdMaps, useQuestionsByIds } from '@/features/mcq/data';
import { PracticeView } from '@/features/mcq/PracticeView';
import { useSnapshot } from '@/features/mcq/useSnapshot';
import { useWrongIds } from '@/features/mcq/wrongLists';

export default function WrongList() {
  const { kind } = useLocalSearchParams<{ kind: string }>();
  const ids = useSnapshot(useWrongIds());
  const maps = useIdMaps();
  const list = useQuestionsByIds(ids ? (kind === 'due' ? ids.due : ids.all) : null, maps?.mcq ?? null);
  if (kind !== 'due' && kind !== 'all') return <Redirect href="/wrong" />;
  return <PracticeView title={kind === 'due' ? 'Today\'s revision' : 'All wrong and skipped questions'} list={list} />;
}
