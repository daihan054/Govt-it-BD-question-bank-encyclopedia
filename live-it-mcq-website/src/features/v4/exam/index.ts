import { placeholder } from '../shell/Placeholder';
import type { ScreenMap } from '../shell/types';

/* MCQ exam, result, exam history (agent X); exam.run is a focus route: draw shell/ExamFrame and set scroll: 'own' */
export const screens: ScreenMap = {
  'exam.run': { ...placeholder('Exam'), scroll: 'own' },
  'exam.result': placeholder('Result'),
  'exam.history': placeholder('Exam History', 'grid'),
};
