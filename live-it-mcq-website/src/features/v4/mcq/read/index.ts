import type { ScreenMap } from '../../shell/types';
import { ReadSub } from './ReadSub';
import { ReadSubject } from './ReadSubject';
import { ReadSubjects } from './ReadSubjects';

/* MCQ Reading mode (agent M2) */
export const screens: ScreenMap = {
  'mcq.read.subjects': { Screen: ReadSubjects, title: 'MCQ Reading mode' },
  'mcq.read.subject': { Screen: ReadSubject, title: 'Subject' },
  'mcq.read.sub': { Screen: ReadSub, title: 'Subtopic', scroll: 'own' },
};
