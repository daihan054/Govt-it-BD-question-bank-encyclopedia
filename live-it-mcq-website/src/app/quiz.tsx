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
import { quizBase, quizExam, quizSubKey, quizTree, subLabel, type QuizType } from '@/lib/exam';
import { examMinutes, examPool, perQSec, visibleBank } from '@/lib/settings';
import { tell } from '@/state/dialog';
import { useProgress, useSettings } from '@/state/store';
import { Field } from '@/features/mcq/Field';
import { Select } from '@/features/mcq/Select';
import { useAllMcq, useHist } from '@/features/mcq/data';
import { startExam } from '@/features/mcq/startExam';
import { H1, P } from '@/features/mcq/Blocks';

const TYPES = [
  { value: 'all', label: 'All questions' },
  { value: 'unseen', label: 'Not seen yet' },
  { value: 'wrongskip', label: 'Wrong and skipped' },
  { value: 'fav', label: 'Favourites' },
];
const SOURCES = [
  { value: 'all', label: 'All (previous-year + practice)' },
  { value: 'previous', label: 'Previous-year only' },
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
    if (!sel.size) { void tell('Pick at least one subtopic.'); return; }
    if (!base) return;
    const exam = quizExam(base, sel, type, Math.max(1, +n || 25), +neg || 0, s, hist);
    if (!exam) { void tell('No questions match this selection.'); return; }
    startExam(exam, router);
  };

  return (
    <Page>
      <H1>Quiz Master</H1>
      <P>Build a quiz from the subjects and subtopics you choose. Like LiveMCQ, but by subtopic, and fully offline.</P>
      <Card>
        <Row gap="gap-3.5" className="mb-[6px]">
          <Field label="Question type"><Select testID="qtype" value={type} options={TYPES} onChange={v => { setType(v as QuizType); setRound(r => r + 1); }} /></Field>
          <Field label="Source"><Select testID="src" value={src} options={SOURCES} onChange={v => { setSrc(v as 'all' | 'previous'); setRound(r => r + 1); }} /></Field>
          <Field label="Questions"><Input number testID="n" value={n} onChangeText={setN} keyboardType="numeric" /></Field>
          <Field label="Cut per wrong"><Input number testID="neg" value={neg} onChangeText={setNeg} keyboardType="decimal-pad" /></Field>
        </Row>
        <Row between className="my-2">
          <Txt size="text-[15px]">Subtopics selected: <B>{String(sel.size)}</B> · Questions available: <B>{String(avail)}</B></Txt>
          <P testID="thint">⏱ ~{Math.round(examMinutes(shownN, s))} min ({perQSec(s)}s × questions)</P>
        </Row>
        <View key={round} testID="tree">
          {!base ? <SkeletonText lines={6} /> : tree.length ? tree.map(([t, subs, sum]) => (
            <Details key={t} boxed testID={`subj-${t}`} summary={
              <>
                <Txt><B>{tn(t)}</B> <Muted>{sum}</Muted></Txt>
                <Button size="xs" className="ml-auto" testID="selall" onPress={() => setKeys(subs.map(([x]) => t + '|' + x), true)}>Select all</Button>
              </>
            }>
              {subs.map(([x, c]) => {
                const key = t + '|' + x;
                return (
                  <Pressable key={x} onPress={() => setKeys([key], !sel.has(key))} testID="subrow"
                    className="mt-[6px] flex-row items-center gap-2 border-t border-line px-0.5 py-[5px] web:cursor-pointer">
                    <Check checked={sel.has(key)} onChange={v => setKeys([key], v)} />
                    <Txt className="flex-1">{subLabel(x)}</Txt>
                    <P>{c}</P>
                  </Pressable>
                );
              })}
            </Details>
          )) : <P>No questions match this selection.</P>}
        </View>
        <Row className="mt-3">
          <Button variant="primary" testID="go" onPress={go}>Start quiz</Button>
          <Button testID="reset" onPress={reset}>Reset</Button>
        </Row>
      </Card>
    </Page>
  );
}
