import type { ScreenMap } from '../../shell/types';
import { Admin } from './Admin';
import { Course } from './Course';
import { Profile } from './Profile';

/* Profile (Me tab), Course, Admin (agent A2) */
export const screens: ScreenMap = {
  'account.profile': { Screen: Profile, width: 'read' },
  'account.course': { Screen: Course, width: 'grid', scroll: 'own' },
  'account.admin': { Screen: Admin, width: 'full', scroll: 'own' },
};
