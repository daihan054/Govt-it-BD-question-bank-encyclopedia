import { View } from 'react-native';
import { visibleMcqCount } from '@/data/select';
import { useSearch, type SearchKind } from '@/features/mcq/useSearch';
import { Btn, ErrorState, Segmented, SearchField, SkeletonCard, SourceChip, T, useDesktop } from '../../kit';
import { PageHeader } from '../../shell/PageHeader';
import type { ScreenProps } from '../../shell/types';
import { TCOPY } from './copy';
import { McqHits4, WrittenHits4 } from './SearchHits';

const C = TCOPY.search;

/* /v4/search: one field, MCQ / Written, the hits in place under the field (same filter as v3 useSearch: each kind follows its source) */
export function Search4(_: ScreenProps) {
  const { index, src, wCount, text, setText, kind, setKind, hits, run, pending, failed, retry } = useSearch();
  const desk = useDesktop();
  return (
    <>
      <PageHeader title={C.title} chip={<><SourceChip kind="mcq" /><SourceChip kind="written" /></>} />
      <View className="gap-3" testID="search-form">
        {/* desktop: the field, MCQ / Written and Search share one row */}
        <View className={desk ? 'flex-row flex-wrap items-center gap-3' : 'gap-3'}>
          <SearchField value={text} onChangeText={setText} label={C.field} placeholder={C.placeholder} onSubmit={run} autoFocus
            className={desk ? 'min-w-[280px] flex-1' : undefined} />
          <View className="flex-row flex-wrap items-center gap-3">
            <Segmented<SearchKind> testID="kind" label={C.kind} value={kind} onChange={setKind}
              options={[{ value: 'mcq', label: C.mcq }, { value: 'written', label: C.written }]} />
            <Btn variant="primary" icon="search" testID="go" onPress={run}>{C.go}</Btn>
          </View>
        </View>
        <T v="label" tone="sub" testID="search-scope">{index && wCount !== undefined ? C.scope(visibleMcqCount(index, src), wCount) : ' '}</T>
      </View>
      {failed ? <View className="mt-5"><ErrorState onRetry={retry} testID="search-error" /></View> : null}
      {pending ? <View className="mt-5" testID="search-pending"><SkeletonCard /></View> : null}
      {hits ? (
        <View className="mt-5" testID="search-hits">
          <T v="label" b tone="sub" testID="search-sum">{C.sum(hits.mcq.length, hits.written.length)}</T>
          {hits.kind === 'written'
            ? <WrittenHits4 key={'w' + hits.words.join(' ')} title={C.wTitle(hits.words)} ids={hits.written} />
            : <McqHits4 key={'m' + hits.words.join(' ')} title={C.mcqTitle(hits.words, hits.mcq.length, hits.written.length)} ids={hits.mcq} />}
        </View>
      ) : null}
    </>
  );
}
