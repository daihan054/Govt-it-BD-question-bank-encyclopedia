import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useEffect, useMemo, useRef, useState } from 'react';
import type { ScrollViewInstance } from 'react-native';
import { View } from 'react-native';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { TextArea } from '@/components/Input';
import { Markdown } from '@/components/Markdown';
import { Page } from '@/components/Page';
import { Pill } from '@/components/Pill';
import { ProgressBar } from '@/components/ProgressBar';
import { Row } from '@/components/Row';
import { SkeletonCard } from '@/components/Skeleton';
import { Star } from '@/components/Star';
import { B, Txt } from '@/components/Txt';
import { loadAnswers } from '@/data/loaders';
import { dataKeys, fetchWrittenTopics, useImageSizes } from '@/data/queries';
import type { WrittenQuestion } from '@/data/types';
import { tn } from '@/lib/bn';
import { GRADES, writtenProgress } from '@/lib/written';
import type { Grade } from '@/state/types';
import { progressStore, useProgress } from '@/state/store';
import { useIdMaps } from './data';
import { sizesFor } from './imageSizes';
import { H1, P } from './Blocks';

/* The written questions with these ids, in this order. */
function useWrittenByIds(ids: string[]) {
  const maps = useIdMaps();
  const topics = useMemo(() => (maps ? [...new Set(ids.map(id => maps.written.get(id)).filter((t): t is string => !!t))].sort() : null), [ids, maps]);
  const q = useQuery({
    queryKey: ['mcq-feature', 'written', ...(topics ?? [])],
    queryFn: () => fetchWrittenTopics(topics as string[]),
    enabled: !!topics,
    staleTime: Infinity,
    gcTime: Infinity,
  });
  return useMemo(() => {
    if (!q.data) return undefined;
    const m = new Map(q.data.map(x => [x.id, x]));
    return ids.map(id => m.get(id)).filter((x): x is WrittenQuestion => !!x);
  }, [ids, q.data]);
}

/* app.js writtenPractice(title, list, i), for the written search hits and written favourites
   (the written group has the full written screens). */
export function WrittenHits({ title, ids }: { title: string; ids: string[] }) {
  const list = useWrittenByIds(ids);
  const [i, setI] = useState(0);
  const [finished, setFinished] = useState(false);
  const scrollRef = useRef<ScrollViewInstance>(null);
  const goTo = (k: number) => {
    setI(k);
    scrollRef.current?.scrollTo({ y: 0, animated: false });
  };

  if (!list) return <Page><H1>{title}</H1><SkeletonCard options={0} /></Page>;
  if (!list.length) return <Page><H1>{title}</H1><P>এখানে কোনো প্রশ্ন নেই।</P></Page>;
  if (finished) {
    return (
      <Page>
        <Card>
          <H1>এই তালিকা শেষ 🎉</H1>
          <Txt>যেগুলো পারেননি সেগুলো নির্দিষ্ট দিনে revision-এ ফিরে আসবে।</Txt>
          <Button variant="primary" href="/written">Written হোম</Button>
        </Card>
      </Page>
    );
  }
  const k = Math.max(0, Math.min(i, list.length - 1));
  return (
    <Page scrollRef={scrollRef}>
      <Row between>
        <H1>{title}</H1>
        <P>{k + 1} / {list.length}</P>
      </Row>
      <ProgressBar value={(k + 1) / list.length} className="my-2" />
      <WrittenOne key={list[k].id} q={list[k]} onNext={() => (k + 1 < list.length ? goTo(k + 1) : setFinished(true))} skip={() => goTo(k + 1)} />
      <Row between>
        <Button testID="prev" disabled={!k} className={!k ? 'opacity-60' : undefined} onPress={() => goTo(k - 1)}>← আগের</Button>
        <Button testID="next" disabled={k + 1 >= list.length} className={k + 1 >= list.length ? 'opacity-60' : undefined} onPress={() => goTo(k + 1)}>পরের →</Button>
      </Row>
    </Page>
  );
}

function WrittenOne({ q, onNext, skip }: { q: WrittenQuestion; onNext: () => void; skip: () => void }) {
  const client = useQueryClient();
  const sizes = useImageSizes().data;
  const starred = useProgress(s => s.bookmarks.includes(q.id));
  const toggle = useProgress(s => s.toggleBookmark);
  const saveDraft = useProgress(s => s.saveDraft);
  const gradeWritten = useProgress(s => s.gradeWritten);
  const [h] = useState(() => writtenProgress(progressStore.getState().written).get(q.id));
  const [draft, setDraft] = useState(() => progressStore.getState().drafts[q.id] || '');
  const [answer, setAnswer] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  useEffect(() => { setAnswer(null); }, [q.id]);

  const show = () => {
    setLoading(true);
    client.fetchQuery({ queryKey: dataKeys.answers(q.topic), queryFn: () => loadAnswers(q.topic), staleTime: Infinity, gcTime: Infinity })
      .catch(() => ({} as Record<string, string>))
      .then(all => setAnswer(all[q.id] ?? '(উত্তরটি পাওয়া যায়নি)'));
  };
  const grade = (g: Grade) => {
    gradeWritten(q.id, g);
    onNext();
  };

  return (
    <View className="mb-3 rounded-xl border border-line bg-card p-4" testID="wq">
      <View className="mb-2 flex-row flex-wrap justify-between gap-2">
        <Row>
          <Pill>{tn(q.topic)}</Pill>
          {q.sub ? <Pill>{q.sub}</Pill> : null}
          {q.asked > 1 ? <Pill tone="ok">{`${q.asked} টি পরীক্ষায় এসেছে`}</Pill> : null}
          {h && h.grade ? <Pill tone={h.grade === 'ok' ? 'ok' : 'warn'}>{`গতবার: ${GRADES[h.grade as Grade]}`}</Pill> : null}
        </Row>
        <Star on={starred} onPress={() => toggle(q.id)} />
      </View>
      <Markdown text={q.q} imageSizes={sizesFor(sizes, q.q)} />
      <P className="mt-2.5">আগে নিজে উত্তরটা লেখার চেষ্টা করুন — খাতায়, অথবা মূল পয়েন্টগুলো এখানে টুকে রাখুন।</P>
      <TextArea rows={5} value={draft} testID="draft" placeholder="আপনার উত্তর বা মূল পয়েন্ট (না লিখলেও চলবে)"
        onChangeText={t => { setDraft(t); saveDraft(q.id, t); }} />
      <Row className="mt-2.5">
        {answer === null && <Button variant="primary" testID="show" disabled={loading} onPress={show}>{loading ? 'আসছে…' : 'উত্তর দেখুন'}</Button>}
        <Button testID="skip" onPress={skip}>এটা বাদ, পরেরটা →</Button>
      </Row>
      {answer !== null && (
        <View className="lm-reveal">
          <View className="mt-2.5 rounded-r-lg border-l-[3px] border-blue bg-soft px-3 py-2.5">
            <Txt><B>মডেল উত্তর</B></Txt>
            <Markdown text={answer} variant="expl" imageSizes={sizesFor(sizes, answer)} />
            <Row>{(q.exams || []).map((e, n) => <Pill key={n}>{e}</Pill>)}</Row>
          </View>
          <Card className="mt-2.5">
            <Txt b>নিজেকে সৎভাবে নম্বর দিন</Txt>
            <P>এটাই ঠিক করে প্রশ্নটা কবে আবার ফিরে আসবে।</P>
            <Row>{(Object.keys(GRADES) as Grade[]).map(g => <Button key={g} testID={`g-${g}`} onPress={() => grade(g)}>{GRADES[g]}</Button>)}</Row>
          </Card>
        </View>
      )}
    </View>
  );
}
