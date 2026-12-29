import { type ReactNode } from 'react';
import { Button } from '@/components/Button';
import { ScopeHistory } from '@/components/Card';
import { Page } from '@/components/Page';
import { Row } from '@/components/Row';
import { SkeletonCard } from '@/components/Skeleton';
import { Txt } from '@/components/Txt';
import { useImageSizes } from '@/data/queries';
import type { Question } from '@/data/types';
import { gradable } from '@/lib/settings';
import type { Scope } from '@/state/types';
import { ExplainProvider } from './explain';
import { McqAnswer, McqCard } from './McqCard';
import { PRACTICE_SIZE as SIZE, usePractice } from './usePractice';
import { H1, P } from './Blocks';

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
  const sizes = useImageSizes().data;
  const { scrollRef, page, pages, part, shown, scoped, cover, goPage, onLeft, onDelete, onAsExam, pick, reveal } =
    usePractice({ title, list, scope, onExam });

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
