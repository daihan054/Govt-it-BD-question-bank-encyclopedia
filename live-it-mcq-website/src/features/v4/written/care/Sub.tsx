import { useEffect, useRef } from 'react';
import { View } from 'react-native';
import { TextArea } from '@/components/Input';
import type { WrittenQuestion } from '@/data/types';
import { tn } from '@/lib/bn';
import { v4WRead } from '@/lib/v4paths';
import { wLeftNote } from '@/lib/wcover';
import { GRADES } from '@/lib/written';
import type { Grade } from '@/state/types';
import { timeText } from '@/features/v3/CountDialog';
import { useWSource } from '@/features/v3/written/data';
import { useWCareSub } from '@/features/v3/written/useWCareSub';
import { AiEntry } from '@/features/written/ai/AiEntry';
import { qCount } from '@/features/written/ui';
import { useWrittenList } from '@/features/written/useWrittenList';
import { WMarkdown } from '@/features/written/WMarkdown';
import {
  Btn, Card, CountSheet, Disclosure, EmptyState, ErrorState, IconBtn, Meter, Pager, SkeletonCard, SourceChip, StickyActionBar, T, Tag, COPY, useDesktop,
} from '../../kit';
import { PageHeader } from '../../shell/PageHeader';
import type { ScreenProps } from '../../shell/types';
import { WCOPY } from './copy';

const C = WCOPY.sub;
const K = WCOPY.card;
const GRADE_LIST = Object.entries(GRADES) as [Grade, string][];

type ListState = ReturnType<typeof useWrittenList>;

/* one question: its pills, the question, its exams (a practice question's source as a 📘 pill, as on MCQ cards), and
   the "Write and check answer" disclosure with the draft, the AI entry, the model answer and the self-grade (grading
   opens the next one) */
function QCard({ q, k, n, s }: { q: WrittenQuestion; k: number; n: number; s: ListState }) {
  const h = s.prog.get(q.id);
  const now = s.graded[q.id];
  const text = s.answers[q.id];
  const starred = s.marked.includes(q.id);
  const ai = s.ai[q.id];
  return (
    <View ref={r => { s.cards.current[q.id] = r; }}>
      <Card className="mb-3" testID={`wq${k}`}>
        <View className="mb-1 flex-row items-start justify-between gap-2">
          <View className="min-w-0 flex-1 flex-row flex-wrap items-center gap-1.5">
            <T v="label" b tone="sub">{COPY.question(n)}</T>
            <View className="max-w-full"><Tag label={tn(q.topic)} /></View>
            {q.sub ? <View className="max-w-full"><Tag label={q.sub} testID="wq-subtag" /></View> : null}
            {q.asked > 1 ? <Tag label={K.asked(q.asked)} tone="ok" /> : null}
            {now ? <Tag label={K.now(GRADES[now])} tone={now === 'ok' ? 'ok' : 'warn'} testID={`wnow${k}`} />
              : h && h.grade ? <Tag label={K.last(GRADES[h.grade])} tone={h.grade === 'ok' ? 'ok' : 'warn'} testID={`wlast${k}`} /> : null}
          </View>
          <IconBtn icon="star" label={starred ? COPY.star.on : COPY.star.off} onPress={() => s.toggleBookmark(q.id)} selected={starred}
            tone={starred ? 'warn' : 'sub'} testID={`wq${k}-star`} />
        </View>
        <View className="v4-read"><WMarkdown text={q.q} /></View>
        {q.exams && q.exams.length ? (
          <View className="mt-2 flex-row flex-wrap gap-1.5" testID="wexams">{q.exams.map((e, i) => (
            <View key={i} className="max-w-full self-start rounded-full border border-line bg-card px-2.5 py-0.5"
              testID={q.source === 'practice' ? 'practice-tag' : 'exam-tag'}>
              <T v="caption">{(q.source === 'practice' ? '📘 ' : '📝 ') + e}</T>
            </View>
          ))}</View>
        ) : null}
        <Disclosure title={K.write} open={s.open.has(q.id)} onToggle={on => s.setOne(q.id, on)} className="mt-3" testID={`wans${k}`}>
          <T v="label" tone="sub" className="mb-2 mt-1">{K.tryFirst}</T>
          <TextArea rows={5} className="max-w-[860px]" testID={`draft${k}`} defaultValue={s.drafts[q.id] || ''} placeholder={K.placeholder}
            onChangeText={t => s.saveDraft(q.id, t)} />
          <AiEntry q={q} draft={s.drafts[q.id]} label={K.ai} testID={`ai${k}`} useLabel={K.useAi}
            onResult={(r, summary) => s.aiResult(q, { grade: r.grade, summary })}
            onUse={r => s.grade(q, k, r.grade)} />
          {text === undefined ? (
            <Btn variant="primary" className="mt-4" onPress={() => s.reveal(q)} disabled={s.busy.has(q.id)} testID={`show${k}`}>
              {s.busy.has(q.id) ? K.loading : K.show}
            </Btn>
          ) : (
            <View className="lm-reveal mt-3" testID={`model${k}`}>
              <View className="rounded-lg border-l-[3px] border-ok bg-okbg px-3 py-2">
                <T v="label" b tone="ok">{K.model}</T>
                <View className="v4-read"><WMarkdown text={text} variant="expl" /></View>
              </View>
              <Card tone="soft" className="mt-3">
                <T v="body" b>{K.markTitle}</T>
                <T v="label" tone="sub">{K.markNote}</T>
                <View role="group" aria-label={K.markTitle} className="mt-2 flex-row flex-wrap gap-2" testID={`gbtns${k}`}>
                  {GRADE_LIST.map(([g, label]) => (
                    <Btn key={g} onPress={() => s.grade(q, k, g)} testID={`g${k}-${g}`} variant={ai?.grade === g ? 'primary' : 'secondary'}>
                      {ai?.grade === g ? K.aiSuggests(label) : label}
                    </Btn>
                  ))}
                </View>
              </Card>
              <Btn variant="ghost" className="mt-3" onPress={() => s.hide(q)} testID={`hide${k}`}>{K.hide}</Btn>
            </View>
          )}
        </Disclosure>
      </Card>
    </View>
  );
}

/* /v4/written/care/<topic>/<sub>: how much of the subtopic is got right (✓ banner when all), "Take an exam with these"
   (top right on desktop, sticky at the bottom on a phone; how many, time from the Written settings; unread first, then weak) and the questions, 20 a page */
export function CareSub({ params }: ScreenProps) {
  const topic = params.topic ?? '';
  const sub = params.sub ?? '';
  const src = useWSource();
  return <CareSubPage key={topic + '\u0000' + sub + '\u0000' + src} topic={topic} sub={sub} />;
}

function CareSubPage({ topic, sub }: { topic: string; sub: string }) {
  const { list, cover, name, per, done, started, open, setOpen, confirm, error, retry } = useWCareSub(topic, sub);
  const s = useWrittenList(list);
  const top = useRef<unknown>(null);
  const seen = useRef(s.page);
  const desk = useDesktop();
  const canExam = !!(cover && cover.total);
  const examBtn = (
    <Btn variant="primary" size={desk ? 'md' : 'lg'} full={!desk} icon="written" testID="v3w-exam" onPress={() => setOpen(true)}>{C.exam}</Btn>
  );
  useEffect(() => {
    if (s.page === seen.current) return;
    seen.current = s.page;
    const el = top.current as HTMLElement | null;
    if (el && typeof el.scrollIntoView === 'function') el.scrollIntoView({ block: 'start' });
  }, [s.page]);

  return (
    <>
      <View ref={r => { top.current = r; }} />
      <PageHeader title={`${tn(topic)} — ${name}`} chip={<SourceChip kind="written" />} actions={desk && canExam ? examBtn : undefined} />
      {cover && cover.total ? (
        <Card tone={done ? 'ok' : 'card'} className={desk ? 'mb-4 flex-row items-center gap-6' : 'mb-4 gap-3'} testID="v3w-cover">
          <View className={desk ? 'min-w-0 flex-1 gap-3' : 'gap-3'}>
            {done
              ? <T v="body" b tone="ok" testID="v3w-done">{C.done(cover.total, name)}</T>
              : <Meter value={cover.done / cover.total} label={C.meter(name)} valueText={`${cover.done}/${cover.total}`} testID="v3w-meter" />}
            {!done && started ? <T v="label" tone="sub" testID="v3w-left">{wLeftNote(cover)}</T> : null}
          </View>
          <Btn href={v4WRead(topic, sub)} icon="library" className={desk ? 'self-center' : undefined} testID="v3w-read">{C.read}</Btn>
        </Card>
      ) : null}
      {list ? <T v="label" tone="sub" className="mb-1" testID="wc-count">{C.intro(qCount(list.length))}</T> : null}
      {error ? <ErrorState onRetry={retry} /> : !list ? <><SkeletonCard /><SkeletonCard /></> : s.part.length
        ? s.part.map((q, k) => <QCard key={q.id} q={q} k={k} n={s.offset + k + 1} s={s} />)
        : <EmptyState title={C.empty} testID="wc-empty" />}
      <Pager page={s.page + 1} pages={s.pages} onPage={p => s.goPage(p - 1)} />
      {canExam && !desk ? <StickyActionBar>{examBtn}</StickyActionBar> : null}
      <CountSheet visible={open} total={cover?.total ?? 0} initial={started && !done ? cover?.left.length : undefined}
        timeLabel={n => timeText(n, per, 'min')} note={started && !done ? C.note : undefined}
        onConfirm={confirm} onClose={() => setOpen(false)} />
    </>
  );
}
