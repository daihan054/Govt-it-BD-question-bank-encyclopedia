import { useMemo } from 'react';
import { useWindowDimensions, View } from 'react-native';
import { cn } from '@/components/cn';
import { ListPage } from '@/components/ListPage';
import type { JobRow } from '@/features/mcq/jobs';
import { jobCat, jobLines, jobTaker, type JobCat, type JobLine } from '@/lib/jobGroups';
import { addedOn, jobCount, useJobsView, type JobKind, type JobSort } from '@/features/v3/useJobsView';
import { V4_PROFILE, v4McqJob, v4WJob } from '@/lib/v4paths';
import { BAR, Btn, COPY, EmptyState, ListRow, SearchField, Segmented, SkeletonRows, SourceChip, T, Title, useDesktop } from '../kit';
import { PageHeader } from '../shell/PageHeader';
import { JCOPY } from './copy';
import { FilterSelect } from './FilterSelect';
import { useJobFilters } from './useJobFilters';

const SORTS: JobSort[] = ['date', 'old', 'added'];

/* a filter changes the whole list, so the page stays where it is: by default FlashList keeps the row that was on top in view
   and would scroll far down when a filter is cleared */
const STAY = { disabled: true } as const;

/* /v4/mcq/jobs and /v4/written/jobs: the exams that have questions of one kind. Filters: category, exam year and exam taker (dropdowns, kept in
   ?cat=, ?year= and ?by=, each with the number of exams it gives), a text search and the sort (?find=, ?sort=). In date order the
   exams stand under a heading per year (one chosen year needs no heading, one chosen category no name on its rows). One whole-row link per exam with its count (and the date it was added under
   "Recently added"). On desktop two exams share a line when each gets about 400 px, read left to right. */
export function JobsList({ kind }: { kind: JobKind }) {
  const { all, list: found, sort, setSort, find, setFind, src } = useJobsView(kind);
  const known = useMemo(() => new Set((all ?? []).map(jobTaker)), [all]);
  const { list, cats, years, takers, all: every, cat, year, taker, set, clear } = useJobFilters(found, known);
  const hrefOf = kind === 'mcq' ? v4McqJob : v4WJob;

  const desk = useDesktop();
  const wide = useWindowDimensions().width - BAR.side >= 840;
  const cols = desk && wide ? 2 : 1;
  const lines = useMemo(() => jobLines(list, cols, sort !== 'added' && !year), [list, cols, sort, year]);
  const active = [cat && JCOPY.cat[cat], year && JCOPY.year(year), taker && JCOPY.taker(taker)].filter(Boolean) as string[];
  const narrowed = !!all && (active.length > 0 || !!find.trim());

  const header = (
    <View testID="jobs-head">
      <PageHeader title={JCOPY.title(kind)} chip={<SourceChip kind={kind} />} />
      <T tone="sub" testID="jobs-intro">{JCOPY.intro(all ? all.length : null, JCOPY.order[sort], kind)}</T>
      <View className={cn('mt-3 gap-3', desk && 'flex-row flex-wrap items-center')}>
        <SearchField value={find} onChangeText={setFind} label={JCOPY.find} placeholder={JCOPY.findHint} testID="find"
          className={desk ? 'w-[400px] max-w-full' : undefined} />
        <Segmented<JobSort> label={JCOPY.sort.label} value={sort} onChange={setSort} testID="job-sort"
          options={SORTS.map(s => ({ value: s, label: JCOPY.sort[s], testID: `sort-${s}` }))} />
      </View>
      {all && all.length ? (
        <View className="mt-3 flex-row flex-wrap gap-3">
          <FilterSelect label={JCOPY.catLabel} value={cat} onChange={v => set({ cat: v as JobCat | '' })} testID="job-cat"
            options={[{ value: '', label: JCOPY.chip(JCOPY.allCats, every.cat) }, ...cats.map(c => ({ value: c.value, label: JCOPY.chip(JCOPY.cat[c.value], c.n) }))]} />
          <FilterSelect label={JCOPY.yearLabel} value={year} onChange={v => set({ year: v })} testID="job-year"
            options={[{ value: '', label: JCOPY.chip(JCOPY.allYears, every.year) }, ...years.map(y => ({ value: y.value, label: JCOPY.chip(JCOPY.year(y.value), y.n) }))]} />
          <FilterSelect label={JCOPY.takerLabel} value={taker} onChange={v => set({ taker: v })} testID="job-by"
            options={[{ value: '', label: JCOPY.chip(JCOPY.allTakers, every.taker) }, ...takers.map(t => ({ value: t.value, label: JCOPY.chip(JCOPY.taker(t.value), t.n) }))]} />
        </View>
      ) : null}
      {narrowed ? (
        <View className="mt-1 min-h-[44px] flex-row flex-wrap items-center justify-between gap-x-3" aria-live="polite">
          <T b testID="jobs-found">{JCOPY.found(list.length, all.length, active)}</T>
          {active.length ? <Btn variant="ghost" onPress={clear} testID="jobs-clear">{JCOPY.reset}</Btn> : null}
        </View>
      ) : null}
      <View className="h-3" />
      {!all ? <SkeletonRows /> : null}
    </View>
  );

  return (
    <ListPage<JobLine<JobRow>>
      wide={desk}
      data={lines}
      keyExtractor={l => l.key}
      getItemType={l => ('head' in l ? 'head' : 'row')}
      header={header}
      maintainVisibleContentPosition={STAY}
      extraData={sort + cat + taker}
      renderItem={({ item: line, index }) => {
        if ('head' in line) {
          return (
            <View testID="job-year-head" className={cn('flex-row items-baseline gap-2 pb-2', index > 0 && 'pt-3')}>
              <Title level={2}>{JCOPY.year(line.head)}</Title>
              <T v="label" tone="sub">{JCOPY.yearCount(line.n)}</T>
            </View>
          );
        }
        return (
          <View className={cn('overflow-hidden border-x border-line bg-card', cols > 1 && 'flex-row', line.first ? 'rounded-t-xl border-t' : 'border-t', line.last && 'mb-3 rounded-b-xl border-b')}>
            {line.jobs.map((job, i) => (
              <View key={job.name} className={cols > 1 ? cn('min-w-0 flex-1', i > 0 && 'border-l border-line') : undefined}>
                <ListRow testID="job-row" href={hrefOf(job.name)} title={cols > 1 ? <T b>{job.name}</T> : job.name} className={cols > 1 ? 'flex-grow' : undefined}
                  meta={cat && (taker || !job.et) && sort !== 'added' ? undefined : (
                    <View className="flex-row flex-wrap gap-x-3">
                      {cat ? null : <T v="caption" tone="sub" testID="job-cat-name">{JCOPY.cat[jobCat(job.name)]}</T>}
                      {!taker && job.et ? <T v="caption" tone="sub" testID="job-taker">{JCOPY.takenBy(job.et)}</T> : null}
                      {sort === 'added' && job.added ? <T v="caption" tone="sub" testID="job-added">{JCOPY.added(addedOn(job.added))}</T> : null}
                    </View>
                  )}
                  right={<T v="label" tone="sub" testID="job-count">{JCOPY.count(jobCount(job, kind), kind)}</T>} />
              </View>
            ))}
            {line.jobs.length < cols ? <View className="min-w-0 flex-1 border-l border-line" /> : null}
          </View>
        );
      }}
      empty={!all ? null : !all.length && src !== 'both' ? <SourceEmpty kind={kind} src={src} />
        : <EmptyState title={JCOPY.none} note={active.length ? JCOPY.noneNote : undefined} />}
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
