import type { ScreenMap } from '../shell/types';
import { CX } from './copy';
import { McqCustom } from './McqCustom';
import { WCustom } from './WCustom';

/* Custom Exam (MCQ and Written); this file belongs to the coordinator */
export const screens: ScreenMap = {
  'mcq.custom': { Screen: McqCustom, title: CX.title.mcq },
  'written.custom': { Screen: WCustom, title: CX.title.written },
};
