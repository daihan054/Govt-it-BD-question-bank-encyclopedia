import type { ScreenMap } from '../shell/types';
import { screens as care } from './care';
import { screens as read } from './read';

/* Written study; each part's folder belongs to one agent, this file to the coordinator */
export const screens: ScreenMap = { ...care, ...read };
