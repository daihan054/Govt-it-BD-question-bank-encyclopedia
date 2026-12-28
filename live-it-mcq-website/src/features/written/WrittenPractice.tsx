import { useEffect, useRef, useState, type ReactNode } from 'react';
import type { ScrollViewInstance } from 'react-native';
import { View } from 'react-native';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { TextArea } from '@/components/Input';
import { Page } from '@/components/Page';
import { Pill } from '@/components/Pill';
import { ProgressBar } from '@/components/ProgressBar';
import { Row } from '@/components/Row';
import { SkeletonCard } from '@/components/Skeleton';
import { Star } from '@/components/Star';
import { Heading, Muted, Txt } from '@/components/Txt';
import type { WrittenQuestion } from '@/data/types';
import { tn } from '@/lib/bn';
import { GRADES } from '@/lib/written';
import type { AiSummary, Grade } from '@/state/types';
import { progressStore, useProgress } from '@/state/store';
import { AiEntry } from './ai/AiEntry';
import { modelAnswer, useWrittenProg } from './data';
import { AskedPill, Expl, QBox, QHead } from './ui';
import { WMarkdown } from './WMarkdown';

/* app.js writtenPractice(): one question at a time, attempt first, then the model answer and a self-grade. */
export function WrittenPractice({ title, list, top }: { title: string; list: WrittenQuestion[] | undefined; top?: ReactNode }) {
  const [index, setIndex] = useState(0);
  const [finished, setFinished] = useState(false);
  const [busy, setBusy] = useState(false);
  const [model, setModel] = useState<{ id: string; text: string } | null>(null);
  const [ai, setAi] = useState<{ id: string; grade: Grade; summary: AiSummary } | null>(null);
  const scroll = useRef<ScrollViewInstance>(null);
  const prog = useWrittenProg();
  const marked = useProgress(s => s.bookmarks);
  const drafts = useProgress(s => s.drafts);
  const current = useRef<string | null>(null);

  const n = list?.length ?? 0;
  const i = Math.max(0, Math.min(index, n - 1));
  const q = list && n ? list[i] : undefined;
  current.current = q?.id ?? null;

  useEffect(() => {
    scroll.current?.scrollTo({ y: 0, animated: false });
  }, [i, finished]);

  if (!list) {
    return (
      <Page>
        <Heading className="block">{title}</Heading>
        <SkeletonCard options={0} />
      </Page>
    );
  }
  if (!q) {
    return (
      <Page>
        <Heading className="block">{title}</Heading>
        <Muted className="block">No questions here.</Muted>
      </Page>
    );
  }
  if (finished) {
    return (
      <Page scrollRef={scroll}>
        <Card testID="wdone">
          <Heading>List finished 🎉</Heading>
          <Txt>The ones you missed will come back for revision on their due day.</Txt>
          <Button variant="primary" href="/written">Written home</Button>
        </Card>
      </Page>
    );
  }

  const h = prog.get(q.id);
  const goTo = (k: number) => {
    setModel(null);
    setAi(null);
    setBusy(false);
    setIndex(Math.max(0, Math.min(k, n - 1)));
  };
  const show = async () => {
    setBusy(true);
    const id = q.id;
    const text = await modelAnswer(q);
    if (current.current === id) setModel({ id, text });
  };
  const sug = ai && ai.id === q.id ? ai : null;
  const grade = (g: Grade) => {
    if (sug) progressStore.getState().gradeWritten(q.id, g, undefined, sug.summary);
    else progressStore.getState().gradeWritten(q.id, g);
    if (i + 1 < n) goTo(i + 1);
    else setFinished(true);
  };
  const shown = model && model.id === q.id ? model.text : null;

  return (
    <Page scrollRef={scroll}>
      <Row between>
        <Heading>{title}</Heading>
        <Muted testID="wpos">{i + 1} / {n}</Muted>
      </Row>
      <ProgressBar value={(i + 1) / n} className="my-2" />
      {top}
      <QBox key={q.id}>
        <QHead>
          <Row className="shrink content-center">
            <Pill>{tn(q.topic)}</Pill>
            {q.sub ? <Pill>{q.sub}</Pill> : null}
            <AskedPill asked={q.asked} />
            {h && h.grade ? <Pill tone={h.grade === 'ok' ? 'ok' : 'warn'}>Last time: {GRADES[h.grade]}</Pill> : null}
          </Row>
          <Star on={marked.includes(q.id)} onPress={() => progressStore.getState().toggleBookmark(q.id)} />
        </QHead>
        <WMarkdown text={q.q} />
        <Muted className="mt-1">Try writing the answer yourself first — on paper, or jot the key points here.</Muted>
        <TextArea rows={5} testID="draft" defaultValue={(drafts || {})[q.id] || ''}
          placeholder="Your answer or key points (optional)"
          onChangeText={t => progressStore.getState().saveDraft(q.id, t)} />
        <AiEntry key={q.id} q={q} draft={(drafts || {})[q.id]} label="📷 Add a photo of your answer — AI will mark it" testID="ai" useLabel="Use these marks"
          onResult={(r, summary) => {
            setAi({ id: q.id, grade: r.grade, summary });
            if (shown === null && !busy) show();
          }}
          onUse={r => grade(r.grade)} />
        <Row className="mt-[19px]">
          {shown === null && (
            <Button variant="primary" onPress={show} disabled={busy} testID="show">{busy ? 'Loading…' : 'Show answer'}</Button>
          )}
          <Button onPress={() => goTo(i + 1)} testID="skip">Skip, next →</Button>
        </Row>
        {shown !== null && (
          <View className="lm-reveal" testID="model">
            <Expl>
              <Txt b>Model answer</Txt>
              <WMarkdown text={shown} variant="expl" />
              <Row>{(q.exams || []).map((e, k) => <Pill key={k}>{e}</Pill>)}</Row>
            </Expl>
            <Card className="mt-2.5">
              <Txt b>Mark yourself honestly</Txt>
              <Muted>This decides when the question comes back for revision.</Muted>
              <Row testID="gbtns">
                {(Object.entries(GRADES) as [Grade, string][]).map(([k, label]) => (
                  <Button key={k} onPress={() => grade(k)} testID={`g-${k}`} variant={sug?.grade === k ? 'expl' : 'default'}>
                    {sug?.grade === k ? `${label} · AI suggests` : label}
                  </Button>
                ))}
              </Row>
            </Card>
          </View>
        )}
      </QBox>
      <Row between>
        <Button onPress={() => goTo(i - 1)} disabled={!i} testID="prev">← Previous</Button>
        <Button onPress={() => goTo(i + 1)} disabled={i + 1 >= n} testID="next">Next →</Button>
      </Row>
    </Page>
  );
}
