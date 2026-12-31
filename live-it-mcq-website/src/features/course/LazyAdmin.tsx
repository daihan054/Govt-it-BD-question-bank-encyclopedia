import { lazy } from 'react';

export const LazyAdminScreen = lazy(() => import('./AdminScreen').then((m) => ({ default: m.AdminScreen })));
