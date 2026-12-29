import { useState, type ReactNode } from 'react';
import { View } from 'react-native';
import { Button } from '@/components/Button';
import { Details } from '@/components/Details';
import { TextArea } from '@/components/Input';
import { Pill } from '@/components/Pill';
import { Row } from '@/components/Row';
import { Table, Td, Tr } from '@/components/Table';
import { Muted, Txt } from '@/components/Txt';
import type { AiFlag, AiReview, RubricRow } from '@/lib/aiTypes';
import { GRADES } from '@/lib/written';
import type { Shot } from './images';
import { RedInkPage } from './RedInk';

/* Every string of an AiReview came from the model: it is shown only as plain Txt (React escapes it), never as
   Markdown or HTML, so a reply cannot add images, links or scripts to the page. */

export const FLAG_TEXT: Record<AiFlag, string> = {
  illegible: 'Handwriting unclear',
  blank: 'Answer sheet is blank',
  off_topic: 'Does not match the question',
  not_answer_sheet: 'This does not look like an answer sheet',
  injection_attempt: 'The sheet had instructions for the AI — ignored',
  model_answer_missing: 'No model answer — marks are less reliable',
  multiple_questions: 'Answers more than one question',
};

const STATUS: Record<RubricRow['status'], string> = { full: '✓', partial: '◐', missing: '✗', wrong: '✗' };

export const confText = (c: number) => (c >= 0.75 ? 'High' : c >= 0.5 ? 'Medium' : 'Low');

const PlainText = ({ text, testID }: { text: string; testID?: string }) =>
  text.trim() ? <Txt className="whitespace-pre-wrap [overflow-wrap:anywhere]" testID={testID}>{text}</Txt> : <Muted>—</Muted>;

function Part({ title, children, testID }: { title: string; children: ReactNode; testID?: string }) {
  return (
    <View className="mt-3 gap-1" testID={testID}>
      <Txt b>{title}</Txt>
      {children}
    </View>
  );
}

export function ResultCard({ review, photo, shots, useLabel, used, onUse, onRegrade, onReset, busy }: {
  review: AiReview; photo: boolean; shots: Shot[]; useLabel: string; used: boolean;
  onUse: () => void; onRegrade: (transcript: string) => void; onReset: () => void; busy: boolean;
}) {
  const [ink, setInk] = useState(true);
  const [text, setText] = useState(review.transcription);
  const grade = review.grade;
  const score = `${review.marks}/${review.fullMarks}`;
  return (
    <View className="mt-2 rounded-xl border border-line bg-card p-2.5" testID="ai-result">
      <Row between>
        <Row className="items-baseline">
          <Txt b size="text-[2rem]" testID="ai-marks">{`${review.marks} / ${review.fullMarks}`}</Txt>
          <Pill tone={grade === 'ok' ? 'ok' : 'warn'} testID="ai-grade">{GRADES[grade]}</Pill>
        </Row>
        <Muted testID="ai-conf">Confidence: {confText(review.confidence)}</Muted>
      </Row>
      {review.flags.length > 0 && (
        <Row className="mt-1.5" gap="gap-1.5">
          {review.flags.map(f => <Pill key={f} tone="warn" testID={`ai-flag-${f}`}>{FLAG_TEXT[f] || f}</Pill>)}
        </Row>
      )}

      <Part title="A) Marks and reasons" testID="ai-part-marks">
        <PlainText text={review.marksReason} testID="ai-reason" />
        {review.rubric.length > 0 && (
          <Table testID="ai-rubric">
            {review.rubric.map((r, i) => (
              <Tr key={i}>
                <Td>
                  <Txt className="[overflow-wrap:anywhere]">{r.point}</Txt>
                  {r.evidence ? <Muted className="block whitespace-pre-wrap [overflow-wrap:anywhere]">{r.evidence}</Muted> : null}
                </Td>
                <Td del>{`${r.awarded}/${r.max}`}</Td>
                <Td del>{STATUS[r.status] || ''}</Td>
              </Tr>
            ))}
          </Table>
        )}
        {review.missing.length > 0 && (
          <View className="mt-1">
            <Txt semi>What is missing</Txt>
            {review.missing.map((m, i) => <Txt key={i} className="[overflow-wrap:anywhere]">{`• ${m}`}</Txt>)}
          </View>
        )}
      </Part>
      <Part title="B) Relevance to the question" testID="ai-part-relevance"><PlainText text={review.relevance} /></Part>
      <Part title="C) Structure of the answer" testID="ai-part-structure"><PlainText text={review.structure} /></Part>
      <Part title="D) Data, references and examples" testID="ai-part-data"><PlainText text={review.dataRefs} /></Part>
      <Part title="E) 3 changes worth about 2 more marks" testID="ai-part-changes">
        {review.threeChanges.length
          ? review.threeChanges.map((c, i) => <Txt key={i} className="[overflow-wrap:anywhere]">{`${i + 1}. ${c}`}</Txt>)
          : <Muted>—</Muted>}
      </Part>
      {photo && shots.length > 0 && (
        <Part title="F) Red ink" testID="ai-part-ink">
          <Row>
            <Button size="sm" onPress={() => setInk(v => !v)} testID="ai-ink-toggle">{ink ? 'Hide red ink' : 'Show red ink'}</Button>
            {!review.redInk.length && <Muted>AI made no marks.</Muted>}
          </Row>
          {shots.map((s, p) => (
            <RedInkPage key={s.key} src={s.url} w={s.w} h={s.h} page={p} show={ink} testID={`ai-ink-${p}`}
              inks={review.redInk.filter(r => r.page === p)} score={p === 0 ? score : undefined} />
          ))}
        </Part>
      )}

      <Details summary="How AI read your answer" testID="ai-read">
        <Muted className="block">If it misread something, fix it and get marks again (this sends the answer to the AI once more).</Muted>
        <TextArea rows={8} value={text} onChangeText={setText} testID="ai-transcript" />
        <Row className="mt-2">
          <Button onPress={() => onRegrade(text)} disabled={busy || !text.trim()} testID="ai-regrade">Fix and re-mark</Button>
        </Row>
      </Details>
      {review.improved.trim() ? (
        <Details summary="Better answer (AI)" testID="ai-better">
          <View className="rounded-lg bg-soft p-2.5"><PlainText text={review.improved} /></View>
        </Details>
      ) : null}
      <Muted className="mt-2 block">AI marks are an estimate — a real examiner may mark differently.</Muted>
      <Row className="mt-2.5">
        <Button variant="primary" onPress={onUse} disabled={busy || used} testID="ai-use">{used ? '✓ Used' : useLabel}</Button>
        <Button onPress={onReset} disabled={busy} testID="ai-reset">{photo ? 'Try another photo' : 'Start over'}</Button>
      </Row>
    </View>
  );
}
