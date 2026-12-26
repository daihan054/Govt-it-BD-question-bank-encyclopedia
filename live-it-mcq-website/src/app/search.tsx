import { useEffect, useState } from 'react';
import { View } from 'react-native';
import { Button } from '@/components/Button';
import { Input } from '@/components/Input';
import { Page } from '@/components/Page';

import { useIndex, useSearchIndex } from '@/data/queries';
import { isShown, visibleMcqCount } from '@/data/select';
import { useIdMaps, useQuestionsByIds, useSource } from '@/features/mcq/data';
import { PracticeView } from '@/features/mcq/PracticeView';
import { Select } from '@/features/mcq/Select';
import { WrittenHits } from '@/features/mcq/WrittenHits';
import { H1, P } from '@/features/mcq/Blocks';

type Hits = { kind: 'mcq' | 'written'; words: string[]; mcq: string[]; written: string[] };

export default function Search() {
  const index = useIndex().data;
  const search = useSearchIndex();
  const src = useSource();
  const [text, setText] = useState('');
  const [kind, setKind] = useState<'mcq' | 'written'>('mcq');
  const [hits, setHits] = useState<Hits | null>(null);
  const [pending, setPending] = useState(false);

  const run = () => {
    const words = text.toLowerCase().split(/\s+/).filter(Boolean);
    if (!words.length) return;
    if (!search.data) { setPending(true); return; }
    const data = search.data;
    const mcq = data.mcq.filter(([, , source, t]) => isShown(source, src) && words.every(w => t.toLowerCase().includes(w))).map(r => r[0]);
    const written = data.written.filter(([, , q]) => words.every(w => q.toLowerCase().includes(w))).map(r => r[0]);
    setHits({ kind, words, mcq, written });
  };

  useEffect(() => {
    if (pending && search.data) {
      setPending(false);
      run();
    }
  });

  if (hits) return hits.kind === 'written'
    ? <WrittenHits title={'Written সার্চ: ' + hits.words.join(' ')} ids={hits.written} />
    : <McqHits hits={hits} />;

  return (
    <Page>
      <H1>স্মার্ট সার্চ</H1>
      <Input testID="find" value={text} onChangeText={setText} autoFocus onSubmitEditing={run} className="my-2.5 w-full"
        placeholder="যেমন: subnet mask, normalization, মুক্তিযুদ্ধ" />
      <View className="flex-row flex-wrap items-center gap-1">
        <Select testID="kind" value={kind} onChange={v => setKind(v as 'mcq' | 'written')}
          options={[{ value: 'mcq', label: 'MCQ' }, { value: 'written', label: 'Written' }]} />
        <Button variant="primary" testID="go" onPress={run}>খুঁজুন</Button>
      </View>
      <P className="mt-2">{index ? `${visibleMcqCount(index, src)} টি MCQ ও ${index.written.count} টি written প্রশ্নে খোঁজা হবে।` : ' '}</P>
    </Page>
  );
}

function McqHits({ hits }: { hits: Hits }) {
  const maps = useIdMaps();
  const list = useQuestionsByIds(hits.mcq, maps?.mcq ?? null);
  return <PracticeView title={`সার্চ: ${hits.words.join(' ')} — MCQ ${hits.mcq.length} টি, written ${hits.written.length} টি`} list={list} />;
}
