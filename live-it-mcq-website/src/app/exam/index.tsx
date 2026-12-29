import { View } from 'react-native';
import { Timer } from '@/components/BottomBar';
import { Button } from '@/components/Button';
import { ExamHeader } from '@/components/ExamHeader';
import { Page } from '@/components/Page';
import { ExamBar, QuestionNav } from '@/components/QuestionNav';
import { SkeletonCard } from '@/components/Skeleton';
import { Txt } from '@/components/Txt';
import { fmtTime } from '@/lib/dates';
import { perQSec } from '@/lib/settings';
import type { RunningExam } from '@/state/types';
import { ExplainProvider } from '@/features/mcq/explain';
import { ExamBottomBar } from '@/features/mcq/ExamBottomBar';
import { McqCard } from '@/features/mcq/McqCard';
import { useMcqExam, useRunningExam } from '@/features/mcq/useMcqExam';
import { H1, P } from '@/features/mcq/Blocks';

export default function ExamScreen() {
  const [S, setS] = useRunningExam();
  if (!S) return null;
  return <ExplainProvider><Runner S={S} setS={setS} /></ExplainProvider>;
}

function Runner({ S, setS }: { S: RunningExam; setS: (s: RunningExam | null) => void }) {
  const { settings, sizes, qs, left, limit, cards, answered, n, handlerFor, jump, submit, cancel } = useMcqExam(S, setS);
  return (
    <>
      <ExamHeader title={S.title}>
        <Timer low={left < 120}>{fmtTime(left)}</Timer>
      </ExamHeader>
      <Page>
        <H1>{S.title}</H1>
        <P>
          {n} questions · {Math.round(S.minutes)} min ({perQSec(settings)}s × questions) · Correct +{S.marks.correct} · Wrong {S.marks.wrong} · Tap the same option again to clear your answer
        </P>
        <ExamBar>
          {qs && <QuestionNav count={qs.length} done={i => S.answers[qs[i].id] !== undefined} onJump={jump} />}
        </ExamBar>
        <View className="mt-3">
          {!qs ? <><SkeletonCard /><SkeletonCard /></> : qs.slice(0, limit).map((q, i) => {
            return (
              <View key={q.id} ref={r => { cards.current[q.id] = r; }}>
                <McqCard q={q} n={i + 1} sizes={sizes} selected={S.answers[q.id]} onSelect={handlerFor(q.id)} testID={`q${i}`} />
              </View>
            );
          })}
        </View>
      </Page>
      <ExamBottomBar>
        <Txt testID="count">{answered} / {n}</Txt>
        <Button variant="primary" testID="submit" style={{ flexShrink: 0 }} onPress={submit}>Submit</Button>
        <Button testID="cancel" style={{ flexShrink: 0 }} onPress={cancel}>Cancel</Button>
      </ExamBottomBar>
    </>
  );
}
