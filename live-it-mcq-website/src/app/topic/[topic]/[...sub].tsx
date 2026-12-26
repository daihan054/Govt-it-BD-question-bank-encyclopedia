import { useLocalSearchParams } from 'expo-router';
import { useMemo } from 'react';
import { useTopicMcq } from '@/data/queries';
import { isShown } from '@/data/select';
import { scopeTitle } from '@/lib/exam';
import { useSource } from '@/features/mcq/data';
import { PracticeView } from '@/features/mcq/PracticeView';
import { ALL_SEGMENT, joinParam } from '@/features/mcq/routes';

export default function SubtopicScreen() {
  const params = useLocalSearchParams<{ topic: string; sub: string[] }>();
  const topic = params.topic;
  const raw = joinParam(params.sub);
  const sub = raw === ALL_SEGMENT ? '' : raw;
  const src = useSource();
  const query = useTopicMcq(topic);
  const list = useMemo(() => {
    const data = query.data ?? (query.isError ? [] : undefined);
    return data?.filter(q => isShown(q.source, src) && (!sub || q.sub === sub));
  }, [query.data, query.isError, src, sub]);
  const scope = useMemo(() => ({ topic, sub }), [topic, sub]);
  return <PracticeView key={topic + '\u0000' + sub} title={scopeTitle(topic, sub)} list={list} scope={scope} />;
}
