import { View } from 'react-native';
import { cn } from '@/components/cn';
import { ListPage } from '@/components/ListPage';
import type { JobRow } from '@/features/mcq/jobs';
import { addedOn, jobCount, useJobsView, type JobKind, type JobSort } from '@/features/v3/useJobsView';
import { V4_PROFILE, v4McqJob, v4WJob } from '@/lib/v4paths';
import { Btn, COPY, EmptyState, ListRow, SearchField, Segmented, SkeletonRows, SourceChip, T } from '../kit';
import { PageHeader } from '../shell/PageHeader';
import { JCOPY } from './copy';

const SORTS: JobSort[] = ['date', 'old', 'added'];

/* /v4/mcq/jobs and /v4/written/jobs: the exams that have questions of one kind, a text filter, the sort kept in ?sort=,
   one whole-row link per exam with its count (and the date it was added under "Recently added") */
export function JobsList({ kind }: { kind: JobKind }) {
  const { all, list, sort, setSort, find, setFind, src } = useJobsView(kind);
  const hrefOf = kind === 'mcq' ? v4McqJob : v4WJob;

  const header = (
    <View testID="jobs-head">
      <PageHeader title={JCOPY.title(kind)} chip={<SourceChip kind={kind} />} />
      <T tone="sub" testID="jobs-intro">{JCOPY.intro(all ? all.length : null, JCOPY.order[sort], kind)}</T>
      <View className="mt-3 gap-3">
        <Segmented<JobSort> label={JCOPY.sort.label} value={sort} onChange={setSort} testID="job-sort"
          options={SORTS.map(s => ({ value: s, label: JCOPY.sort[s], testID: `sort-${s}` }))} />
        <SearchField value={find} onChangeText={setFind} label={JCOPY.find} placeholder={JCOPY.findHint} testID="find" />
      </View>
      <View className="h-3" />
      {!all ? <SkeletonRows /> : null}
    </View>
  );

  return (
    <ListPage<JobRow>
      data={list}
      keyExtractor={j => j.name}
      header={header}
      extraData={sort}
      renderItem={({ item, index }) => {
        const first = index === 0, last = index === list.length - 1;
        return (
          <View className={cn('overflow-hidden border-x border-line bg-card', first ? 'rounded-t-xl border-t' : 'border-t', last && 'mb-3 rounded-b-xl border-b')}>
            <ListRow testID="job-row" href={hrefOf(item.name)} title={item.name}
              meta={sort === 'added' && item.added ? <T v="caption" tone="sub" testID="job-added">{JCOPY.added(addedOn(item.added))}</T> : undefined}
              right={<T v="label" tone="sub" testID="job-count">{JCOPY.count(jobCount(item, kind), kind)}</T>} />
          </View>
        );
      }}
      empty={!all ? null : !all.length && src !== 'both' ? <SourceEmpty kind={kind} src={src} /> : <EmptyState title={JCOPY.none} />}
    />
  );
}

/* nothing from the chosen question source (Job Solutions come from exam tags, so 'practice' is usually empty) */
export function SourceEmpty({ kind, src }: { kind: JobKind; src: string }) {
  return (
    <EmptyState testID="jobs-src-empty" title={JCOPY.srcNone} note={JCOPY.srcNote(kind, COPY.source.names[src] ?? src)}
      action={<Btn href={V4_PROFILE} icon="gear" testID="jobs-src-settings">{JCOPY.srcGo}</Btn>} />
  );
}
