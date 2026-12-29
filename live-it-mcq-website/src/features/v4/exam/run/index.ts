import { placeholder } from '../../shell/Placeholder';
import type { ScreenMap } from '../../shell/types';

/* MCQ exam runner (agent X1); a focus route: draw shell/ExamFrame, scroll 'own' */
export const screens: ScreenMap = {
  'exam.run': { ...placeholder('Exam'), scroll: 'own' },
};
