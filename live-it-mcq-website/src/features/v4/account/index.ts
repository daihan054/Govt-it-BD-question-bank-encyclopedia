import type { ScreenMap } from '../shell/types';
import { screens as tools } from './tools';
import { screens as me } from './me';

/* search, profile, weakness, course, admin; each part's folder belongs to one agent, this file to the coordinator */
export const screens: ScreenMap = { ...tools, ...me };
