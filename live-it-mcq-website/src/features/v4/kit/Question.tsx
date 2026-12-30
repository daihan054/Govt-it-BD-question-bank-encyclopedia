import type { ReactNode } from 'react';
import { Platform, Pressable, View } from 'react-native';
import { cn } from '@/components/cn';
import { Markdown } from '@/components/Markdown';
import type { ImageSizes } from '@/components/markdownRender';
import { IconBtn } from './Btn';
import { Card } from './Card';
import { Tag } from './Chip';
import { COPY } from './copy';
import { Disclosure } from './Disclosure';
import { T } from './T';
import { useDesktop } from './tokens';

export const LETTERS = ['A', 'B', 'C', 'D', 'E'];

/* practice: tap an option to see the answer at once; exam: choose (tap again clears, the caller decides); read: the
   options are static rows with the correct one marked; review: static, with the right and the chosen-wrong marked */
export type McqMode = 'practice' | 'exam' | 'read' | 'review';
type OptState = 'none' | 'sel' | 'right' | 'wrong';

const BOX: Record<OptState, string> = {
  none: 'border-line bg-card', sel: 'border-blue bg-soft', right: 'border-ok bg-okbg', wrong: 'border-no bg-nobg',
};

function optState(i: number, mode: McqMode, p: { selected?: number | null; answer?: number | null; chosen?: number | null; reveal?: boolean }): OptState {
  if (mode === 'read') return i === p.answer ? 'right' : 'none';
  if (mode === 'review' || p.reveal) return i === p.answer ? 'right' : i === (p.chosen ?? p.selected) ? 'wrong' : 'none';
  return p.selected === i ? 'sel' : 'none';
}

/* options short enough for half a card: one line of at most 60 characters (Bangla vowel signs and LaTeX source count,
   so the limit errs to one column), with no image, HTML block, code block or display maths */
const PAIR_MAX = 60;
const BLOCK = /\n|```|!\[|\$\$|\\\[|\\begin|<(?:img|table|pre|br|div|p|ul|ol)\b|^(?: {4}|\t)/i;
const canPair = (options: string[]) => options.length > 1 && options.every(o => {
  const t = String(o ?? '').trimEnd();
  return t.length <= PAIR_MAX && !BLOCK.test(t);
});

/* two equal columns, or one when a column would be under 300 px (an exam card beside its side panel); a minimum of about
   half the width never lets a third column in. The rows' space is the options' own top margin */
const PAIR_GRID = { display: 'grid', columnGap: 8, gridTemplateColumns: 'repeat(auto-fill,minmax(min(100%,max(300px,50% - 8px)),1fr))' };

function Option({ i, text, state, mode, onPress, imageSizes, pair, testID }: {
  pair?: boolean; i: number; text: string; state: OptState; mode: McqMode; onPress?: () => void; imageSizes?: ImageSizes; testID: string;
}) {
  const letter = LETTERS[i] ?? String(i + 1);
  const mark = state === 'right' ? COPY.correct : state === 'wrong' ? COPY.yourAnswer : null;
  const body = <Markdown text={text} variant="opt" imageSizes={imageSizes} />;
  const markText = mark ? <T v="caption" b tone={state === 'right' ? 'ok' : 'no'} className="pt-1">{mark}</T> : null;
  const inner = (
    <>
      <View className={cn('h-7 w-7 flex-none items-center justify-center rounded-full border-2',
        state === 'sel' ? 'border-blue bg-blue' : state === 'right' ? 'border-ok bg-ok' : state === 'wrong' ? 'border-no bg-no' : 'border-sub')}>
        <T v="label" b tone={state === 'none' ? 'ink' : 'onfill'}>{letter}</T>
      </View>
      {pair ? (
        /* the mark goes under the text when the text would get less than 180 px beside it */
        <View className="min-w-0 flex-1 flex-row flex-wrap items-start gap-x-3">
          <View className="min-w-[180px] flex-1 pt-0.5">{body}</View>
          {markText}
        </View>
      ) : (
        <>
          <View className="min-w-0 flex-1 pt-0.5">{body}</View>
          {markText}
        </>
      )}
    </>
  );
  const box = cn('mt-2 w-full flex-row items-start gap-3 rounded-[10px] border px-3 py-2.5', BOX[state]);
  if (mode === 'read' || mode === 'review' || !onPress) {
    return <View testID={testID} className={box} {...{ dataSet: { state } } as object}>{inner}</View>;
  }
  return (
    <Pressable onPress={onPress} testID={testID} role={mode === 'exam' ? 'radio' : 'button'}
      {...(mode === 'exam' ? { 'aria-checked': state === 'sel' } : { 'aria-pressed': state === 'sel' }) as object}
      aria-label={`${letter}) ${text}`} {...{ dataSet: { state } } as object}
      className={cn(box, 'min-h-[48px] transition-[background-color,border-color,transform] duration-150 active:scale-[0.99] web:cursor-pointer hover:border-blue')}>
      {inner}
    </Pressable>
  );
}

export type McqQuestionProps = {
  n: number;
  question: string;
  options: string[];
  mode: McqMode;
  /* the option chosen now (practice, exam) */
  selected?: number | null;
  /* the right option (null: not gradable) */
  answer?: number | null;
  /* review: the option the user chose */
  chosen?: number | null;
  /* practice: show right / wrong */
  reveal?: boolean;
  /* the answer line, shown in read / review mode only when it is not one of the options */
  answerText?: string;
  onSelect?: (i: number) => void;
  topicLabel?: string;
  tags?: string[];
  /* the exams that asked it, as pills under the question (as on a Written Subject Care card) */
  exams?: string[];
  /* a practice question's source (model test, book), as pills in the same place */
  practice?: string[];
  conflict?: boolean;
  starred?: boolean;
  onToggleStar?: () => void;
  imageSizes?: ImageSizes;
  /* under the options (answer block, explanation disclosure) */
  after?: ReactNode;
  /* the card footer row (MemoToggle, actions) */
  footer?: ReactNode;
  testID?: string;
};

/* an MCQ card in one of four modes (the props of the v3 QuestionCard, plus mode) */
export function McqQuestion({
  n, question, options, mode, selected, answer, chosen, reveal, answerText, onSelect, topicLabel, tags, exams, practice, conflict, starred, onToggleStar,
  imageSizes, after, footer, testID = 'q',
}: McqQuestionProps) {
  const gradable = answer !== null && answer !== undefined && answer >= 0 && answer < options.length;
  const desk = useDesktop();
  const pair = desk && Platform.OS === 'web' && canPair(options);
  const opts = options.map((o, i) => (
    <Option key={i} i={i} text={o} mode={mode} imageSizes={imageSizes} pair={pair} testID={`${testID}-opt${i}`}
      state={optState(i, mode, { selected, answer, chosen, reveal })}
      onPress={onSelect && (mode === 'practice' || mode === 'exam') ? () => onSelect(i) : undefined} />
  ));
  return (
    <Card className="mb-3" testID={testID}>
      <View className="mb-1 flex-row items-start justify-between gap-2">
        <View className="flex-1 flex-row flex-wrap items-center gap-2">
          <T v="label" b tone="sub">{COPY.question(n)}</T>
          {topicLabel ? <Tag label={topicLabel} /> : null}
          {conflict ? <Tag label={COPY.conflict} tone="warn" /> : null}
        </View>
        {onToggleStar ? (
          <IconBtn icon="star" label={starred ? COPY.star.on : COPY.star.off} onPress={onToggleStar} selected={!!starred}
            tone={starred ? 'warn' : 'sub'} testID="star" />
        ) : null}
      </View>
      <View className="v4-read"><Markdown text={question} imageSizes={imageSizes} /></View>
      {exams?.length || practice?.length ? (
        <View className="mb-1 mt-2 flex-row flex-wrap gap-1.5" testID={`${testID}-exams`}>
          {(practice || []).map((e, i) => (
            <View key={'p' + i} className="max-w-full self-start rounded-full border border-line bg-card px-2.5 py-0.5" testID="practice-tag">
              <T v="caption">{'📘 ' + e}</T>
            </View>
          ))}
          {(exams || []).map((e, i) => (
            <View key={'e' + i} className="max-w-full self-start rounded-full border border-line bg-card px-2.5 py-0.5" testID="exam-tag">
              <T v="caption">{'📝 ' + e}</T>
            </View>
          ))}
        </View>
      ) : null}
      {pair ? <div style={PAIR_GRID}>{opts}</div> : opts}
      {(mode === 'read' || mode === 'review') && !gradable && answerText ? (
        <View className="mt-3 rounded-lg border-l-[3px] border-ok bg-okbg px-3 py-2" testID={`${testID}-answer`}>
          <T v="label" b tone="ok">{COPY.answer}</T>
          <Markdown text={answerText} variant="expl" />
        </View>
      ) : null}
      {tags && tags.length ? <View className="mt-3 flex-row flex-wrap gap-1.5">{tags.map((t, i) => <Tag key={i} label={t} />)}</View> : null}
      {after ? <View className="mt-3">{after}</View> : null}
      {footer ? <View className="mt-3 flex-row flex-wrap items-center justify-end gap-2 border-t border-line pt-3">{footer}</View> : null}
    </Card>
  );
}

/* a written question card: question, tags, the answer in a disclosure, and a footer row (MemoToggle stays visible while
   the answer is closed) */
export function WrittenQuestion({ n, question, tags, answer, answerLabel = COPY.showAnswer, open, onToggle, starred, onToggleStar,
  imageSizes, footer, children, testID = 'wq' }: {
  n?: number; question: string; tags?: ReactNode; answer?: ReactNode; answerLabel?: string; open?: boolean; onToggle?: (open: boolean) => void;
  starred?: boolean; onToggleStar?: () => void; imageSizes?: ImageSizes; footer?: ReactNode; children?: ReactNode; testID?: string;
}) {
  return (
    <Card className="mb-3" testID={testID}>
      <View className="mb-1 flex-row items-start justify-between gap-2">
        {n !== undefined ? <T v="label" b tone="sub" className="flex-1">{COPY.question(n)}</T> : <View className="flex-1" />}
        {onToggleStar ? (
          <IconBtn icon="star" label={starred ? COPY.star.on : COPY.star.off} onPress={onToggleStar} selected={!!starred}
            tone={starred ? 'warn' : 'sub'} testID={`${testID}-star`} />
        ) : null}
      </View>
      <View className="v4-read"><Markdown text={question} imageSizes={imageSizes} /></View>
      {tags ? <View className="mt-2 flex-row flex-wrap gap-1.5">{tags}</View> : null}
      {answer !== undefined ? (
        <Disclosure title={answerLabel} open={open} onToggle={onToggle} className="mt-3" testID={`${testID}-ans`}>
          <View className="v4-read">{answer}</View>
        </Disclosure>
      ) : null}
      {children}
      {footer ? <View className="mt-3 flex-row flex-wrap items-center justify-end gap-2 border-t border-line pt-3">{footer}</View> : null}
    </Card>
  );
}

