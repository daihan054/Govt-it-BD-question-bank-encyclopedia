import { useMemo } from 'react';
import { useWindowDimensions, View } from 'react-native';
import { cn } from '@/components/cn';
import { ListPage } from '@/components/ListPage';
import type { JobRow } from '@/features/mcq/jobs';
import { addedOn, jobCount, useJobsView, type JobKind, type JobSort } from '@/features/v3/useJobsView';
import { V4_PROFILE, v4McqJob, v4WJob } from '@/lib/v4paths';
import { BAR, Btn, COPY, EmptyState, ListRow, SearchField, Segmented, SkeletonRows, SourceChip, T, useDesktop } from '../kit';
import { PageHeader } from '../shell/PageHeader';
import { JCOPY } from './copy';

const SORTS: JobSort[] = ['date', 'old', 'added'];

/* /v4/mcq/jobs and /v4/written/jobs: the exams that have questions of one kind, a text filter, the sort kept in ?sort=,
   one whole-row link per exam with its count (and the date it was added under "Recently added"). On desktop two exams
   share a line when each gets about 400 px, read left to right, so the newest stay at the top. */
export function JobsList({ kind }: { kind: JobKind }) {
  const { all, list, sort, setSort, find, setFind, src } = useJobsView(kind);
  const hrefOf = kind === 'mcq' ? v4McqJob : v4WJob;

  const desk = useDesktop();
  const wide = useWindowDimensions().width - BAR.side >= 840;
  const cols = desk && wide ? 2 : 1;
  const lines = useMemo(() => {
    const out: JobRow[][] = [];
    for (let i = 0; i < list.length; i += cols) out.push(list.slice(i, i + cols));
    return out;
  }, [list, cols]);

  const header = (
    <View testID="jobs-head">
      <PageHeader title={JCOPY.title(kind)} chip={<SourceChip kind={kind} />} />
      <T tone="sub" testID="jobs-intro">{JCOPY.intro(all ? all.length : null, JCOPY.order[sort], kind)}</T>
      <View className={cn('mt-3 gap-3', desk && 'flex-row flex-wrap items-center')}>
        <Segmented<JobSort> label={JCOPY.sort.label} value={sort} onChange={setSort} testID="job-sort"
          options={SORTS.map(s => ({ value: s, label: JCOPY.sort[s], testID: `sort-${s}` }))} />
        <SearchField value={find} onChangeText={setFind} label={JCOPY.find} placeholder={JCOPY.findHint} testID="find"
          className={desk ? 'w-[400px] max-w-full' : undefined} />
      </View>
      <View className="h-3" />
      {!all ? <SkeletonRows /> : null}
    </View>
  );

  return (
    <ListPage<JobRow[]>
      wide={desk}
      data={lines}
      keyExtractor={l => l[0].name}
      header={header}
      extraData={sort}
      renderItem={({ item: line, index }) => {
        const first = index === 0, last = index === lines.length - 1;
        return (
          <View className={cn('overflow-hidden border-x border-line bg-card', cols > 1 && 'flex-row', first ? 'rounded-t-xl border-t' : 'border-t', last && 'mb-3 rounded-b-xl border-b')}>
            {line.map((job, i) => (
              <View key={job.name} className={cols > 1 ? cn('min-w-0 flex-1', i > 0 && 'border-l border-line') : undefined}>
                <ListRow testID="job-row" href={hrefOf(job.name)} title={cols > 1 ? <T b>{job.name}</T> : job.name} className={cols > 1 ? 'flex-grow' : undefined}
                  meta={sort === 'added' && job.added ? <T v="caption" tone="sub" testID="job-added">{JCOPY.added(addedOn(job.added))}</T> : undefined}
                  right={<T v="label" tone="sub" testID="job-count">{JCOPY.count(jobCount(job, kind), kind)}</T>} />
              </View>
            ))}
            {line.length < cols ? <View className="min-w-0 flex-1 border-l border-line" /> : null}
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
