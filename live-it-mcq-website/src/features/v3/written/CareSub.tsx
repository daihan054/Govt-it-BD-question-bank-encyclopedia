import type { Href } from 'expo-router';
import { useMemo, useState } from 'react';
import { Button } from '@/components/Button';
import { CoverBox, CoverMeter } from '@/components/Card';
import { Row } from '@/components/Row';
import { Txt } from '@/components/Txt';
import type { WrittenQuestion } from '@/data/types';
import { tn } from '@/lib/bn';
import { wMinPerQ } from '@/lib/settings';
import { v3WRead } from '@/lib/v3paths';
import { wDone, wLeftNote, writtenCoverage, wSubName, type WCoverage, type WScope } from '@/lib/wcover';
import { useSettings } from '@/state/store';
import { CountDialog, timeText } from '@/features/v3/CountDialog';
import { useStartScoped } from '@/features/written/cover';
import { useFrozen, useWrittenProg } from '@/features/written/data';
import { WrittenList } from '@/features/written/WrittenList';
import { useWrittenSub } from './data';

/* the questions of an exam of n from a subtopic: all of them in order, or unread first, then weak, then the got-right ones */
export function pickForExam(list: WrittenQuestion[], cover: WCoverage, n: number): string[] {
  const ids = list.map(q => q.id);
  if (n >= ids.length) return ids;
  const left = new Set(cover.left);
  return [...cover.left, ...ids.filter(id => !left.has(id))].slice(0, Math.max(1, n));
}

/* /v3/written/care/<topic>/<sub>: the subtopic's questions as on the classic page, with how much of it is got right and
   "Take an exam with these" (how many, time from the Written settings); the result page then offers the weak and
   unread rest until the subtopic gets its green ✓ */
export function V3WCareSub({ topic, sub }: { topic: string; sub: string }) {
  const fresh = useWrittenSub(topic, sub);
  const list = useFrozen(topic + '\u0000' + sub, !!fresh, () => fresh as WrittenQuestion[]);
  const prog = useWrittenProg();
  const scope = useMemo<WScope>(() => ({ topic, sub }), [topic, sub]);
  const cover = useMemo(() => (list ? writtenCoverage(scope, list, prog) : undefined), [scope, list, prog]);
  const per = wMinPerQ(useSettings());
  const [open, setOpen] = useState(false);
  const start = useStartScoped();
  const name = wSubName(sub);

  const done = wDone(cover);
  const started = !!cover && cover.left.length < cover.total;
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

  const confirm = (n: number) => {
    setOpen(false);
    if (!list || !cover) return;
    const ids = pickForExam(list, cover, n);
    const again = n < cover.total && started && !done && ids.every(id => cover.left.includes(id));
    start(scope, ids, list, again);
  };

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
