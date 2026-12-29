import { placeholder } from '../shell/Placeholder';
import type { ScreenMap } from '../shell/types';

/* search, profile (the Me tab), weakness, course, admin (agent A) */
export const screens: ScreenMap = {
  'account.search': placeholder('Search'),
  'account.profile': placeholder('Profile', 'grid'),
  'account.weak': placeholder('Weakness Analyzer'),
  'account.course': placeholder('Course', 'grid'),
  'account.admin': placeholder('Admin', 'grid'),
};
