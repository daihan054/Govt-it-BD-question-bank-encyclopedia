import { View } from 'react-native';
import { Button } from '@/components/Button';
import { Input } from '@/components/Input';
import { Page } from '@/components/Page';

import { visibleMcqCount } from '@/data/select';
import { useIdMaps, useQuestionsByIds } from '@/features/mcq/data';
import { PracticeView } from '@/features/mcq/PracticeView';
import { Select } from '@/features/mcq/Select';
import { WrittenHits } from '@/features/mcq/WrittenHits';
import { H1, P } from '@/features/mcq/Blocks';
import { useSearch, type SearchHits } from '@/features/mcq/useSearch';

export default function Search() {
  const { index, src, wCount, text, setText, kind, setKind, hits, run } = useSearch();

  if (hits) return hits.kind === 'written'
    ? <WrittenHits title={'Written search: ' + hits.words.join(' ')} ids={hits.written} />
    : <McqHits hits={hits} />;

  return (
    <Page>
      <H1>Smart Search</H1>
      <Input testID="find" value={text} onChangeText={setText} autoFocus onSubmitEditing={run} className="my-2.5 w-full"
        placeholder="e.g. subnet mask, normalization, মুক্তিযুদ্ধ" />
      <View className="flex-row flex-wrap items-center gap-1">
        <Select testID="kind" value={kind} onChange={v => setKind(v as 'mcq' | 'written')}
          options={[{ value: 'mcq', label: 'MCQ' }, { value: 'written', label: 'Written' }]} />
        <Button variant="primary" testID="go" onPress={run}>Search</Button>
      </View>
      <P className="mt-2">{index && wCount !== undefined ? `Searches ${visibleMcqCount(index, src)} MCQ and ${wCount} written questions.` : ' '}</P>
    </Page>
  );
}

function McqHits({ hits }: { hits: SearchHits }) {
  const maps = useIdMaps();
  const list = useQuestionsByIds(hits.mcq, maps?.mcq ?? null);
  return <PracticeView title={`Search: ${hits.words.join(' ')} · MCQ ${hits.mcq.length}, written ${hits.written.length}`} list={list} />;
}
