import { useRouter, type Href } from 'expo-router';
import { useMemo, useState } from 'react';
import { View } from 'react-native';
import { Button } from '@/components/Button';
import { CoverBox, CoverMeter } from '@/components/Card';
import { Row } from '@/components/Row';
import { Muted, Txt } from '@/components/Txt';
import { useWrittenTopic } from '@/data/queries';
import type { WrittenQuestion } from '@/data/types';
import { leftTitle } from '@/lib/exam';
import { wMarksPerQ, writtenMinutes } from '@/lib/settings';
import { getMode } from '@/lib/uiMode';
import {
  W_SIZES, wDone, wLeftNote, wNextLabel, wNextPick, writtenCoverage, wScopeId, wScopeOf, wScopeTitle, wSubName,
  type WCoverage, type WScope,
} from '@/lib/wcover';
import { V3_WEXAM, v3WCare } from '@/lib/v3paths';
import { getSettings } from '@/state/store';
import type { WrittenResult } from '@/state/types';
import { useWrittenProg } from './data';
import { startWritten } from './start';


/* a scope's questions (its subject file) and its coverage; undefined while the file loads */
export function useScopeCover(scope: WScope | null): { list: WrittenQuestion[] | undefined; cover: WCoverage | undefined } {
  const query = useWrittenTopic(scope?.topic);
  const prog = useWrittenProg();
  const list = query.data ?? (query.isError ? [] : undefined);
  const cover = useMemo(() => (scope && list ? writtenCoverage(scope, list, prog) : undefined), [scope, list, prog]);
  return { list, cover };
}

/* start a written exam on some questions of a scope; its id carries the scope so the result can offer the next exam.
   Time and marks come from the Written settings; in v3 the exam opens in the v3 runner. */
export function useStartScoped() {
  const router = useRouter();
  return (scope: WScope, ids: string[], list: WrittenQuestion[], again: boolean) => {
    const byId = new Map(list.map(q => [q.id, q]));
    const questions = ids.map(id => byId.get(id)).filter((q): q is WrittenQuestion => !!q);
    const title = wScopeTitle(scope);
    const s = getSettings();
    return startWritten({
      id: wScopeId(scope), title: again ? leftTitle(title) : title,
      minutes: writtenMinutes(questions.length, s), marks: wMarksPerQ(s), questions,
    }, router, false, getMode() === 'v3' ? V3_WEXAM : '/wrunning');
  };
}

export function SizePicker({ value, onChange, max }: { value: number; onChange: (n: number) => void; max: number }) {
  const sizes = W_SIZES.filter((n, i) => n <= max || i === 0);
  return (
    <Row gap="gap-1.5" className="flex-wrap">
      <Muted>Questions per exam:</Muted>
      {sizes.map(n => (
        <Button key={n} size="xs" variant={n === value ? 'primary' : 'default'} testID={`wsize-${n}`} onPress={() => onChange(n)}
          aria-pressed={n === value}>
          {String(Math.min(n, max))}
        </Button>
      ))}
    </Row>
  );
}

/* the written twin of RetryCard: after a subtopic exam, how much of the subtopic is got right, and an exam on the
   weak and unread rest until it earns the green ✓ */
export function WrittenRetryCard({ res }: { res: WrittenResult }) {
  const scope = useMemo(() => wScopeOf(res.exam_id), [res.exam_id]);
  const { list, cover } = useScopeCover(scope);
  const [size, setSize] = useState(() => Math.max(1, res.answers.length || 5));
  const start = useStartScoped();
  if (!scope || !cover || !list || !cover.total) return null;
  const name = wSubName(scope.sub);
  const back = <Button href={(scope.sub === null ? v3WCare(scope.topic) : v3WCare(scope.topic, scope.sub)) as Href} testID="wretry-scope">{`Open ${name}`}</Button>;
  if (wDone(cover)) {
    return (
      <CoverBox full testID="wretrycard">
        <Txt b tone="text-ok">✓ You got all {cover.total} questions of {name} right — the subtopic now has a green ✓</Txt>
        <Row>{back}</Row>
      </CoverBox>
    );
  }
  const pick = wNextPick(cover, size);
  return (
    <CoverBox full={false} testID="wretrycard">
      <CoverMeter label={`${name}: got ${cover.done}/${cover.total} right`} cover={{ total: cover.total, done: cover.done, left: cover.left.length }} />
      <Txt testID="wleftnote">{wLeftNote(cover)}</Txt>
      <SizePicker value={size} onChange={setSize} max={cover.left.length} />
      <View className="flex-row flex-wrap gap-2.5">
        <Button variant="primary" testID="wretry" onPress={() => start(scope, pick.ids, list, true)}>{wNextLabel(pick)}</Button>
        {back}
      </View>
    </CoverBox>
  );
}
