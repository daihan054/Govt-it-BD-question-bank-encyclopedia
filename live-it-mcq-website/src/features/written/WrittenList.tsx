import { useRef, useState, type ReactNode } from 'react';
import type { ScrollViewInstance } from 'react-native';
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
import type { AiSummary, Grade } from '@/state/types';
import { progressStore, useProgress } from '@/state/store';
import { AiEntry } from './ai/AiEntry';
import { modelAnswer, useWrittenProg } from './data';
import { AskedPill, ExamTags, Expl, qCount, QBox, QHead } from './ui';
import { WMarkdown } from './WMarkdown';

const SIZE = 20;

/* A topic's written questions as one list, 20 a page, like the MCQ practice page. Under each question a collapsed
   block holds the attempt (draft), the model answer and the self-grade; grading opens the next one, and the answer
   can be hidden again with the button under it. `top` is shown between the count line and the questions. */
export function WrittenList({ title, list, top }: { title: string; list: WrittenQuestion[] | undefined; top?: ReactNode }) {
  const [page, setPage] = useState(0);
  const [open, setOpen] = useState<Set<string>>(() => new Set());
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState<Set<string>>(() => new Set());
  const [graded, setGraded] = useState<Record<string, Grade>>({});
  const [ai, setAi] = useState<Record<string, { grade: Grade; summary: AiSummary }>>({});
  const scroll = useRef<ScrollViewInstance>(null);
  const cards = useRef<Record<string, unknown>>({});
  const prog = useWrittenProg();
  const marked = useProgress(s => s.bookmarks);
  const drafts = useProgress(s => s.drafts);

  if (!list) {
    return (
      <Page>
        <Heading className="block">{title}</Heading>
        <SkeletonCard options={0} />
        <SkeletonCard options={0} />
      </Page>
    );
  }

  const pages = Math.max(1, Math.ceil(list.length / SIZE));
  const part = list.slice(page * SIZE, (page + 1) * SIZE);

  const setOne = (id: string, on: boolean) => setOpen(s => {
    const next = new Set(s);
    if (on) next.add(id);
    else next.delete(id);
    return next;
  });
  const goPage = (p: number, openFirst = false) => {
    setPage(p);
    setOpen(openFirst ? new Set([list[p * SIZE].id]) : new Set());
    scroll.current?.scrollTo({ y: 0, animated: false });
  };
  const reveal = async (q: WrittenQuestion) => {
    setBusy(s => new Set(s).add(q.id));
    const text = await modelAnswer(q);
    setAnswers(a => ({ ...a, [q.id]: text }));
    setBusy(s => { const next = new Set(s); next.delete(q.id); return next; });
  };
  const scrollTo = (id: string) => setTimeout(() => {
    const el = cards.current[id] as unknown as HTMLElement | null;
    if (el && typeof el.scrollIntoView === 'function') el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 30);
  const hide = (q: WrittenQuestion) => {
    setAnswers(a => { const rest = { ...a }; delete rest[q.id]; return rest; });
    scrollTo(q.id);
  };
  /* close this question's block and open the next one's, on the next page when this was the last */
  const next = (k: number) => {
    const at = page * SIZE + k;
    setOne(list[at].id, false);
    if (k + 1 < part.length) {
      const id = part[k + 1].id;
      setOne(id, true);
      scrollTo(id);
    } else if (page + 1 < pages) goPage(page + 1, true);
  };
  const grade = (q: WrittenQuestion, k: number, g: Grade) => {
    const summary = ai[q.id]?.summary;
    if (summary) progressStore.getState().gradeWritten(q.id, g, undefined, summary);
    else progressStore.getState().gradeWritten(q.id, g);
    setGraded(s => ({ ...s, [q.id]: g }));
    next(k);
  };

  return (
    <Page scrollRef={scroll}>
      <Heading className="block">{title}</Heading>
      <Muted className="block">{qCount(list.length)} · Open "Write and check answer" under each one and try it yourself first</Muted>
      {top}
      {part.length ? part.map((q, k) => {
        const n = page * SIZE + k + 1;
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
                <Star on={marked.includes(q.id)} onPress={() => progressStore.getState().toggleBookmark(q.id)} />
              </QHead>
              <WMarkdown text={q.q} />
              <ExamTags exams={q.exams} />
              <Details boxed summary="✍️ Write and check answer" open={open.has(q.id)} onToggle={on => setOne(q.id, on)} testID={`wans${k}`}>
                <Muted className="mt-2 block">Try writing the answer yourself first — on paper, or jot the key points here.</Muted>
                <TextArea rows={5} testID={`draft${k}`} defaultValue={(drafts || {})[q.id] || ''}
                  placeholder="Your answer or key points (optional)"
                  onChangeText={t => progressStore.getState().saveDraft(q.id, t)} />
                <AiEntry q={q} draft={(drafts || {})[q.id]} label="📷 Add a photo of your answer — AI will mark it" testID={`ai${k}`}
                  useLabel="Use these marks"
                  onResult={(r, summary) => {
                    setAi(s => ({ ...s, [q.id]: { grade: r.grade, summary } }));
                    if (answers[q.id] === undefined) reveal(q);
                  }}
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
