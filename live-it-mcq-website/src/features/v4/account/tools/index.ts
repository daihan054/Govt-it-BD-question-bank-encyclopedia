import type { ScreenMap } from '../../shell/types';
import { Search4 } from './Search';
import { Weak4 } from './Weak';

/* Search and Weakness Analyzer (agent A1) */
export const screens: ScreenMap = {
  'account.search': { Screen: Search4, title: 'Smart Search' },
  'account.weak': { Screen: Weak4, title: 'Weakness Analyzer' },
};
