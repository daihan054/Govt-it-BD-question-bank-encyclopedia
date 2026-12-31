import { useDeck } from '@/features/flash/useDeck';
import { V4_FLASH } from '@/lib/v4paths';
import { ListRow } from '../../kit';
import { CARE } from './copy';

/* the Flashcards row of the MCQ hub: how many cards are due today, "All caught up" when none, a teaser before the
   first wrong answer */
export function FlashEntry() {
  const { cards, counts } = useDeck();
  const C = CARE.hubList;
  const meta = !cards || counts.total === 0 ? C.flashEmpty : counts.due > 0 ? C.flashDue(counts.due) : C.flashDone;
  return (
    <ListRow href={V4_FLASH} title={C.flash} meta={meta} icon="clock" testID="mcq-hub-flash" label={`${C.flash}: ${meta}`} />
  );
}
