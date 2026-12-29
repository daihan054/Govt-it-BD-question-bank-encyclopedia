import type { ScreenMap } from '../../shell/types';
import { CareSubjects4, McqHub4 } from './Subjects';
import { CareSub4 } from './Sub';
import { CareTopic4 } from './Topic';

/* MCQ hub and Subject Care (agent M1) */
export const screens: ScreenMap = {
  'mcq.hub': { Screen: McqHub4, width: 'grid' },
  'mcq.care.subjects': { Screen: CareSubjects4, width: 'grid' },
  'mcq.care.subject': { Screen: CareTopic4 },
  'mcq.care.sub': { Screen: CareSub4, scroll: 'own' },
};
