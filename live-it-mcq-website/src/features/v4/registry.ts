import type { V4Key } from '@/lib/v4paths';
import { screens as account } from './account';
import { screens as custom } from './custom';
import { screens as exam } from './exam';
import { screens as flash } from './flash';
import { screens as home } from './home';
import { screens as jobs } from './jobs';
import { screens as library } from './library';
import { screens as mcq } from './mcq';
import { screens as wexam } from './wexam';
import { screens as written } from './written';
import { Gallery } from './kit/Gallery';
import type { ScreenDef, ScreenMap } from './shell/types';

/* every /v4 screen by its key (src/lib/v4paths.ts V4Key); each area owns its index.ts */
export const screens: ScreenMap = {
  ...home, ...mcq, ...written, ...jobs, ...exam, ...wexam, ...library, ...account, ...custom, ...flash,
  'dev.kit': { Screen: Gallery, title: 'Kit', width: 'grid' } as ScreenDef,
};

export const KEYS = Object.keys(screens) as V4Key[];
