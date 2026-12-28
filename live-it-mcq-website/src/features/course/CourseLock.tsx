import { useState, type ReactNode } from 'react';
import { View } from 'react-native';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { Page } from '@/components/Page';
import { Row } from '@/components/Row';
import { SkeletonText } from '@/components/Skeleton';
import { Muted, Txt } from '@/components/Txt';
import { signIn } from '@/state/useSync';
import { H1 } from '../content/text';
import { cancelCourseRequest, requestCourseAccess, type CourseAccess } from './access';
import { isLocalCourse } from './gate';

const BY_APPROVAL = 'The video course is only for approved students. Once the site owner approves you, the classes will open on this page.';

/* What /course shows without access: never a lesson title or a player, only how to ask for access */
export function CourseLock({ access }: { access: CourseAccess }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const run = (action: () => Promise<void>, failed: string) => {
    setBusy(true);
    setError('');
    action().catch(() => setError(failed)).finally(() => setBusy(false));
  };

  let body: ReactNode;
  if (isLocalCourse(access)) {
    body = (
      <View testID="course-lock-local">
        <Txt>The local video list file was not found, so the class videos cannot be shown.</Txt>
      </View>
    );
  } else if (access.status === 'loading') {
    body = <SkeletonText lines={3} />;
  } else if (access.status === 'signed-out') {
    body = (
      <View className="gap-3" testID="course-lock-signedout">
        <Txt>{BY_APPROVAL}</Txt>
        <Muted>Sign in with Google first to request access.</Muted>
        <Row><Button variant="primary" onPress={() => signIn()} testID="course-signin">Sign in with Google</Button></Row>
      </View>
    );
  } else if (access.status === 'none') {
    body = (
      <View className="gap-3" testID="course-lock-none">
        <Txt>{BY_APPROVAL}</Txt>
        <Muted>When you send a request, the site owner will see your Google account name and email.</Muted>
        <Row>
          <Button variant="primary" disabled={busy} testID="course-request"
            onPress={() => run(requestCourseAccess, 'Could not send the request. Check your internet and try again.')}>
            Send request
          </Button>
        </Row>
      </View>
    );
  } else if (access.status === 'requested') {
    body = (
      <View className="gap-3" testID="course-lock-requested">
        <Txt b>Request sent, waiting for approval.</Txt>
        <Muted>Once approved, open this page again to see the classes.</Muted>
        <Row>
          <Button disabled={busy} testID="course-cancel"
            onPress={() => run(cancelCourseRequest, 'Could not cancel the request. Check your internet and try again.')}>
            Cancel request
          </Button>
        </Row>
      </View>
    );
  } else {
    body = access.isAdmin
      ? <Txt testID="course-lock-novideos">The video list has not been saved yet. Paste it on the Admin page and press Save.</Txt>
      : <Txt testID="course-lock-novideos">Could not load the video list. Check your internet and open this page again.</Txt>;
  }

  return (
    <Page>
      <H1>Video course</H1>
      <Card testID="course-lock">
        {body}
        {!!error && <Txt tone="text-no" className="mt-2" testID="course-lock-error">{error}</Txt>}
      </Card>
    </Page>
  );
}
