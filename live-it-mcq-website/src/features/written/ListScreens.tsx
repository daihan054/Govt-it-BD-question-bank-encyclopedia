import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import type { ScrollViewInstance } from 'react-native';
import { Button } from '@/components/Button';
import { Page } from '@/components/Page';
import { Pill } from '@/components/Pill';
import { Row } from '@/components/Row';
import { SkeletonCard } from '@/components/Skeleton';
import { Star } from '@/components/Star';
import { Heading, Muted, Txt } from '@/components/Txt';
import { useAnswers, useIndex, useWrittenTopic } from '@/data/queries';
import type { TextById, WrittenQuestion } from '@/data/types';
import { tn } from '@/lib/bn';
import { writtenDue, writtenNew, writtenRepeat, writtenWeak } from '@/lib/written';
import { progressStore, useProgress } from '@/state/store';
import { shownWritten, useWSource } from '@/features/v3/written/data';
import { ALL_SUBS, NO_ANSWER, useAllWritten, useFrozen, useWrittenByIds, useWrittenIds, useWrittenProg } from './data';
import { AskedPill, ExamTags, Expl, QBox, QHead } from './ui';
import { WMarkdown } from './WMarkdown';
import { WrittenList } from './WrittenList';
import { WrittenPractice } from './WrittenPractice';

const subLabel = (sub: string | undefined) => (sub && sub !== ALL_SUBS ? sub : 'All questions');
const subFilter = (sub: string | undefined) => (q: WrittenQuestion) => !sub || sub === ALL_SUBS || q.sub === sub;

function useTopicList(topic: string, sub: string | undefined): WrittenQuestion[] | undefined {
  const index = useIndex().data;
  const src = useWSource();
  const known = !!index?.written.topics.some(t => t.topic === topic);
  const data = useWrittenTopic(known ? topic : undefined).data;
  return useMemo(() => (known ? shownWritten(data?.filter(subFilter(sub)), src) : index ? [] : undefined), [known, data, index, sub, src]);
}

/* app.js writtenTopic(topic, sub): '' (here '*') means every question of the topic; shown as one list (WrittenList) */
export function WrittenTopicPractice({ topic, sub }: { topic: string; sub: string }) {
  const list = useTopicList(topic, sub);
  const src = useWSource();
  const frozen = useFrozen(topic + '\u0000' + sub + '\u0000' + src, !!list, () => list as WrittenQuestion[]);
  const title = `${tn(topic)} — ${subLabel(sub)}`;
  return <WrittenList key={topic + '\u0000' + sub} title={title} list={frozen} />;
}

/* /wdue and /wweak: questions picked from the grades, loading only their topics, then cut to the source setting */
function GradedList({ kind, title }: { kind: 'due' | 'weak'; title: string }) {
  const src = useWSource();
  const prog = useWrittenProg();
  const topicOf = useWrittenIds();
  const hydrated = useProgress(s => s.hydrated);
  const ids = useFrozen(kind, !!topicOf && hydrated, () => {
    const byId = new Map([...prog.keys()].filter(id => topicOf!.has(id)).map(id => [id, id]));
    return kind === 'due' ? writtenDue(prog, byId) : writtenWeak(prog, byId);
  });
  const loaded = useWrittenByIds(ids);
  const list = useMemo(() => shownWritten(loaded, src), [loaded, src]);
  return <WrittenPractice key={kind} title={title} list={list} />;
}

export const WrittenDue = () => <GradedList kind="due" title="Today's written revision" />;
export const WrittenWeak = () => <GradedList kind="weak" title="Weak written questions" />;

export function WrittenRepeat() {
  const src = useWSource();
  const all = useAllWritten().data;
  const list = useFrozen('repeat' + src, !!all, () => writtenRepeat(shownWritten(all, src)!));
  return <WrittenPractice key="repeat" title="Repeated written questions" list={list} />;
}

export function WrittenNew() {
  const src = useWSource();
  const all = useAllWritten().data;
  const prog = useWrittenProg();
  const hydrated = useProgress(s => s.hydrated);
  const list = useFrozen('new' + src, !!all && hydrated, () => writtenNew(shownWritten(all, src)!, prog));
  return <WrittenPractice key="new" title="Not seen yet" list={list} />;
}

/* app.js writtenRead(): question and answer together, five per page */
export function WrittenRead({ topic, sub, page }: { topic: string; sub?: string; page?: number }) {
  const list = useTopicList(topic, sub);
  const answers = useAnswers(list && list.length ? topic : undefined);
  const ready = !!list && (!list.length || answers.isSuccess || answers.isError);
  return <WrittenReadView title={`${tn(topic)} — ${subLabel(sub)} (reading mode)`} list={list} answers={ready ? answers.data ?? {} : undefined} page={page} />;
}

/* The read mode of any list of written questions; answers stays undefined until they have loaded. */
export function WrittenReadView({ title, list, answers, page: start, top, topicPill }: {
  title: string; list: WrittenQuestion[] | undefined; answers: TextById | undefined; page?: number; top?: ReactNode; topicPill?: boolean;
}) {
  const marked = useProgress(s => s.bookmarks);
  const [page, setPage] = useState(Math.max(0, start || 0));
  const scroll = useRef<ScrollViewInstance>(null);
  useEffect(() => { scroll.current?.scrollTo({ y: 0, animated: false }); }, [page]);
  const size = 5;
  const n = list?.length ?? 0;
  const pages = Math.max(1, Math.ceil(n / size));
  const part = list ? list.slice(page * size, page * size + size) : [];
  const ready = !!list && !!answers;
  return (
    <Page scrollRef={scroll}>
      <Heading className="block">{title}</Heading>
      <Muted className="block">Reading mode — questions and answers together. Use "Practice" to test yourself.</Muted>
      {top}
      {ready ? part.map((q, k) => (
        <QBox key={q.id} testID="wread-q">
          <QHead>
            <Row className="shrink content-center">
              <Txt b>{page * size + k + 1}</Txt>
              {topicPill && q.sub ? <Pill>{tn(q.topic)}</Pill> : null}
              <Pill>{q.sub || tn(q.topic)}</Pill>
              <AskedPill asked={q.asked} />
            </Row>
            <Star on={marked.includes(q.id)} onPress={() => progressStore.getState().toggleBookmark(q.id)} />
          </QHead>
          <WMarkdown text={q.q} />
          <ExamTags exams={q.exams} />
          <Expl top="mt-1"><WMarkdown text={answers[q.id] ?? NO_ANSWER} variant="expl" /></Expl>
        </QBox>
      )) : <><SkeletonCard options={0} /><SkeletonCard options={0} /></>}
      {ready && !part.length && <Muted className="block">No questions here.</Muted>}
      <Row between>
        <Button onPress={() => setPage(page - 1)} disabled={!page} testID="prev">← Previous</Button>
        <Txt testID="wpage">{page + 1} / {pages}</Txt>
        <Button onPress={() => setPage(page + 1)} disabled={page + 1 >= pages} testID="next">Next →</Button>
      </Row>
    </Page>
  );
}
