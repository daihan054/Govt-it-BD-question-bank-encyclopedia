import { lazy, Suspense } from 'react';
import { View } from 'react-native';

/* /v4, the v4 home. The whole v4 layer (shell, kit, screens) is one lazy chunk, loaded on the first /v4 visit; nothing of
   it is imported here, so it stays out of the entry and __common JS (ARCHITECTURE.md 9.3). */
const App = lazy(() => import('@/features/v4/App'));

export default function V4Home() {
  return <Suspense fallback={<View className="flex-1 bg-bg" />}><App segments={[]} /></Suspense>;
}
