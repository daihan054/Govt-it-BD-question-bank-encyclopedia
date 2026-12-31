import { Suspense } from 'react';
import { LazyAdminScreen } from '@/features/course/LazyAdmin';
import { useCourseAccess } from '@/features/course/access';
import { ADMIN_UID } from '@/state/sync/firebaseConfig';
import { Card, SkeletonText, T } from '../../kit';
import { PageHeader } from '../../shell/PageHeader';
import { PageScroll } from '../../shell/PageScroll';
import { ADMIN } from './copy';

/* /v4/admin: the owner's AdminScreen as it is (owner-only and security-sensitive, so not restyled); it draws its own page
   and its "Admin" heading. While access loads, and for anyone but the admin, a v4 page: loading, or "This page doesn't exist"
   (with the user's own uid while no admin uid is configured, as AdminScreen does). */
export function Admin() {
  const acc = useCourseAccess();
  if (acc.status !== 'loading' && acc.isAdmin)
    return (
      <Suspense fallback={<Loading />}>
        <LazyAdminScreen />
      </Suspense>
    );
  if (acc.status === 'loading') return <Loading />;
  return (
    <PageScroll>
      <PageHeader title={ADMIN.notFound} crumbs={false} />
      <Card testID="admin-none">
        {!ADMIN_UID && acc.uid ? <T tone="sub" selectable testID="admin-own-uid">{ADMIN.uid(acc.uid)}</T> : <T tone="sub">{ADMIN.notFound}</T>}
      </Card>
    </PageScroll>
  );
}

function Loading() {
  return (
    <PageScroll>
      <PageHeader title={ADMIN.title} />
      <SkeletonText lines={3} />
    </PageScroll>
  );
}
