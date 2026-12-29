import type { ReactNode } from 'react';
import { View } from 'react-native';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { Details } from '@/components/Details';
import { TextArea } from '@/components/Input';
import { Page } from '@/components/Page';
import { Pill } from '@/components/Pill';
import { Row } from '@/components/Row';
import { SkeletonCard } from '@/components/Skeleton';
import { Star } from '@/components/Star';
import { B, Heading, Muted, Txt } from '@/components/Txt';
import type { WrittenQuestion } from '@/data/types';
import { tn } from '@/lib/bn';
import { GRADES } from '@/lib/written';
import type { Grade } from '@/state/types';
import { AiEntry } from './ai/AiEntry';
import { AskedPill, ExamTags, Expl, qCount, QBox, QHead } from './ui';
import { useWrittenList } from './useWrittenList';
import { WMarkdown } from './WMarkdown';

/* A topic's written questions as one list, 20 a page, like the MCQ practice page. Under each question a collapsed
   block holds the attempt (draft), the model answer and the self-grade; grading opens the next one, and the answer
   can be hidden again with the button under it. `top` is shown between the count line and the questions. */
export function WrittenList({ title, list, top }: { title: string; list: WrittenQuestion[] | undefined; top?: ReactNode }) {
  const { page, pages, part, offset, open, setOne, answers, busy, graded, ai, scroll, cards, prog, marked, drafts,
    goPage, reveal, hide, grade, aiResult, toggleBookmark, saveDraft } = useWrittenList(list);

  if (!list) {
    return (
      <Page>
        <Heading className="block">{title}</Heading>
        <SkeletonCard options={0} />
        <SkeletonCard options={0} />
      </Page>
    );
  }

  return (
    <Page scrollRef={scroll}>
      <Heading className="block">{title}</Heading>
      <Muted className="block">{qCount(list.length)} · Open "Write and check answer" under each one and try it yourself first</Muted>
      {top}
      {part.length ? part.map((q, k) => {
        const n = offset + k + 1;
        const h = prog.get(q.id);
        const now = graded[q.id];
        const text = answers[q.id];
        return (
          <View key={q.id} ref={r => { cards.current[q.id] = r; }}>
            <QBox testID={`wq${k}`} className="mt-3">
              <QHead>
                <Row className="shrink content-center">
                  <B>Question {n}</B>
                  <Pill>{tn(q.topic)}</Pill>
                  {q.sub ? <Pill>{q.sub}</Pill> : null}
                  <AskedPill asked={q.asked} />
                  {now ? <Pill tone={now === 'ok' ? 'ok' : 'warn'}>Now: {GRADES[now]}</Pill>
                    : h && h.grade ? <Pill tone={h.grade === 'ok' ? 'ok' : 'warn'}>Last time: {GRADES[h.grade]}</Pill> : null}
                </Row>
                <Star on={marked.includes(q.id)} onPress={() => toggleBookmark(q.id)} />
              </QHead>
              <WMarkdown text={q.q} />
              <ExamTags exams={q.exams} />
              <Details boxed summary="✍️ Write and check answer" open={open.has(q.id)} onToggle={on => setOne(q.id, on)} testID={`wans${k}`}>
                <Muted className="mt-2 block">Try writing the answer yourself first — on paper, or jot the key points here.</Muted>
                <TextArea rows={5} testID={`draft${k}`} defaultValue={drafts[q.id] || ''}
                  placeholder="Your answer or key points (optional)"
                  onChangeText={t => saveDraft(q.id, t)} />
                <AiEntry q={q} draft={drafts[q.id]} label="📷 Add a photo of your answer — AI will mark it" testID={`ai${k}`}
                  useLabel="Use these marks"
                  onResult={(r, summary) => aiResult(q, { grade: r.grade, summary })}
                  onUse={r => grade(q, k, r.grade)} />
                {text === undefined && (
                  <Row className="mt-[19px]">
                    <Button variant="primary" onPress={() => reveal(q)} disabled={busy.has(q.id)} testID={`show${k}`}>
                      {busy.has(q.id) ? 'Loading…' : 'Show answer'}
                    </Button>
                  </Row>
                )}
                {text !== undefined && (
                  <View className="lm-reveal" testID={`model${k}`}>
                    <Expl>
                      <Txt b>Model answer</Txt>
                      <WMarkdown text={text} variant="expl" />
                    </Expl>
                    <Card className="mt-2.5">
                      <Txt b>Mark yourself honestly</Txt>
                      <Muted>This decides when the question comes back for revision.</Muted>
                      <Row testID={`gbtns${k}`}>
                        {(Object.entries(GRADES) as [Grade, string][]).map(([g, label]) => (
                          <Button key={g} onPress={() => grade(q, k, g)} testID={`g${k}-${g}`}
                            variant={ai[q.id]?.grade === g ? 'expl' : 'default'}>
                            {ai[q.id]?.grade === g ? `${label} · AI suggests` : label}
                          </Button>
                        ))}
                      </Row>
                    </Card>
                    <Row className="mt-2.5">
                      <Button onPress={() => hide(q)} testID={`hide${k}`}>▲ Hide answer</Button>
                    </Row>
                  </View>
                )}
              </Details>
            </QBox>
          </View>
        );
      }) : <Muted className="mt-3 block">No questions here.</Muted>}
      {pages > 1 && (
        <Row between>
          <Button testID="prev" disabled={!page} onPress={() => goPage(page - 1)} className={!page ? 'opacity-60' : undefined}>← Previous</Button>
          <Txt testID="pageno">{page + 1} / {pages}</Txt>
          <Button testID="next" disabled={page + 1 >= pages} onPress={() => goPage(page + 1)} className={page + 1 >= pages ? 'opacity-60' : undefined}>Next →</Button>
        </Row>
      )}
    </Page>
  );
}
