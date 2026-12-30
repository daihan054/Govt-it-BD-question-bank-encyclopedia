import { useMemo, useState } from 'react';
import { View } from 'react-native';
import { tn } from '@/lib/bn';
import { fmtTime } from '@/lib/dates';
import { perQSec } from '@/lib/settings';
import type { RunningExam } from '@/state/types';
import { useProgress } from '@/state/store';
import { sizesFor } from '@/features/mcq/imageSizes';
import { useMcqExam, useRunningExam } from '@/features/mcq/useMcqExam';
import { McqQuestion, SkeletonCard, T } from '../../kit';
import { useDesktop } from '../../kit/tokens';
import { ExamFrame, NavGrid, NavSheet } from '../../shell/ExamFrame';
import { PageHeader } from '../../shell/PageHeader';
import { ExamRatingChip } from '../../rating';
import { RUN } from './copy';

export function ExamRun() {
  const [S, setS] = useRunningExam();
  if (!S) return null;
  return <Runner S={S} setS={setS} />;
}

function Runner({ S, setS }: { S: RunningExam; setS: (s: RunningExam | null) => void }) {
  const { settings, sizes, qs, left, limit, cards, answered, n, handlerFor, jump, submit, cancel } = useMcqExam(S, setS);
  const desk = useDesktop();
  const [nav, setNav] = useState(false);
  const bookmarks = useProgress(s => s.bookmarks);
  const toggle = useProgress(s => s.toggleBookmark);
  const done = (i: number) => !!qs && S.answers[qs[i].id] !== undefined;
  /* the shape the rating engine will see in the saved answers; stable, so the chip skips the timer ticks */
  const rated = useMemo(() => (qs ? { questions: qs.length, topics: new Set(qs.map(q => q.topic)).size, ids: qs.map(q => q.id) } : null), [qs]);
  const grid = qs ? { total: qs.length, answered: done, onJump: jump } : null;

  return (
    <ExamFrame title={S.title} timer={{ text: fmtTime(left), low: left < 120 }} onCancel={cancel} answered={answered} total={n}
      onOpenNav={() => setNav(true)} onSubmit={submit} side={desk && grid ? <NavGrid {...grid} /> : null}>
      <PageHeader title={S.title} />
      {rated ? <ExamRatingChip {...rated} /> : null}
      <T v="body" tone="sub" testID="exam-info">{RUN.info(n, Math.round(S.minutes), perQSec(settings), S.marks.correct, S.marks.wrong)}</T>
      <T v="caption" tone="sub" className="mb-3 mt-1" testID="exam-hint">{RUN.hint}</T>
      {!qs ? <><SkeletonCard /><SkeletonCard /></> : qs.slice(0, limit).map((q, i) => (
        <View key={q.id} ref={r => { cards.current[q.id] = r; }}>
          <McqQuestion n={i + 1} question={q.q} options={q.options} mode="exam" selected={S.answers[q.id]} onSelect={handlerFor(q.id)}
            topicLabel={q.topic ? tn(q.topic) : undefined} conflict={!!q.conflict} starred={bookmarks.includes(q.id)}
            onToggleStar={() => toggle(q.id)} imageSizes={sizesFor(sizes, q.q, ...q.options)} testID={`q${i}`} />
        </View>
      ))}
      {!desk && grid ? <NavSheet visible={nav} onClose={() => setNav(false)} {...grid} /> : null}
    </ExamFrame>
  );
}
