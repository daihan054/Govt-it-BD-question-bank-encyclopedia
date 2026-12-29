import type { ScreenMap } from '../shell/types';
import { McqJob } from './McqJob';
import { McqJobs, WJobs } from './screens';
import { WJob } from './WJob';

/* Job Solutions, MCQ and Written (agent J) */
export const screens: ScreenMap = {
  'mcq.jobs': { Screen: McqJobs, scroll: 'own' },
  'mcq.job': { Screen: McqJob, scroll: 'own' },
  'written.jobs': { Screen: WJobs, scroll: 'own' },
  'written.job': { Screen: WJob, scroll: 'own' },
};
