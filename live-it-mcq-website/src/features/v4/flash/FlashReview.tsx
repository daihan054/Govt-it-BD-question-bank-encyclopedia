import { useEffect, useRef, type ReactNode } from 'react';
import { Platform, View } from 'react-native';
import { cn } from '@/components/cn';
import { useImageSizes } from '@/data/queries';
import type { Question } from '@/data/types';
import { ExplainProvider, useExplain } from '@/features/mcq/explain';
import { sizesFor } from '@/features/mcq/imageSizes';
import { tn } from '@/lib/bn';
import { useProgress } from '@/state/store';
import { Btn, ErrorState, Icon, McqQuestion, SkeletonCard, StickyActionBar, T, Tag, useDesktop } from '../kit';
import { PageHeader } from '../shell/PageHeader';
import type { ScreenProps } from '../shell/types';
import { FR, nextDueText } from './review/copy';
import { Done, NoneDue } from './review/Done';
import { useSession, type Session, type Shown } from './review/useSession';

/* a key press that belongs to something else: typing, a modifier shortcut, an open dialog */
function foreign(e: KeyboardEvent): boolean {
  if (e.ctrlKey || e.metaKey || e.altKey || e.repeat) return true;
  const el = e.target as HTMLElement | null;
  if (el && (el.tagName === 'TEXTAREA' || el.tagName === 'INPUT' || el.tagName === 'SELECT' || el.isContentEditable)) return true;
  return !!document.querySelector('[aria-modal="true"],[role="alertdialog"]');
}

/* desktop keys: 1-9 or A-I pick an option, Enter or Space go on, H hides the card */
function useKeys(s: Session) {
  const ref = useRef(s);
  ref.current = s;
  useEffect(() => {
    if (Platform.OS !== 'web') return;
    const onKey = (e: KeyboardEvent) => {
      if (foreign(e)) return;
      const { q, shown, pick, next, hide } = ref.current;
      if (!q) return;
      const k = e.key.toLowerCase();
      const n = /^[1-9]$/.test(k) ? Number(k) - 1 : /^[a-i]$/.test(k) ? k.charCodeAt(0) - 97 : -1;
      if (n >= 0 && n < q.options.length) {
        if (!shown) { e.preventDefault(); pick(n); }
        return;
      }
      if (k === 'h') { e.preventDefault(); hide(); return; }
      if ((k === 'enter' || k === ' ') && shown) {
        /* a focused button or link answers Enter and Space itself */
        const el = e.target as HTMLElement | null;
        if (el && el.closest?.('button,a,[role="button"],[role="link"],[role="radio"],[role="checkbox"]')) return;
        e.preventDefault();
        next();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);
}

/* what the answer did: right or wrong, and when the card is shown next */
function Verdict({ q, shown }: { q: Question; shown: Shown }) {
  const { open, busy } = useExplain();
  return (
    <View className="gap-2">
      <View aria-live="polite" className={cn('flex-row items-start gap-3 rounded-lg border-l-[3px] px-3 py-2.5',
        shown.right ? 'border-ok bg-okbg' : 'border-no bg-nobg')}>
        <Icon name={shown.right ? 'check' : 'alert'} tone={shown.right ? 'ok' : 'no'} />
        <View className="min-w-0 flex-1 gap-0.5">
          <T b tone={shown.right ? 'ok' : 'no'} testID="flash-verdict">{shown.right ? FR.correct : FR.wrong}</T>
          <T v="label" tone="ink" testID="flash-next-due">{nextDueText(shown.right, shown.box)}</T>
        </View>
      </View>
      {q.hasExpl ? (
        <View className="flex-row">
          <Btn variant="ghost" icon="info" disabled={busy === q.id} onPress={() => open(q.id, q.topic || '')} testID="flash-explain">{FR.explain}</Btn>
        </View>
      ) : null}
    </View>
  );
}

function Star({ id, children }: { id: string; children: (on: boolean, toggle: () => void) => ReactNode }) {
  const on = useProgress(st => st.bookmarks.includes(id));
  const toggle = useProgress(st => st.toggleBookmark);
  return <>{children(on, () => toggle(id))}</>;
}

/* "Card hidden" with Undo, until the next card is answered */
function UndoBar({ onUndo }: { onUndo: () => void }) {
  return (
    <View aria-live="polite" testID="flash-undo-bar"
      className="mb-3 flex-row flex-wrap items-center justify-between gap-2 rounded-lg border border-line bg-soft px-3 py-1.5">
      <T v="label" className="min-w-0 flex-1">{FR.hidden}</T>
      <Btn variant="ghost" onPress={onUndo} testID="flash-undo">{FR.undo}</Btn>
    </View>
  );
}

function Session4({ topic }: { topic: string | null }) {
  const s = useSession(topic);
  const desk = useDesktop();
  const sizes = useImageSizes().data;
  const top = useRef<unknown>(null);
  useKeys(s);
  const k = s.total - s.left + 1;
  const id = s.q?.id;
  /* a new card starts at the top of the page */
  useEffect(() => {
    if (!id || Platform.OS !== 'web') return;
    const el = top.current as unknown as HTMLElement | null;
    if (el && el.getBoundingClientRect().top < 0) el.scrollIntoView({ block: 'start' });
  }, [id, k]);

  if (s.failed) return <ErrorState onRetry={s.retry} />;
  if (!s.ready) return <View accessibilityLabel="Loading"><SkeletonCard /><SkeletonCard /></View>;
  if (s.none) return <NoneDue subject={topic ? tn(topic) : null} otherDue={s.deck.counts.due > 0} />;
  const undo = s.undo ? <UndoBar onUndo={s.unhide} /> : null;
  if (s.done || !s.q) return <>{undo}<Done tally={s.tally} more={s.more} onContinue={s.start} /></>;

  const q = s.q;
  const shown = s.shown;
  const card = s.card;
  const done = s.total - s.left;
  const last = s.left === 1 && !!shown && shown.right;
  const hideBtn = (
    <Btn variant="secondary" size={desk ? 'md' : 'lg'} onPress={s.hide} accessibilityLabel={FR.hideLabel} testID="flash-hide"
      className={desk ? undefined : 'flex-1'}>{FR.hide}</Btn>
  );
  return (
    <View>
      <View ref={top as never} className="mb-3 gap-2">
        <View className="flex-row flex-wrap items-center gap-x-3 gap-y-1.5">
          <T v="titleS" b testID="flash-progress" accessibilityLabel={FR.progressLabel(done, s.total)}>{FR.progress(k, s.total)}</T>
          {q.topic ? <Tag label={tn(q.topic)} testID="flash-subject" /> : null}
          {card && card.wrongs > 0 ? <Tag tone="warn" label={FR.wrongs(card.wrongs)} testID="flash-wrongs" /> : null}
        </View>
        <View role="progressbar" aria-label={FR.progressLabel(done, s.total)} aria-valuemin={0} aria-valuemax={s.total} aria-valuenow={done}
          className="h-1.5 overflow-hidden rounded-full bg-line" testID="flash-bar">
          <View className="h-full rounded-full bg-blue transition-[width] duration-300" style={{ width: `${s.total ? (done / s.total) * 100 : 0}%` }} />
        </View>
      </View>
      {undo}
      <Star id={q.id}>
        {(on, toggle) => (
          <McqQuestion key={`${q.id}-${s.round}-${k}`} n={k} question={q.q} options={q.options} mode="practice" testID="flash-q"
            answer={q.answer} reveal={!!shown} selected={shown?.picked ?? null} chosen={shown?.picked ?? null}
            onSelect={shown ? undefined : s.pick} exams={q.exams} conflict={!!q.conflict}
            starred={on} onToggleStar={toggle} imageSizes={sizesFor(sizes, q.q, ...q.options)}
            after={shown ? <Verdict q={q} shown={shown} /> : undefined} />
        )}
      </Star>
      <StickyActionBar testID="flash-bar-actions">
        {hideBtn}
        {shown ? (
          <Btn variant="primary" size={desk ? 'md' : 'lg'} onPress={s.next} testID="flash-next" className={desk ? undefined : 'flex-1'}>
            {last ? FR.finish : FR.next}
          </Btn>
        ) : (
          <T v="label" tone="sub" className={desk ? undefined : 'flex-1 text-center'}>{desk ? FR.keys : FR.pickHint}</T>
        )}
      </StickyActionBar>
    </View>
  );
}

/* /v4/flashcards/review[/<topic>]: one review session of the due Flashcards (of one subject, or all) */
export function FlashReview({ params }: ScreenProps) {
  const topic = params.topic || null;
  return (
    <ExplainProvider>
      <View testID="flash-review">
        <PageHeader title={topic ? FR.titleOf(tn(topic)) : FR.title} />
        <Session4 key={topic ?? ''} topic={topic} />
      </View>
    </ExplainProvider>
  );
}
