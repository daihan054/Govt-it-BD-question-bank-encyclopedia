import { useLocalSearchParams } from 'expo-router';
import { lazy, Suspense } from 'react';
import { View } from 'react-native';

/* every other /v4 page; src/lib/v4paths.ts matchV4 picks the screen inside the lazy v4 chunk */
const App = lazy(() => import('@/features/v4/App'));

export default function V4Page() {
  const { path } = useLocalSearchParams<{ path: string[] }>();
  const segments = Array.isArray(path) ? path : path ? [path] : [];
  return <Suspense fallback={<View className="flex-1 bg-bg" />}><App segments={segments} /></Suspense>;
}
