import { useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, View } from 'react-native';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { Details } from '@/components/Details';
import { Check, Input } from '@/components/Input';
import { Page } from '@/components/Page';
import { Row } from '@/components/Row';
import { SkeletonText } from '@/components/Skeleton';
import { B, Muted, Txt } from '@/components/Txt';
import { tn } from '@/lib/bn';
import { quizBase, quizExam, quizSubKey, quizTree, type QuizType } from '@/lib/exam';
import { examMinutes, examPool, perQSec, visibleBank } from '@/lib/settings';
import { useProgress, useSettings } from '@/state/store';
import { Field } from '@/features/mcq/Field';
import { Select } from '@/features/mcq/Select';
import { useAllMcq, useHist } from '@/features/mcq/data';
import { startExam } from '@/features/mcq/startExam';
import { H1, P } from '@/features/mcq/Blocks';

const TYPES = [
  { value: 'all', label: 'সব প্রশ্ন' },
  { value: 'unseen', label: 'যেগুলো আগে দেখিনি' },
  { value: 'wrongskip', label: 'ভুল ও বাদ দেওয়া' },
  { value: 'fav', label: 'পছন্দের' },
];
const SOURCES = [
  { value: 'all', label: 'সব (বিগত + practice)' },
  { value: 'previous', label: 'শুধু বিগত বছরের' },
];

export default function QuizMaster() {
  const router = useRouter();
  const s = useSettings();
  const bank = useAllMcq().data;
  const hist = useHist();
  const bookmarks = useProgress(st => st.bookmarks);
  const [type, setType] = useState<QuizType>('all');
  const [src, setSrc] = useState<'all' | 'previous'>('all');
  const [n, setN] = useState('25');
  const [neg, setNeg] = useState('0.25');
  const [sel, setSel] = useState<Set<string>>(() => new Set());
  const [round, setRound] = useState(0);

  const base = useMemo(() => (bank ? quizBase(examPool(visibleBank(bank, s)), src, type, hist, bookmarks) : null), [bank, s, src, type, hist, bookmarks]);
  const tree = useMemo(() => (base ? quizTree(base) : []), [base]);
  const avail = useMemo(() => (base ? base.filter(q => sel.has(quizSubKey(q))).length : 0), [base, sel]);
  const shownN = Math.min(Math.max(1, +n || 25), avail || 1);

  const setKeys = (keys: string[], on: boolean) => setSel(prev => {
    const x = new Set(prev);
    keys.forEach(k => (on ? x.add(k) : x.delete(k)));
    return x;
  });

  const reset = () => {
    setSel(new Set());
    setType('all');
    setSrc('all');
    setRound(r => r + 1);
  };

  const go = () => {
    if (!sel.size) { window.alert('অন্তত একটি সাবটপিক বাছুন।'); return; }
    if (!base) return;
    const exam = quizExam(base, sel, type, Math.max(1, +n || 25), +neg || 0, s, hist);
    if (!exam) { window.alert('এই বাছাইয়ে কোনো প্রশ্ন নেই।'); return; }
    startExam(exam, router);
  };

  return (
    <Page>
      <H1>Quiz Master</H1>
      <P>নিজের মতো সাবজেক্ট ও সাবটপিক বেছে কুইজ বানান — LiveMCQ-র মতো, কিন্তু সাবটপিক ধরে, আর পুরোটা অফলাইন।</P>
      <Card>
        <Row gap="gap-3.5" className="mb-[6px]">
          <Field label="প্রশ্নের ধরন"><Select testID="qtype" value={type} options={TYPES} onChange={v => { setType(v as QuizType); setRound(r => r + 1); }} /></Field>
          <Field label="উৎস"><Select testID="src" value={src} options={SOURCES} onChange={v => { setSrc(v as 'all' | 'previous'); setRound(r => r + 1); }} /></Field>
          <Field label="প্রশ্ন"><Input number testID="n" value={n} onChangeText={setN} keyboardType="numeric" /></Field>
          <Field label="ভুলে কাটা"><Input number testID="neg" value={neg} onChangeText={setNeg} keyboardType="decimal-pad" /></Field>
        </Row>
        <Row between className="my-2">
          <Txt size="text-[15px]">বাছাই করা সাবটপিক: <B>{String(sel.size)}</B> · পাওয়া যাবে: <B>{String(avail)}</B> টি</Txt>
          <P testID="thint">⏱ ~{Math.round(examMinutes(shownN, s))} মিনিট ({perQSec(s)}s × প্রশ্ন)</P>
        </Row>
        <View key={round} testID="tree">
          {!base ? <SkeletonText lines={6} /> : tree.length ? tree.map(([t, subs, sum]) => (
            <Details key={t} boxed testID={`subj-${t}`} summary={
              <>
                <Txt><B>{tn(t)}</B> <Muted>{sum} টি</Muted></Txt>
                <Button size="xs" className="ml-auto" testID="selall" onPress={() => setKeys(subs.map(([x]) => t + '|' + x), true)}>সব বাছুন</Button>
              </>
            }>
              {subs.map(([x, c]) => {
                const key = t + '|' + x;
                return (
                  <Pressable key={x} onPress={() => setKeys([key], !sel.has(key))} testID="subrow"
                    className="mt-[6px] flex-row items-center gap-2 border-t border-line px-0.5 py-[5px] web:cursor-pointer">
                    <Check checked={sel.has(key)} onChange={v => setKeys([key], v)} />
                    <Txt className="flex-1">{x}</Txt>
                    <P>{c}</P>
                  </Pressable>
                );
              })}
            </Details>
          )) : <P>এই বাছাইয়ে কোনো প্রশ্ন নেই।</P>}
        </View>
        <Row className="mt-3">
          <Button variant="primary" testID="go" onPress={go}>কুইজ শুরু</Button>
          <Button testID="reset" onPress={reset}>রিসেট</Button>
        </Row>
      </Card>
    </Page>
  );
}
