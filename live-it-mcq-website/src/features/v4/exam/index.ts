import type { ScreenMap } from '../shell/types';
import { screens as run } from './run';
import { screens as results } from './results';

/* MCQ exam, result, exam history; each part's folder belongs to one agent, this file to the coordinator */
export const screens: ScreenMap = { ...run, ...results };
