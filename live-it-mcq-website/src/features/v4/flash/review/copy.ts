import { BOX_DAYS, MASTERED } from '@/lib/flashcards';

/* every string of the Flashcards review session */
export const FR = {
  title: 'Review',
  titleOf: (subject: string) => `Review: ${subject}`,
  progress: (k: number, n: number) => `${k} / ${n}`,
  progressLabel: (done: number, n: number) => `${done} of ${n} cards done`,
  wrongs: (n: number) => (n === 1 ? 'Wrong once in exams' : `Wrong ${n} times in exams`),
  correct: 'Correct',
  wrong: 'Wrong',
  again: 'Wrong: it comes back in a moment',
  mastered: 'Mastered! It leaves your due list',
  tomorrow: 'Next review tomorrow',
  inDays: (n: number) => `Next review in ${n} days`,
  explain: 'Explanation',
  next: 'Next',
  finish: 'Finish',
  hide: 'I know this',
  hideLabel: 'I know this: hide the card from reviews',
  hidden: 'Card hidden. Restore it any time from Flashcards.',
  undo: 'Undo',
  pickHint: 'Pick an answer.',
  keys: 'Keys: 1-5 or A-E pick, Enter next, H hide',
  doneTitle: 'Session done',
  hiddenCount: (n: number) => `${n} hidden`,
  accuracy: (pct: number) => `${pct}% accuracy`,
  cheer: (pct: number, any: boolean) => !any ? 'Every card in this round was hidden. They wait in Flashcards if you want them back.'
    : pct >= 90 ? 'Excellent! These questions are sticking.'
      : pct >= 70 ? 'Good work. The ones you missed come back soon, so they get easier each time.'
        : pct >= 40 ? 'Keep going. Every review moves a card closer to mastered.'
          : 'Tough round, and that is the point: these are the questions worth practising. Try again tomorrow.',
  continue: (n: number) => `Review ${n} more`,
  back: 'Back to Flashcards',
  allDue: 'Review all due cards',
  noneTitle: 'Nothing to review right now',
  noneNote: 'Every card here is reviewed for today. Cards come back on the day they are due, and new exam mistakes land here too.',
  noneTopic: (subject: string) => `No ${subject} cards are due right now.`,
};

/* when the card is shown next, from the state a review saved (box, due) */
export function nextDueText(right: boolean, box: number): string {
  if (!right) return FR.again;
  if (box >= MASTERED) return FR.mastered;
  const days = BOX_DAYS[box] ?? 1;
  return days <= 1 ? FR.tomorrow : FR.inDays(days);
}
