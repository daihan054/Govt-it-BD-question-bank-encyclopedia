import { useIdMaps, useQuestionsByIds } from './data';
import { PracticeView } from './PracticeView';

export function FavoriteMcq({ ids }: { ids: string[] }) {
  const maps = useIdMaps();
  const list = useQuestionsByIds(ids, maps?.mcq ?? null);
  return <PracticeView title="Favourite MCQs" list={list} />;
}
