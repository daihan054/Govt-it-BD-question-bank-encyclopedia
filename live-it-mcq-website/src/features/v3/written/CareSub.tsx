import type { Href } from 'expo-router';
import { Button } from '@/components/Button';
import { CoverBox, CoverMeter } from '@/components/Card';
import { Row } from '@/components/Row';
import { Txt } from '@/components/Txt';
import { tn } from '@/lib/bn';
import { v3WRead } from '@/lib/v3paths';
import { wLeftNote } from '@/lib/wcover';
import { CountDialog, timeText } from '@/features/v3/CountDialog';
import { WrittenList } from '@/features/written/WrittenList';
import { useWCareSub } from './useWCareSub';

/* /v3/written/care/<topic>/<sub>: the subtopic's questions as on the classic page, with how much of it is got right and
   "Take an exam with these" (how many, time from the Written settings); the result page then offers the weak and
   unread rest until the subtopic gets its green ✓ */
export function V3WCareSub({ topic, sub }: { topic: string; sub: string }) {
  const { list, cover, name, per, done, started, open, setOpen, confirm } = useWCareSub(topic, sub);
  const top = cover && cover.total ? (
    <CoverBox full={done} testID="v3w-cover">
      {done
        ? <Txt b tone="text-ok" testID="v3w-done">✓ You got all {cover.total} questions of {name} right</Txt>
        : <CoverMeter label={`${name}: got ${cover.done}/${cover.total} right`} cover={{ total: cover.total, done: cover.done, left: cover.left.length }} />}
      {!done && started ? <Txt testID="v3w-left">{wLeftNote(cover)}</Txt> : null}
      <Row className="mt-1">
        <Button variant="primary" testID="v3w-exam" onPress={() => setOpen(true)}>Take an exam with these</Button>
        <Button href={v3WRead(topic, sub) as Href} testID="v3w-read">Reading mode</Button>
      </Row>
    </CoverBox>
  ) : null;

  return (
    <>
      <WrittenList key={topic + '\u0000' + sub} title={`${tn(topic)} — ${name}`} list={list} top={top} />
      <CountDialog visible={open} total={cover?.total ?? 0} initial={started && !done ? cover?.left.length : undefined}
        timeLabel={n => timeText(n, per, 'min')}
        note={started && !done ? 'With "Some", unread questions come first, then the weak ones.' : undefined}
        onConfirm={confirm} onClose={() => setOpen(false)} />
    </>
  );
}
