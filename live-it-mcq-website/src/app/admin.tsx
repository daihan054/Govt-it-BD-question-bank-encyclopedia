import { Suspense } from 'react';
import { LazyAdminScreen } from '@/features/course/LazyAdmin';

export default function Admin() {
  return (
    <Suspense fallback={null}>
      <LazyAdminScreen />
    </Suspense>
  );
}
