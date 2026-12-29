import type { ScreenMap } from '../../shell/types';
import { ReadSub, ReadSubject, ReadSubjects } from './Screens';

/* Written Reading mode (agent W2) */
export const screens: ScreenMap = {
  'written.read.subjects': { Screen: ReadSubjects, width: 'grid' },
  'written.read.subject': { Screen: ReadSubject },
  'written.read.sub': { Screen: ReadSub, scroll: 'own' },
};
