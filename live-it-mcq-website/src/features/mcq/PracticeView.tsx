import { useRouter } from 'expo-router';
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import type { ScrollViewInstance } from 'react-native';
import { Button } from '@/components/Button';
import { ScopeHistory } from '@/components/Card';
import { Page } from '@/components/Page';
import { Row } from '@/components/Row';
import { SkeletonCard } from '@/components/Skeleton';
import { Txt } from '@/components/Txt';
import { useImageSizes } from '@/data/queries';
import type { Question } from '@/data/types';
import { leftTitle, practiceAsExam, scopeResults, shuffle } from '@/lib/exam';
import { gradable } from '@/lib/settings';
import { ask } from '@/state/dialog';
import type { Scope } from '@/state/types';
import { useProgress } from '@/state/store';
import { ExplainProvider } from './explain';
import { McqAnswer, McqCard, statNow, type Stat } from './McqCard';
import { startExam } from './startExam';
import { coverOf, useCovered } from './ticks';
import { H1, P } from './Blocks';

const SIZE = 20;

type Shown = { chosen?: number; stat: Stat };

/* app.js practice(title, list, page, scope): 20 questions a page, an option click shows the answer at once.
   onExam: "Take an exam with these" hands the list to the caller (v3 asks how many first) instead of starting it here. */
export function PracticeView({ title, list, scope = null, top, onExam }: {
  title: string; list: Question[] | undefined; scope?: Scope | null; top?: ReactNode; onExam?: (list: Question[]) => void;
}) {
  return (
    <ExplainProvider>
      <PracticeBody title={title} list={list} scope={scope} top={top} onExam={onExam} />
    </ExplainProvider>
  );
}

function PracticeBody({ title, list, scope, top, onExam }: {
  title: string; list: Question[] | undefined; scope: Scope | null; top?: ReactNode; onExam?: (list: Question[]) => void;
}) {
  const router = useRouter();
  const sizes = useImageSizes().data;
  const results = useProgress(s => s.results);
  const deleteResults = useProgress(s => s.deleteResults);
  const answerPractice = useProgress(s => s.answerPractice);
  const scrollRef = useRef<ScrollViewInstance>(null);
  const [page, setPage] = useState(0);
  const [shown, setShown] = useState<Record<string, Shown>>({});

  useEffect(() => { setPage(0); setShown({}); }, [list]);

  const scoped = useMemo(() => (scope ? scopeResults(results, scope) : []), [results, scope]);
  const cov = useCovered();
  const cover = useMemo(() => (scope ? coverOf(cov, scope.topic, scope.sub) : null), [scope, cov]);

  if (!list) {
    return (
      <Page>
        <H1>{title}</H1>
        {top}
        <SkeletonCard />
        <SkeletonCard />
      </Page>
    );
  }

  const pages = Math.max(1, Math.ceil(list.length / SIZE));
  const part = list.slice(page * SIZE, (page + 1) * SIZE);

  const goPage = (p: number) => {
    setPage(p);
    setShown({});
    scrollRef.current?.scrollTo({ y: 0, animated: false });
  };

  const onLeft = () => {
    if (!cover || !scope) return;
    const left = new Set(cover.left);
    startExam({ id: 'custom', title: leftTitle(title), questions: shuffle(list.filter(q => left.has(q.id))), scope }, router);
  };

  const onDelete = async () => {
    const files = scoped.map(r => r.file);
    const yes = await ask({
      title: 'Delete exam history?', message: `Delete ${files.length} exam${files.length === 1 ? '' : 's'} of "${title}" from Exam History? This cannot be undone.`,
      ok: 'Delete', danger: true,
    });
    if (!yes) return;
    deleteResults(files).then(() => setShown({}), () => {});
  };

  const onAsExam = () => {
    if (onExam) onExam(list);
    else startExam(practiceAsExam(title, list, scope), router);
  };

  const pick = (q: Question, i: number) => {
    if (shown[q.id]) return;
    setShown(s => ({ ...s, [q.id]: { chosen: i, stat: statNow(q.id) } }));
    answerPractice(q.id, i === q.answer ? 'correct' : 'wrong');
  };

  const reveal = (q: Question) => setShown(s => ({ ...s, [q.id]: { stat: statNow(q.id) } }));

  return (
    <Page scrollRef={scrollRef}>
      <H1>{title}</H1>
      <P>{list.length} question{list.length === 1 ? '' : 's'} · click an option to see the answer</P>
      {top}
      <Row className="my-2.5">
        {list.some(gradable) && (
          <Button variant="primary" testID="asExam" onPress={onAsExam}>Take an exam with these</Button>
        )}
      </Row>
      {scope && (
        <ScopeHistory count={scoped.length} onLeft={onLeft} onDelete={onDelete}
          cover={cover && { total: cover.total, done: cover.done, left: cover.left.length, wrong: cover.wrong }} />
      )}
      {part.length ? part.map((q, k) => {
        const s = shown[q.id];
        const can = gradable(q);
        return (
          <McqCard key={q.id} q={q} n={page * SIZE + k + 1} sizes={sizes} testID={`q${k}`}
            reveal={!!s && can} chosen={s?.chosen} locked={!!s} onSelect={can ? i => pick(q, i) : undefined}
            after={s ? <McqAnswer q={q} stat={s.stat} /> : undefined}>
            {!can && !s && <Button testID="showAns" onPress={() => reveal(q)}>Show answer</Button>}
          </McqCard>
        );
      }) : <P>No questions here.</P>}
      {part.some(q => !gradable(q)) && <P>For questions without options to pick, click the question to see the answer.</P>}
      <Row between>
        <Button testID="prev" disabled={!page} onPress={() => goPage(page - 1)} className={!page ? 'opacity-60' : undefined}>← Previous</Button>
        <Txt testID="pageno">{page + 1} / {pages}</Txt>
        <Button testID="next" disabled={page + 1 >= pages} onPress={() => goPage(page + 1)} className={page + 1 >= pages ? 'opacity-60' : undefined}>Next →</Button>
      </Row>
    </Page>
  );
}
