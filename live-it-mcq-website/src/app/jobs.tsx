import { useMemo, useState } from 'react';
import { View } from 'react-native';
import { TextLink } from '@/components/Button';
import { Input } from '@/components/Input';
import { ListPage } from '@/components/ListPage';
import { Skeleton } from '@/components/Skeleton';
import { Txt } from '@/components/Txt';
import { cn } from '@/components/cn';
import { useJobList, type JobRow } from '@/features/mcq/jobs';
import { jobHref } from '@/features/mcq/routes';
import { H1, P } from '@/features/mcq/Blocks';

const counts = (j: JobRow) => [j.ids.length && `${j.ids.length} MCQ`, j.w.length && `${j.w.length} written`].filter(Boolean).join(' · ');

export default function Jobs() {
  const all = useJobList();
  const [find, setFind] = useState('');
  const list = useMemo(() => {
    const words = find.toLowerCase().split(/\s+/);
    return (all ?? []).filter(j => words.every(w => j.name.toLowerCase().includes(w)));
  }, [all, find]);

  const header = (
    <>
      <H1>জব সল্যুশন</H1>
      <P>{all ? all.length : '…'} টি পরীক্ষা, নতুনটা আগে। bank-এ যতগুলো MCQ ও written প্রশ্ন আছে ততগুলোই দেখাবে।</P>
      <Input testID="find" value={find} onChangeText={setFind} placeholder="যেমন: Bangladesh Bank, BPSC, 2025" className="my-2.5 w-full" />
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
              <View className="flex-1"><TextLink href={jobHref(item.name) as never}>{item.name}</TextLink></View>
              <Txt testID="job-count" className="min-w-[36px] text-right">{counts(item)}</Txt>
            </View>
          </View>
        );
      }}
      empty={all ? <View className="mb-3 rounded-xl border border-line bg-card p-4" /> : null}
    />
  );
}
