import { View } from 'react-native';
import { SESSION_SIZE } from '@/lib/flashcards';
import { V4_FLASH, v4FlashReview } from '@/lib/v4paths';
import { Btn, Card, EmptyState, Icon, T, Title, useDesktop } from '../../kit';
import { FR } from './copy';
import type { Tally } from './useSession';

function Stat({ n, label, tone, testID }: { n: number | string; label: string; tone: 'ok' | 'no' | 'blue'; testID: string }) {
  return (
    <View className="min-w-[96px] flex-1 items-center gap-0.5 rounded-lg border border-line bg-card px-3 py-3" testID={testID}>
      <T v="title" b tone={tone}>{String(n)}</T>
      <T v="label" tone="sub">{label}</T>
    </View>
  );
}

/* the end of a session: right, wrong, accuracy, a line of encouragement, the next cards if more are due now */
export function Done({ tally, more, onContinue }: { tally: Tally; more: number; onContinue: () => void }) {
  const desk = useDesktop();
  const answered = tally.right + tally.wrong;
  const pct = answered ? Math.round((tally.right / answered) * 100) : 0;
  return (
    <Card className="gap-4" testID="flash-done">
      <View className="flex-row items-center gap-3">
        <View className="h-11 w-11 items-center justify-center rounded-full bg-okbg">
          <Icon name="check" tone="ok" />
        </View>
        <Title level={2} className="flex-1">{FR.doneTitle}</Title>
      </View>
      <View className="flex-row flex-wrap gap-2">
        <Stat n={tally.right} label="Right" tone="ok" testID="flash-done-right" />
        <Stat n={tally.wrong} label="Wrong" tone="no" testID="flash-done-wrong" />
        <Stat n={answered ? `${pct}%` : '-'} label="Accuracy" tone="blue" testID="flash-done-accuracy" />
      </View>
      {tally.hidden ? <T tone="sub" testID="flash-done-hidden">{FR.hiddenCount(tally.hidden)}</T> : null}
      <T testID="flash-done-cheer">{FR.cheer(pct, answered > 0)}</T>
      <View className={desk ? 'flex-row flex-wrap gap-3' : 'gap-3'}>
        {more > 0 ? (
          <Btn variant="primary" size={desk ? 'md' : 'lg'} full={!desk} onPress={onContinue} testID="flash-continue">{FR.continue(Math.min(more, SESSION_SIZE))}</Btn>
        ) : null}
        <Btn variant={more > 0 ? 'secondary' : 'primary'} size={desk ? 'md' : 'lg'} full={!desk} href={V4_FLASH} testID="flash-back">{FR.back}</Btn>
      </View>
    </Card>
  );
}

/* nothing due (in this subject, or at all) */
export function NoneDue({ subject, otherDue }: { subject: string | null; otherDue: boolean }) {
  return (
    <EmptyState testID="flash-none" icon="check" title={FR.noneTitle} note={subject ? FR.noneTopic(subject) : FR.noneNote}
      action={(
        <View className="mt-2 flex-row flex-wrap justify-center gap-3">
          {subject && otherDue ? <Btn variant="primary" href={v4FlashReview()} testID="flash-all">{FR.allDue}</Btn> : null}
          <Btn href={V4_FLASH} testID="flash-back">{FR.back}</Btn>
        </View>
      )} />
  );
}
