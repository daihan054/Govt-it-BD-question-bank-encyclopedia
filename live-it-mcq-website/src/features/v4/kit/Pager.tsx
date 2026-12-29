import { View } from 'react-native';
import { Btn } from './Btn';
import { COPY } from './copy';
import { T } from './T';

/* "Page 2 of 5" with 44 px Previous / Next; page is 1-based */
export function Pager({ page, pages, onPage, testID = 'v4-pager' }: {
  page: number; pages: number; onPage: (p: number) => void; testID?: string;
}) {
  if (pages <= 1) return null;
  return (
    <View role="navigation" aria-label="Pages" testID={testID} className="my-4 flex-row items-center justify-between gap-3">
      <Btn icon="back" disabled={page <= 1} onPress={() => onPage(page - 1)} testID="prev">{COPY.pager.prev}</Btn>
      <T v="label" tone="sub" testID="pageno" aria-live="polite">{COPY.pager.page(page, pages)}</T>
      <Btn disabled={page >= pages} onPress={() => onPage(page + 1)} testID="next">{COPY.pager.next}</Btn>
    </View>
  );
}
