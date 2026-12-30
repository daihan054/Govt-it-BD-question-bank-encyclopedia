import { useState } from 'react';
import { View } from 'react-native';
import { tn } from '@/lib/bn';
import { ymd } from '@/lib/dates';
import { v4McqCare } from '@/lib/v4paths';
import { type HistRow, useHistory } from '@/features/mcq/useHistory';
import { Btn, IconBtn, ListGroup, ListRow, Section, Sheet, T, toast, useDesktop } from '../../kit';
import { PageHeader } from '../../shell/PageHeader';
import { C } from './copy';

type Menu = { r: HistRow; written: boolean } | null;

/* /v4/results: Exam History (useHistory, as /results). Phone: rows with a ⋯ menu holding Delete; desktop: a table with
   Date, Score and Delete columns, the weakest topics beside it, or under it when both do not fit.
   Weakest topics open their MCQ Subject Care page. */
export function HistoryScreen() {
  const { mcq, written, weak, del, href } = useHistory();
  const desk = useDesktop();
  const [menu, setMenu] = useState<Menu>(null);

  const remove = async (r: HistRow, w: boolean) => {
    setMenu(null);
    if (await del(r, w)) toast(C.history.deleted);
  };

  const rows = (list: HistRow[], w: boolean, empty: string, testID: string) => (
    <ListGroup testID={testID}>
      {desk && list.length ? (
        <View className="flex-row items-center gap-3 bg-soft px-4 py-2" aria-hidden>
          <T v="caption" b tone="sub" className="flex-1">{C.history.cols.exam}</T>
          <T v="caption" b tone="sub" className="w-28">{C.history.cols.date}</T>
          <T v="caption" b tone="sub" className="w-24">{C.history.cols.score}</T>
          <View className="w-24" />
        </View>
      ) : null}
      {list.length ? list.map(r => {
        const date = ymd(new Date(r.submitted_at));
        const score = <T><T b>{String(r.score)}</T>/{r.max_score}</T>;
        return (
          <View key={r.file} className="flex-row items-center pr-2" testID="hist-row">
            <View className="min-w-0 flex-1">
              {desk ? (
                <ListRow title={r.exam_title} href={href(r, w)} chevron={false} testID="hist-link"
                  right={<><T tone="sub" className="w-28">{date}</T><View className="w-24">{score}</View></>} />
              ) : (
                <ListRow title={r.exam_title} href={href(r, w)} chevron={false} testID="hist-link"
                  meta={<View className="flex-row flex-wrap gap-x-3"><T v="caption" tone="sub">{date}</T>{score}</View>} />
              )}
            </View>
            {desk ? (
              <View className="w-24 items-end">
                <Btn variant="danger" testID="del" accessibilityHint={C.history.delHint} onPress={() => remove(r, w)}>{C.history.del}</Btn>
              </View>
            ) : (
              <IconBtn icon="more" label={C.history.actions} testID="hist-more" onPress={() => setMenu({ r, written: w })} />
            )}
          </View>
        );
      }) : <View className="px-4 py-3"><T tone="sub">{empty}</T></View>}
    </ListGroup>
  );

  return (
    <>
      <PageHeader title={C.history.title} />
      <View className={desk ? 'flex-row flex-wrap items-start gap-x-6' : ''}>
        <View className={desk ? 'min-w-0 shrink grow-[3] basis-[560px]' : ''}>
          <Section title={C.history.mcq}>{rows(mcq, false, C.history.noMcq, 'mcqHist')}</Section>
          <Section title={C.history.written}>{rows(written, true, C.history.noWritten, 'wHist')}</Section>
        </View>
        <View className={desk ? 'min-w-0 shrink grow basis-[300px]' : ''}>
          <Section title={C.history.weak}>
            <ListGroup testID="weakHist">
              {weak.length ? weak.map(([t, p, n]) => (
                <ListRow key={t} title={tn(t)} meta={C.history.times(n)} href={v4McqCare(t)} testID="weak-row"
                  right={<T b>{`${p}%`}</T>} />
              )) : <View className="px-4 py-3"><T tone="sub">{C.history.noWeak}</T></View>}
            </ListGroup>
          </Section>
        </View>
      </View>
      <Sheet visible={!!menu} onClose={() => setMenu(null)} title={menu?.r.exam_title} testID="hist-menu">
        {menu ? (
          <>
            <T tone="sub">{ymd(new Date(menu.r.submitted_at))}</T>
            <Btn variant="danger" full icon="trash" testID="del" accessibilityHint={C.history.delHint} onPress={() => remove(menu.r, menu.written)}>
              {C.history.del}
            </Btn>
          </>
        ) : null}
      </Sheet>
    </>
  );
}
