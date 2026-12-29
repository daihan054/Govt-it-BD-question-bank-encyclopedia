import { placeholder } from '../shell/Placeholder';
import type { ScreenMap } from '../shell/types';

/* Written study: hub, Subject Care, Reading mode, Job Solutions (agent W) */
export const screens: ScreenMap = {
  'written.hub': placeholder('Written', 'grid'),
  'written.care.subjects': placeholder('Written Subject Care', 'grid'),
  'written.care.subject': placeholder('Subject'),
  'written.care.sub': placeholder('Subtopic'),
  'written.read.subjects': placeholder('Written Reading mode', 'grid'),
  'written.read.subject': placeholder('Subject'),
  'written.read.sub': placeholder('Subtopic'),
  'written.jobs': placeholder('Written Job Solutions'),
  'written.job': placeholder('Job'),
};
