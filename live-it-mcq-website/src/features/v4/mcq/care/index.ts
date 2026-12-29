import { placeholder } from '../../shell/Placeholder';
import type { ScreenMap } from '../../shell/types';

/* MCQ hub and Subject Care (agent M1) */
export const screens: ScreenMap = {
  'mcq.hub': placeholder('MCQ', 'grid'),
  'mcq.care.subjects': placeholder('MCQ Subject Care', 'grid'),
  'mcq.care.subject': placeholder('Subject'),
  'mcq.care.sub': placeholder('Subtopic'),
};
