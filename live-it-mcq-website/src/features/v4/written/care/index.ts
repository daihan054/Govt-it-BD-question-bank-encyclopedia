import type { ScreenMap } from '../../shell/types';
import { CareSub } from './Sub';
import { CareSubject } from './Subject';
import { CareSubjects } from './Subjects';
import { WrittenHub } from './Hub';

/* Written hub and Subject Care (agent W1) */
export const screens: ScreenMap = {
  'written.hub': { Screen: WrittenHub, title: 'Written', width: 'grid' },
  'written.care.subjects': { Screen: CareSubjects, title: 'Written Subject Care', width: 'grid' },
  'written.care.subject': { Screen: CareSubject, title: 'Subject', width: 'grid' },
  'written.care.sub': { Screen: CareSub, title: 'Subtopic' },
};
