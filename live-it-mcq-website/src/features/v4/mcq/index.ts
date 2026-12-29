import { placeholder } from '../shell/Placeholder';
import type { ScreenMap } from '../shell/types';

/* MCQ study: hub, Subject Care, Reading mode, Job Solutions (agent M) */
export const screens: ScreenMap = {
  'mcq.hub': placeholder('MCQ', 'grid'),
  'mcq.care.subjects': placeholder('MCQ Subject Care', 'grid'),
  'mcq.care.subject': placeholder('Subject'),
  'mcq.care.sub': placeholder('Subtopic'),
  'mcq.read.subjects': placeholder('MCQ Reading mode', 'grid'),
  'mcq.read.subject': placeholder('Subject'),
  'mcq.read.sub': placeholder('Subtopic'),
  'mcq.jobs': placeholder('MCQ Job Solutions'),
  'mcq.job': placeholder('Job'),
};
