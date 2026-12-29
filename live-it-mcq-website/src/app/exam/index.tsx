import { useRouter } from 'expo-router';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { View } from 'react-native';
import { Timer } from '@/components/BottomBar';
import { Button } from '@/components/Button';
import { Page } from '@/components/Page';
import { ExamBar, QuestionNav } from '@/components/QuestionNav';
import { Row } from '@/components/Row';
import { SkeletonCard } from '@/components/Skeleton';
import { Txt } from '@/components/Txt';
import { useImageSizes } from '@/data/queries';
import type { Question } from '@/data/types';
import { fmtTime } from '@/lib/dates';
import { finishExam, secondsLeft, toggleAnswer } from '@/lib/exam';
import { perQSec } from '@/lib/settings';
import { getMode } from '@/lib/uiMode';
import { cancelExit } from '@/lib/v3paths';
import { ask } from '@/state/dialog';
import { dropRunning, keepRunning, running } from '@/state/session';
import type { RunningExam } from '@/state/types';
import { useProgress, useSettings } from '@/state/store';
import { useIdMaps, useQuestionsByIds } from '@/features/mcq/data';
import { ExplainProvider } from '@/features/mcq/explain';
import { ExamBottomBar } from '@/features/mcq/ExamBottomBar';
import { McqCard } from '@/features/mcq/McqCard';
import { useProgressive } from '@/features/mcq/useProgressive';
import { H1, P } from '@/features/mcq/Blocks';

type Filter = 'all' | 'answered' | 'blank';
const FILTERS: [Filter, string][] = [['all', 'All'], ['answered', 'Answered'], ['blank', 'Unanswered']];

export default function ExamScreen() {
  const router = useRouter();
  const [S, setS] = useState<RunningExam | null>(() => running());
  useEffect(() => { if (!S) router.replace('/'); }, [S, router]);
  if (!S) return null;
  return <ExplainProvider><Runner S={S} setS={setS} /></ExplainProvider>;
}

function Runner({ S, setS }: { S: RunningExam; setS: (s: RunningExam | null) => void }) {
  const router = useRouter();
  const settings = useSettings();
  const sizes = useImageSizes().data;
  const saveResult = useProgress(s => s.saveResult);
  const maps = useIdMaps();
  const loaded = useQuestionsByIds(S.ids, maps?.mcq ?? null);
  const qs: Question[] | undefined = loaded;
  const [filter, setFilter] = useState<Filter>('all');
  const [forced, setForced] = useState<string | null>(null);
  const [left, setLeft] = useState(() => secondsLeft(S));
  const { limit, ensure } = useProgressive(qs ? qs.length : 0, qs);
  const cards = useRef<Record<string, unknown>>({});
  const finished = useRef(false);
  const latest = useRef(S);
  latest.current = S;

  const finish = useCallback(async (auto: boolean) => {
    if (finished.current || !qs) return;
    finished.current = true;
    const cur = latest.current;
    dropRunning();
    const res = finishExam(cur, qs, auto);
    try {
      const file = await saveResult(res);
      router.replace(`/result/${encodeURIComponent(file)}`);
    } catch (e) {
      keepRunning(cur);
      finished.current = false;
    }
  }, [qs, saveResult, router]);

  useEffect(() => {
    if (!qs) return;
    const tick = () => {
      const l = secondsLeft(latest.current);
      setLeft(l);
      if (l <= 0) finish(true);
    };
    tick();
    const id = setInterval(tick, 500);
    return () => clearInterval(id);
  }, [qs, finish]);

  const answered = Object.keys(S.answers).length;
  const select = (id: string, i: number) => {
    const next = toggleAnswer(latest.current, id, i);
    latest.current = next;
    keepRunning(next);
    setS(next);
    setForced(null);
  };
  const selectRef = useRef(select);
  selectRef.current = select;
  const handlers = useRef(new Map<string, (i: number) => void>());
  const handlerFor = (id: string) => {
    let h = handlers.current.get(id);
    if (!h) handlers.current.set(id, (h = (i: number) => selectRef.current(id, i)));
    return h;
  };
  const shown = useMemo(() => new Set((qs ?? []).filter(q => {
    const ans = S.answers[q.id] !== undefined;
    return filter === 'all' || (filter === 'answered') === ans;
  })), [qs, S.answers, filter]);

  const jump = (i: number) => {
    if (!qs) return;
    const id = qs[i].id;
    setForced(id);
    ensure(i + 1);
    setTimeout(() => {
      const el = cards.current[id] as unknown as HTMLElement | null;
      if (el && typeof el.scrollIntoView === 'function') el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 30);
  };

  const submit = async () => {
    if (!qs) return;
    const blank = qs.length - answered;
    const yes = await ask({
      title: 'Submit the exam?', message: `${blank} question${blank === 1 ? '' : 's'} still unanswered. Submit anyway?`, ok: 'Submit',
    });
    if (yes) finish(false);
  };
  const cancel = async () => {
    const yes = await ask({ title: 'Cancel this exam?', message: 'Nothing will be saved.', ok: 'Cancel exam', cancel: 'Keep going', danger: true });
    if (!yes || finished.current) return;
    dropRunning();
    finished.current = true;
    router.replace(cancelExit('mcq', getMode(), latest.current.scope) as never);
  };

  const n = qs ? qs.length : S.ids.length;
  return (
    <>
      <Page>
        <H1>{S.title}</H1>
        <P>
          {n} questions · {Math.round(S.minutes)} min ({perQSec(settings)}s × questions) · Correct +{S.marks.correct} · Wrong {S.marks.wrong} · Tap the same option again to clear your answer
        </P>
        <ExamBar>
          <Row testID="exfilter">
            {FILTERS.map(([f, label]) => (
              <Button key={f} testID={`f-${f}`} variant={filter === f ? 'primary' : 'default'} onPress={() => { setFilter(f); setForced(null); }}>{label}</Button>
            ))}
          </Row>
          {qs && <QuestionNav count={qs.length} done={i => S.answers[qs[i].id] !== undefined} onJump={jump} />}
        </ExamBar>
        <View className="mt-3">
          {!qs ? <><SkeletonCard /><SkeletonCard /></> : qs.slice(0, limit).map((q, i) => {
            const visible = shown.has(q) || forced === q.id;
            return (
              <View key={q.id} ref={r => { cards.current[q.id] = r; }} style={visible ? undefined : { display: 'none' }}>
                <McqCard q={q} n={i + 1} sizes={sizes} selected={S.answers[q.id]} onSelect={handlerFor(q.id)} testID={`q${i}`} />
              </View>
            );
          })}
        </View>
      </Page>
      <ExamBottomBar>
        <Timer low={left < 120}>{fmtTime(left)}</Timer>
        <Txt testID="count">{answered} / {n}</Txt>
        <Button variant="primary" testID="submit" style={{ flexShrink: 0 }} onPress={submit}>Submit</Button>
        <Button testID="cancel" style={{ flexShrink: 0 }} onPress={cancel}>Cancel</Button>
      </ExamBottomBar>
    </>
  );
}
