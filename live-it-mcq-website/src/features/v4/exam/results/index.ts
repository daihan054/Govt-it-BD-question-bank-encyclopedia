import type { ScreenMap } from '../../shell/types';
import { HistoryScreen } from './HistoryScreen';
import { ResultScreen } from './ResultScreen';

/* MCQ result and Exam History (agent X2) */
export const screens: ScreenMap = {
  'exam.result': { Screen: ResultScreen, title: 'Result' },
  'exam.history': { Screen: HistoryScreen, title: 'Exam History', width: 'grid' },
};
