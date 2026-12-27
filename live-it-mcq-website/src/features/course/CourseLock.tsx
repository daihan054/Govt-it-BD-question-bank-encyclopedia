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

const BY_APPROVAL = 'ভিডিও কোর্সটি শুধু অনুমোদিত শিক্ষার্থীদের জন্য। সাইটের মালিক অনুমোদন দিলে এই পাতায় ক্লাসগুলো খুলে যাবে।';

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
        <Txt>লোকাল ভিডিও তালিকার ফাইলটি পাওয়া যায়নি, তাই ক্লাসের ভিডিও দেখানো যাচ্ছে না।</Txt>
      </View>
    );
  } else if (access.status === 'loading') {
    body = <SkeletonText lines={3} />;
  } else if (access.status === 'signed-out') {
    body = (
      <View className="gap-3" testID="course-lock-signedout">
        <Txt>{BY_APPROVAL}</Txt>
        <Muted>access চাইতে আগে Google দিয়ে sign in করুন।</Muted>
        <Row><Button variant="primary" onPress={() => signIn()} testID="course-signin">Google দিয়ে sign in করুন</Button></Row>
      </View>
    );
  } else if (access.status === 'none') {
    body = (
      <View className="gap-3" testID="course-lock-none">
        <Txt>{BY_APPROVAL}</Txt>
        <Muted>অনুরোধ পাঠালে আপনার Google account-এর নাম ও email সাইটের মালিক দেখতে পাবেন।</Muted>
        <Row>
          <Button variant="primary" disabled={busy} testID="course-request"
            onPress={() => run(requestCourseAccess, 'অনুরোধ পাঠানো যায়নি — ইন্টারনেট দেখে আবার চেষ্টা করুন।')}>
            Request পাঠান
          </Button>
        </Row>
      </View>
    );
  } else if (access.status === 'requested') {
    body = (
      <View className="gap-3" testID="course-lock-requested">
        <Txt b>অনুরোধ পাঠানো হয়েছে, অনুমোদনের অপেক্ষায়।</Txt>
        <Muted>অনুমোদন হলে এই পাতা আবার খুললেই ক্লাসগুলো দেখা যাবে।</Muted>
        <Row>
          <Button disabled={busy} testID="course-cancel"
            onPress={() => run(cancelCourseRequest, 'অনুরোধ বাতিল করা যায়নি — ইন্টারনেট দেখে আবার চেষ্টা করুন।')}>
            অনুরোধ বাতিল করুন
          </Button>
        </Row>
      </View>
    );
  } else {
    body = access.isAdmin
      ? <Txt testID="course-lock-novideos">ভিডিওর তালিকা এখনো save করা হয়নি — Admin পাতায় তালিকাটা paste করে Save করুন।</Txt>
      : <Txt testID="course-lock-novideos">ভিডিওর তালিকা আনা যায়নি — ইন্টারনেট দেখে পাতাটা আবার খুলুন।</Txt>;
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
