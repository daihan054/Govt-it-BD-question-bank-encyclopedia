import { View } from 'react-native';
import { Button, TextLink } from '@/components/Button';
import { Row } from '@/components/Row';
import { Input } from '@/components/Input';
import { ListPage } from '@/components/ListPage';
import { Skeleton } from '@/components/Skeleton';
import { Muted, Txt } from '@/components/Txt';
import { cn } from '@/components/cn';
import type { JobRow } from '@/features/mcq/jobs';
import { H1, P } from '@/features/mcq/Blocks';
import { addedOn, jobCount as countOf, useJobsView, type JobKind } from './useJobsView';

export type { JobKind };

/* /v3 job solutions: one kind only (MCQ or written), a row per exam that has questions of that kind */
export function JobsList({ kind, hrefOf }: { kind: JobKind; hrefOf: (name: string) => string }) {
  const { all, list, sort, setSort, find, setFind, src } = useJobsView(kind);

  const header = (
    <>
      <H1>{kind === 'mcq' ? 'Job Solutions · MCQ' : 'Job Solutions · Written'}</H1>
      <P>{all ? all.length : '…'} exams, {sort === 'added' ? 'most recently added to the bank first' : sort === 'old' ? 'oldest exam date first' : 'newest exam date first'}. Shows the {kind === 'mcq' ? 'MCQ' : 'written'} questions the bank has for each exam.</P>
      <Row className="mt-1" testID="job-sort">
        <Button size="sm" variant={sort === 'date' ? 'primary' : 'default'} onPress={() => setSort('date')} testID="sort-date" aria-pressed={sort === 'date'}>Newest first</Button>
        <Button size="sm" variant={sort === 'old' ? 'primary' : 'default'} onPress={() => setSort('old')} testID="sort-old" aria-pressed={sort === 'old'}>Oldest first</Button>
        <Button size="sm" variant={sort === 'added' ? 'primary' : 'default'} onPress={() => setSort('added')} testID="sort-added" aria-pressed={sort === 'added'}>Recently added</Button>
      </Row>
      <Input testID="find" value={find} onChangeText={setFind} placeholder="e.g. Bangladesh Bank, BPSC, 2025" className="my-2.5 w-full" />
      {!all && <View className="gap-3 rounded-xl border border-line bg-card p-4"><Skeleton /><Skeleton /><Skeleton /></View>}
    </>
  );

  return (
    <ListPage<JobRow>
      data={list}
      keyExtractor={j => j.name}
      header={header}
      renderItem={({ item, index }) => {
        const first = index === 0, last = index === list.length - 1;
        return (
          <View testID="job-row" className={cn('border-x border-line bg-card px-4', first && 'rounded-t-xl border-t pt-4', last && 'mb-3 rounded-b-xl border-b pb-4')}>
            <View className={cn('flex-row items-center gap-3 px-1.5 py-[7px]', 'border-b border-line')}>
              <View className="flex-1">
                <TextLink href={hrefOf(item.name) as never}>{item.name}</TextLink>
                {sort === 'added' && item.added ? <Muted testID="job-added" className="text-[0.8rem]">{`Added ${addedOn(item.added)}`}</Muted> : null}
              </View>
              <Txt testID="job-count" className="min-w-[36px] text-right">{`${countOf(item, kind)} ${kind === 'mcq' ? 'MCQ' : 'written'}`}</Txt>
            </View>
          </View>
        );
      }}
      empty={all ? (
        <View className="mb-3 rounded-xl border border-line bg-card p-4">
          {!all.length && src !== 'both' ? <Muted testID="jobs-src-empty">No questions from this source here. Change the question source in Settings to see them.</Muted> : null}
        </View>
      ) : null}
    />
  );
}
