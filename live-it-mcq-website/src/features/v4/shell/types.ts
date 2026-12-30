import type { ComponentType } from 'react';
import type { V4Key, V4Params } from '@/lib/v4paths';
import type { PageWidth } from '../kit/tokens';

export interface ScreenProps {
  params: V4Params;
  /* the current path (app-relative, e.g. /v4/mcq/care/database) */
  path: string;
}

/* one v4 screen: the component, and how the shell frames it */
export interface ScreenDef {
  Screen: ComponentType<ScreenProps>;
  /* the top bar / document title when the breadcrumbs give none */
  title?: string | ((p: V4Params) => string);
  /* content width: read 1120 px (default), grid 1280 px, doc 900 px (long running text), full */
  width?: PageWidth;
  /* 'own': the screen scrolls itself (ListPage / FlashList, ExamFrame); default: the shell's PageScroll */
  scroll?: 'page' | 'own';
}

export type ScreenMap = Partial<Record<V4Key, ScreenDef>>;
