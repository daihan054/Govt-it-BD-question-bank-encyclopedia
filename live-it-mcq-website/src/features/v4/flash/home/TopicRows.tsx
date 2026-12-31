import { View } from 'react-native';
import type { TopicRow } from '@/features/flash/useDeck';
import { tn } from '@/lib/bn';
import { v4FlashReview } from '@/lib/v4paths';
import { ListGroup, ListRow, Meter, Section, T, Tag } from '../../kit';
import { FH } from './copy';

/* one subject: a link to a review of its due cards, or a quiet row when none is due */
function Row({ r }: { r: TopicRow }) {
  const name = tn(r.topic);
  const id = `flash-topic-${r.topic}`;
  const meter = <Meter value={r.total ? r.due / r.total : 0} label={FH.topicDue(r.due, r.total)} hideValue tone={r.due ? 'blue' : 'ok'} testID={`${id}-meter`} />;
  if (r.due) {
    return (
      <ListRow href={v4FlashReview(r.topic)} testID={id} label={FH.topicLabel(name, r.due, r.total)}
        title={<T v="body" b numberOfLines={1}>{name}</T>} meta={meter} />
    );
  }
  return (
    <View testID={id} className="min-h-[56px] flex-row items-center gap-3 px-4 py-2.5">
      <View className="min-w-0 flex-1 gap-0.5">
        <T v="body" b tone="sub" numberOfLines={1}>{name}</T>
        {meter}
      </View>
      <Tag label={FH.nothingDue} tone="ok" />
    </View>
  );
}

/* the subjects with cards still being learned, most due first */
export function TopicRows({ topics }: { topics: TopicRow[] }) {
  return (
    <Section title={FH.topics} testID="flash-topics">
      {topics.length ? (
        <ListGroup>{topics.map(r => <Row key={r.topic} r={r} />)}</ListGroup>
      ) : <T v="label" tone="sub">{FH.allMastered}</T>}
    </Section>
  );
}
