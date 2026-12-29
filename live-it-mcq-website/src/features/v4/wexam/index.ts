import type { ScreenMap } from '../shell/types';
import { WResult4 } from './Result';
import { WExamRun4 } from './Run';

/* written exam and its result (agent WX); wexam.run is a focus route: ExamFrame and scroll: 'own' */
export const screens: ScreenMap = {
  'wexam.run': { Screen: WExamRun4, title: 'Written exam', scroll: 'own' },
  'wexam.result': { Screen: WResult4, title: 'Result' },
};
