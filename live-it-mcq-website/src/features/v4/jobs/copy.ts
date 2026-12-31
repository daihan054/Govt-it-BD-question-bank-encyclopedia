import type { JobKind } from '@/features/v3/useJobsView';
import { NO_TAKER, NO_YEAR, OWN_EXAM, type JobCat } from '@/lib/jobGroups';

const CAT: Record<JobCat, string> = {
  bank: 'Bank & Finance', bpsc: 'BPSC & Ministry', power: 'Power', gas: 'Gas & Oil', telecom: 'Telecom & ICT', ntrca: 'NTRCA', other: 'Others',
};
const takerName = (t: string) => (t === NO_TAKER ? 'Not known' : t === OWN_EXAM ? 'Employer itself' : t);
const yearName = (y: string) => (y === NO_YEAR ? 'No year' : y);

/* the strings of the v4 Job Solutions pages (the v3 words) */
export const JCOPY = {
  title: (kind: JobKind) => (kind === 'mcq' ? 'MCQ Job Solutions' : 'Written Job Solutions'),
  intro: (n: number | null, order: string, kind: JobKind) =>
    `${n === null ? '…' : n} exams, ${order}. Shows the ${kind === 'mcq' ? 'MCQ' : 'written'} questions the bank has for each exam.`,
  found: (n: number, of: number, parts: string[]) => `${n} of ${of} exams${parts.length ? ' · ' + parts.join(' · ') : ''}`,
  cat: CAT,
  year: yearName,
  catLabel: 'Category',
  yearLabel: 'Year',
  taker: takerName,
  takerLabel: 'Exam taker',
  allTakers: 'All exam takers',
  takenBy: (t: string) => (t === OWN_EXAM ? 'Exam by the employer' : `Exam by ${t}`),
  allCats: 'All categories',
  allYears: 'All years',
  chip: (name: string, n: number) => `${name} (${n})`,
  reset: 'Clear filters',
  yearCount: (n: number) => `${n} exam${n === 1 ? '' : 's'}`,
  order: { date: 'newest exam date first', old: 'oldest exam date first', added: 'most recently added to the bank first' },
  sort: { label: 'Sort', date: 'Newest first', old: 'Oldest first', added: 'Recently added' },
  find: 'Find an exam',
  findHint: 'e.g. Bangladesh Bank, BPSC, 2025',
  none: 'No exams match.',
  noneNote: 'Try another category, year or exam taker, or clear the filters.',
  srcNone: 'No questions from this source here',
  srcNote: (kind: JobKind, name: string) =>
    `Your ${kind === 'mcq' ? 'MCQ' : 'written'} question source is "${name}", and Job Solutions only has questions tagged with a real exam. Change the question source in Settings to see them.`,
  srcGo: 'Open Settings',
  count: (n: number, kind: JobKind) => `${n} ${kind === 'mcq' ? 'MCQ' : 'written'}`,
  added: (d: string) => `Added ${d}`,
  mcqIntro: (n: number) => `${n} question${n === 1 ? '' : 's'} · click an option to see the answer`,
  asExam: 'Take an exam with these',
  showAnswer: 'Show answer',
  noQuestions: 'No questions here.',
  ungradable: 'For questions without options to pick, click the question to see the answer.',
  wIntro: (q: string) => `${q} · reading mode: open "Answer" under a question to see its model answer`,
  memoCount: (done: number, total: number, all: boolean) => `${done} / ${total} memorized${all ? ' · all memorized ✓' : ''}`,
  memoFilter: 'Memorized filter',
  memoAll: 'All',
  memoLeft: 'Not memorized yet',
  answer: 'Answer',
  loading: 'Loading…',
  memoNone: 'Nothing left here: every question is memorized.',
  practice: (tag?: string) => 'Practice · ' + (tag || 'practice set'),
  asked: (n: number) => `Asked in ${n} exams`,
} as const;
