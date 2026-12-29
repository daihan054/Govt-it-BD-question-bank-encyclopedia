import type { ScreenMap } from '../../shell/types';
import { ExamRun } from './ExamRun';

/* MCQ exam runner (agent X1); a focus route: shell/ExamFrame, scroll 'own' */
export const screens: ScreenMap = {
  'exam.run': { Screen: ExamRun, title: 'Exam', scroll: 'own' },
};
