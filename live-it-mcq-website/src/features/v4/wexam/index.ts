import { placeholder } from '../shell/Placeholder';
import type { ScreenMap } from '../shell/types';

/* written exam and its result (agent WX); wexam.run is a focus route: draw shell/ExamFrame and set scroll: 'own' */
export const screens: ScreenMap = {
  'wexam.run': { ...placeholder('Written exam'), scroll: 'own' },
  'wexam.result': placeholder('Result'),
};
