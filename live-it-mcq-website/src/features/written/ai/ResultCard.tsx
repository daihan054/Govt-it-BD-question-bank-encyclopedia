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
  illegible: 'লেখা অস্পষ্ট',
  blank: 'খাতা ফাঁকা',
  off_topic: 'প্রশ্নের সাথে মিল নেই',
  not_answer_sheet: 'এটা উত্তরের খাতা মনে হচ্ছে না',
  injection_attempt: 'খাতায় AI-কে নির্দেশ লেখা ছিল — উপেক্ষা করা হয়েছে',
  model_answer_missing: 'মডেল উত্তর ছিল না — নম্বর কম নির্ভরযোগ্য',
  multiple_questions: 'একাধিক প্রশ্নের উত্তর আছে',
};

const STATUS: Record<RubricRow['status'], string> = { full: '✓', partial: '◐', missing: '✗', wrong: '✗' };

export const confText = (c: number) => (c >= 0.75 ? 'বেশি' : c >= 0.5 ? 'মাঝারি' : 'কম');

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
        <Muted testID="ai-conf">নিশ্চয়তা: {confText(review.confidence)}</Muted>
      </Row>
      {review.flags.length > 0 && (
        <Row className="mt-1.5" gap="gap-1.5">
          {review.flags.map(f => <Pill key={f} tone="warn" testID={`ai-flag-${f}`}>{FLAG_TEXT[f] || f}</Pill>)}
        </Row>
      )}

      <Part title="ক) নম্বর ও কারণ" testID="ai-part-marks">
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
            <Txt semi>যা বাদ পড়েছে</Txt>
            {review.missing.map((m, i) => <Txt key={i} className="[overflow-wrap:anywhere]">{`• ${m}`}</Txt>)}
          </View>
        )}
      </Part>
      <Part title="খ) প্রশ্নের সাথে মিল" testID="ai-part-relevance"><PlainText text={review.relevance} /></Part>
      <Part title="গ) উত্তরের গঠন" testID="ai-part-structure"><PlainText text={review.structure} /></Part>
      <Part title="ঘ) ডেটা, রেফারেন্স ও উদাহরণ" testID="ai-part-data"><PlainText text={review.dataRefs} /></Part>
      <Part title="ঙ) যে ৩টি পরিবর্তনে আরও প্রায় ২ নম্বর পেতেন" testID="ai-part-changes">
        {review.threeChanges.length
          ? review.threeChanges.map((c, i) => <Txt key={i} className="[overflow-wrap:anywhere]">{`${i + 1}. ${c}`}</Txt>)
          : <Muted>—</Muted>}
      </Part>
      {photo && shots.length > 0 && (
        <Part title="চ) লাল কালি" testID="ai-part-ink">
          <Row>
            <Button size="sm" onPress={() => setInk(v => !v)} testID="ai-ink-toggle">{ink ? 'লাল কালি লুকান' : 'লাল কালি দেখান'}</Button>
            {!review.redInk.length && <Muted>AI কোনো দাগ দেয়নি।</Muted>}
          </Row>
          {shots.map((s, p) => (
            <RedInkPage key={s.key} src={s.url} w={s.w} h={s.h} page={p} show={ink} testID={`ai-ink-${p}`}
              inks={review.redInk.filter(r => r.page === p)} score={p === 0 ? score : undefined} />
          ))}
        </Part>
      )}

      <Details summary="AI যেভাবে আপনার খাতা পড়েছে" testID="ai-read">
        <Muted className="block">ভুল পড়ে থাকলে ঠিক করে আবার নম্বর নিন (এটাও দিনের সীমায় গোনা হবে)।</Muted>
        <TextArea rows={8} value={text} onChangeText={setText} testID="ai-transcript" />
        <Row className="mt-2">
          <Button onPress={() => onRegrade(text)} disabled={busy || !text.trim()} testID="ai-regrade">সংশোধন করে আবার নম্বর নিন</Button>
        </Row>
      </Details>
      {review.improved.trim() ? (
        <Details summary="আরও ভালো উত্তর (AI)" testID="ai-better">
          <View className="rounded-lg bg-soft p-2.5"><PlainText text={review.improved} /></View>
        </Details>
      ) : null}
      <Muted className="mt-2 block">AI-র নম্বর আনুমানিক — আসল পরীক্ষকের নম্বর ভিন্ন হতে পারে।</Muted>
      <Row className="mt-2.5">
        <Button variant="primary" onPress={onUse} disabled={busy || used} testID="ai-use">{used ? '✓ নেওয়া হয়েছে' : useLabel}</Button>
        <Button onPress={onReset} disabled={busy} testID="ai-reset">{photo ? 'আবার ছবি দিন' : 'আবার শুরু করুন'}</Button>
      </Row>
    </View>
  );
}
