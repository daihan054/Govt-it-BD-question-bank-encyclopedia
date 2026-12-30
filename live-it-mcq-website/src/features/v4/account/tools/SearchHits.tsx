import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useEffect, useMemo, useRef, useState, type ComponentRef } from 'react';
import { Platform, View } from 'react-native';
import { TextArea } from '@/components/Input';
import { Markdown } from '@/components/Markdown';
import { loadAnswers } from '@/data/loaders';
import { dataKeys, fetchWrittenTopics, useImageSizes } from '@/data/queries';
import type { WrittenQuestion as WQ } from '@/data/types';
import { tn } from '@/lib/bn';
import { gradable } from '@/lib/settings';
import { GRADES, writtenProgress } from '@/lib/written';
import type { Grade } from '@/state/types';
import { progressStore, useProgress } from '@/state/store';
import { useIdMaps, useQuestionsByIds, useSource } from '@/features/mcq/data';
import { ExplainProvider } from '@/features/mcq/explain';
import { sizesFor } from '@/features/mcq/imageSizes';
import { McqAnswer } from '@/features/mcq/McqCard';
import { PRACTICE_SIZE, usePractice } from '@/features/mcq/usePractice';
import { useWSource } from '@/features/v3/written/data';
import { V4_WRITTEN } from '@/lib/v4paths';
import { Btn, Card, EmptyState, ErrorState, McqQuestion, Meter, Pager, SkeletonCard, T, Tag, Title, WrittenQuestion } from '../../kit';
import { TCOPY } from './copy';

const C = TCOPY.search;

/* scroll a block to the top of the page scroll (web), after a page change */
function useTopAnchor() {
  const ref = useRef<ComponentRef<typeof View>>(null);
  const toTop = () => {
    if (Platform.OS !== 'web') return;
    const el = ref.current as unknown as { scrollIntoView?: (o: object) => void } | null;
    el?.scrollIntoView?.({ block: 'start' });
  };
  return { ref, toTop };
}

/* the MCQ hits: the v3 practice list (usePractice: 20 a page, a pick shows the answer, "Take an exam with these") */
export function McqHits4({ title, ids }: { title: string; ids: string[] }) {
  const maps = useIdMaps();
  const list = useQuestionsByIds(ids, maps?.mcq ?? null);
  return <ExplainProvider><McqList title={title} list={list} /></ExplainProvider>;
}

/* no hits: says which source was searched when the setting narrows it */
function NoHits({ src }: { src: string }) {
  return <EmptyState title={C.none} note={src === 'both' ? undefined : C.noneSrc(src)} testID="search-none" />;
}

function McqList({ title, list }: { title: string; list: ReturnType<typeof useQuestionsByIds> }) {
  const src = useSource();
  const sizes = useImageSizes().data;
  const bookmarks = useProgress(s => s.bookmarks);
  const toggle = useProgress(s => s.toggleBookmark);
  const { page, pages, part, shown, goPage, onAsExam, pick, reveal } = usePractice({ title, list, scope: null });
  const { ref, toTop } = useTopAnchor();
  if (!list) return <View className="mt-3"><SkeletonCard /><SkeletonCard /></View>;
  if (!list.length) return <NoHits src={src} />;
  return (
    <View ref={ref} className="mt-2" testID="search-mcq">
      <Title level={2} className="mb-1">{title}</Title>
      <T v="label" tone="sub">{C.pickNote(list.length)}</T>
      {list.some(gradable) ? (
        <View className="my-3"><Btn variant="primary" testID="asExam" onPress={onAsExam}>{C.asExam}</Btn></View>
      ) : null}
      {part.map((q, k) => {
        const s = shown[q.id];
        const can = gradable(q);
        return (
          <McqQuestion key={q.id} n={page * PRACTICE_SIZE + k + 1} testID={`q${k}`} mode="practice"
            question={q.q} options={q.options} answer={q.answer} selected={s?.chosen ?? null} chosen={s?.chosen ?? null}
            reveal={!!s && can} onSelect={can && !s ? i => pick(q, i) : undefined}
            topicLabel={q.topic ? tn(q.topic) : undefined} conflict={!!q.conflict}
            starred={bookmarks.includes(q.id)} onToggleStar={() => toggle(q.id)}
            imageSizes={sizesFor(sizes, q.q, ...q.options)}
            after={s ? <McqAnswer q={q} stat={s.stat} /> : !can ? <Btn testID="showAns" onPress={() => reveal(q)}>{C.showAnswer}</Btn> : undefined} />
        );
      })}
      {part.some(q => !gradable(q)) ? <T v="label" tone="sub">{C.noPick}</T> : null}
      <Pager page={page + 1} pages={pages} onPage={p => { goPage(p - 1); toTop(); }} />
    </View>
  );
}

/* the written questions with these ids, in this order (the v3 WrittenHits query) */
function useWrittenByIds(ids: string[]) {
  const maps = useIdMaps();
  const topics = useMemo(() => (maps ? [...new Set(ids.map(id => maps.written.get(id)).filter((t): t is string => !!t))].sort() : null), [ids, maps]);
  const q = useQuery({
    queryKey: ['mcq-feature', 'written', ...(topics ?? [])],
    queryFn: () => fetchWrittenTopics(topics as string[]),
    enabled: !!topics,
    staleTime: Infinity,
    gcTime: Infinity,
  });
  const list = useMemo(() => {
    if (!q.data) return undefined;
    const m = new Map(q.data.map(x => [x.id, x]));
    return ids.map(id => m.get(id)).filter((x): x is WQ => !!x);
  }, [ids, q.data]);
  return { list, failed: !q.data && q.isError, retry: () => { void q.refetch(); } };
}

/* the written hits: one question at a time, write first, show the model answer, grade yourself (v3 WrittenHits) */
export function WrittenHits4({ title, ids }: { title: string; ids: string[] }) {
  const { list, failed, retry } = useWrittenByIds(ids);
  const src = useWSource();
  const [i, setI] = useState(0);
  const [finished, setFinished] = useState(false);
  const { ref, toTop } = useTopAnchor();
  const goTo = (k: number) => { setI(k); toTop(); };
  /* past the last question the list is finished (Skip on the last one too) */
  const onNext = (k: number) => (list && k + 1 < list.length ? goTo(k + 1) : setFinished(true));

  if (failed) return <View className="mt-3"><ErrorState onRetry={retry} testID="search-werror" /></View>;
  if (!list) return <View className="mt-3"><SkeletonCard /></View>;
  if (!list.length) return <NoHits src={src} />;
  if (finished) {
    return (
      <Card className="mt-3" testID="search-finished">
        <Title level={2}>{C.finished}</Title>
        <T className="my-2">{C.finishedNote}</T>
        <Btn variant="primary" href={V4_WRITTEN}>{C.writtenHome}</Btn>
      </Card>
    );
  }
  const k = Math.max(0, Math.min(i, list.length - 1));
  return (
    <View ref={ref} className="mt-2" testID="search-written">
      <Title level={2} className="mb-2">{title}</Title>
      <Meter value={(k + 1) / list.length} label={C.of(k + 1, list.length)} valueText={C.of(k + 1, list.length)} className="mb-3" testID="search-wprog" />
      <WrittenOne4 key={list[k].id} n={k + 1} q={list[k]} onNext={() => onNext(k)} skip={() => onNext(k)} />
      <View className="flex-row justify-between gap-3">
        <Btn icon="back" testID="prev" disabled={!k} onPress={() => goTo(k - 1)}>{C.prev}</Btn>
        <Btn testID="next" disabled={k + 1 >= list.length} onPress={() => goTo(k + 1)}>{C.next}</Btn>
      </View>
    </View>
  );
}

function WrittenOne4({ q, n, onNext, skip }: { q: WQ; n: number; onNext: () => void; skip: () => void }) {
  const client = useQueryClient();
  const sizes = useImageSizes().data;
  const starred = useProgress(s => s.bookmarks.includes(q.id));
  const toggle = useProgress(s => s.toggleBookmark);
  const saveDraft = useProgress(s => s.saveDraft);
  const gradeWritten = useProgress(s => s.gradeWritten);
  const [h] = useState(() => writtenProgress(progressStore.getState().written).get(q.id));
  const [draft, setDraft] = useState(() => progressStore.getState().drafts[q.id] || '');
  const [answer, setAnswer] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  useEffect(() => { setAnswer(null); }, [q.id]);

  const show = () => {
    setLoading(true);
    client.fetchQuery({ queryKey: dataKeys.answers(q.topic), queryFn: () => loadAnswers(q.topic), staleTime: Infinity, gcTime: Infinity })
      .catch(() => ({} as Record<string, string>))
      .then(all => setAnswer(all[q.id] ?? C.notFound));
  };
  const grade = (g: Grade) => {
    gradeWritten(q.id, g);
    onNext();
  };

  return (
    <WrittenQuestion n={n} question={q.q} testID="wq" starred={starred} onToggleStar={() => toggle(q.id)} imageSizes={sizesFor(sizes, q.q)}
      tags={<>
        <Tag label={tn(q.topic)} />
        {q.sub ? <Tag label={q.sub} /> : null}
        {q.asked > 1 ? <Tag label={C.asked(q.asked)} tone="ok" /> : null}
        {h && h.grade ? <Tag label={C.last(GRADES[h.grade as Grade])} tone={h.grade === 'ok' ? 'ok' : 'warn'} /> : null}
      </>}>
      <T v="label" tone="sub" className="mb-2 mt-3">{C.tryFirst}</T>
      <TextArea rows={5} value={draft} testID="draft" placeholder={C.draft} accessibilityLabel={C.draft}
        onChangeText={t => { setDraft(t); saveDraft(q.id, t); }} />
      <View className="mt-3 flex-row flex-wrap gap-2">
        {answer === null ? <Btn variant="primary" testID="show" disabled={loading} onPress={show}>{loading ? C.loading : C.showAnswer}</Btn> : null}
        <Btn testID="skip" onPress={skip}>{C.skip}</Btn>
      </View>
      {answer !== null ? (
        <View className="lm-reveal mt-3 gap-3">
          <View className="rounded-r-lg border-l-[3px] border-blue bg-soft px-3 py-2.5" testID="model">
            <T v="label" b>{C.model}</T>
            <View className="v4-read"><Markdown text={answer} variant="expl" imageSizes={sizesFor(sizes, answer)} /></View>
            {(q.exams || []).length ? <View className="mt-2 flex-row flex-wrap gap-1.5">{(q.exams || []).map((e, i) => <Tag key={i} label={e} />)}</View> : null}
          </View>
          <Card tone="soft">
            <T b>{C.gradeTitle}</T>
            <T v="label" tone="sub" className="mb-2">{C.gradeNote}</T>
            <View className="flex-row flex-wrap gap-2">
              {(Object.keys(GRADES) as Grade[]).map(g => <Btn key={g} testID={`g-${g}`} onPress={() => grade(g)}>{GRADES[g]}</Btn>)}
            </View>
          </Card>
        </View>
      ) : null}
    </WrittenQuestion>
  );
}
